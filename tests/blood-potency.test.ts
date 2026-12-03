import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { calculateBloodPotencyEffects } from '@/lib/vtm-v5/blood-potency'
import { BloodPotencySummary } from '@/components/character-summary/blood-potency-summary'
import { getCharacterBloodPotencyEffects } from '@/lib/character-blood-potency'
import { createCharacter, updateCharacter } from '@/lib/characters'
import { createTestCampaign, createTestCharacter, preparePostgresTest } from './postgres-test-helpers'

const auth = vi.hoisted(() => ({ actor: 'owner' }))
vi.mock('@/lib/auth0', () => ({ getSessionOrDev: () => auth.actor ? { user: { sub: auth.actor } } : null }))
import { GET } from '@/app/api/characters/[id]/blood-potency-effects/route'

describe('Potência do Sangue CORE_V5', () => {
  let campaignId: string
  beforeEach(async () => {
    preparePostgresTest()
    campaignId = (await createTestCampaign('narrator')).id
    auth.actor = 'owner'
  })
  it.each([
    [0, 0, 1, 0, 0, 0], [1, 1, 1, 0, 1, 1], [2, 1, 2, 1, 1, 1],
    [3, 2, 2, 1, 2, 2], [4, 2, 3, 2, 2, 2], [5, 3, 3, 2, 3, 3],
  ])('calcula linha %s sem mudar estados atuais', (potency, surge, mend, power, reroll, bane) => {
    const data = { 'potencia-de-sangue': potency, fome: 4, healthDamage: { superficial: 2, aggravated: 1 } }
    const previous = structuredClone(data)
    expect(calculateBloodPotencyEffects(data)).toMatchObject({ bloodSurgeDice: surge, superficialMendAmount: mend, disciplinePowerBonusDice: power, disciplineRouseRerollMaxLevel: reroll, baneSeverity: bane })
    expect(data).toEqual(previous)
  })
  it.each([-1, 1.5, 11, '', null, false, 'wrong'])('não presume valores para %j', potency => {
    expect(() => calculateBloodPotencyEffects({ 'potencia-de-sangue': potency })).toThrow()
  })
  it('aceita níveis 6–10 do catálogo, sujeitos aos limites da geração e autorização', () => {
    for (let level = 6; level <= 10; level++) expect(calculateBloodPotencyEffects({ 'potencia-de-sangue': level, characterType: 'VAMPIRE_NPC', geracao: 4 })).toMatchObject({ bloodPotency: level })
    expect(() => calculateBloodPotencyEffects({ 'potencia-de-sangue': 6, geracao: 9 })).toThrow()
    expect(() => calculateBloodPotencyEffects({ 'potencia-de-sangue': 6, characterType: 'PLAYER_VAMPIRE', geracao: 4 })).toThrow()
  })
  it('não aceita perfil desconhecido e trata Caitiff/sangue-ralo', () => {
    expect(() => calculateBloodPotencyEffects({ 'potencia-de-sangue': 1 }, 'COMPANION')).toThrow()
    expect(calculateBloodPotencyEffects({ 'potencia-de-sangue': 3, cla: 'Caitiff' }).baneSeverity).toBeNull()
    expect(calculateBloodPotencyEffects({ 'potencia-de-sangue': 0, creationType: 'THIN_BLOOD' }).baneSeverity).toBeNull()
    expect(() => calculateBloodPotencyEffects({ 'potencia-de-sangue': 1, isThinBlood: true })).toThrow()
  })
  it('estrutura restrições cumulativas de alimentação sem executar alimentação', () => {
    expect(calculateBloodPotencyEffects({ 'potencia-de-sangue': 2 }).feedingPenalty.params.animalAndBaggedMultiplier).toBe(0.5)
    expect(calculateBloodPotencyEffects({ 'potencia-de-sangue': 5 }).feedingPenalty.params).toEqual({ animalAndBaggedMultiplier: 0, humanReductionPenalty: 1, minimumHungerWithoutKilling: 2 })
  })
  it('recalcula ao consultar, limita acesso e não grava estado/ledger', async () => {
    const character = await createTestCharacter('owner', campaignId, 'Helena', { 'potencia-de-sangue': 3, 'surto-de-sangue': 999, fome: 3 })
    const context = { params: Promise.resolve({ id: character.id }) }
    const before = await db.execute(sql`SELECT data, game_state FROM characters WHERE id = ${character.id}::uuid`)
    expect((await getCharacterBloodPotencyEffects(character.id, 'owner')).bloodSurgeDice).toBe(2)
    expect((await getCharacterBloodPotencyEffects(character.id, 'narrator')).bloodSurgeDice).toBe(2)
    expect((await db.execute(sql`SELECT data, game_state FROM characters WHERE id = ${character.id}::uuid`)).rows).toEqual(before.rows)
    expect((await db.execute(sql`SELECT id FROM character_ledger_events WHERE character_id = ${character.id}::uuid`)).rows).toHaveLength(0)
    auth.actor = 'other'
    expect((await GET(new Request('http://localhost'), context)).status).toBe(403)
    auth.actor = ''
    expect((await GET(new Request('http://localhost'), context)).status).toBe(401)
    auth.actor = 'owner'
    expect((await GET(new Request('http://localhost'), { params: Promise.resolve({ id: 'invalid' }) })).status).toBe(400)
    await db.execute(sql`UPDATE characters SET data = data || '{"potencia-de-sangue":4}'::jsonb WHERE id = ${character.id}::uuid`)
    const response = await GET(new Request('http://localhost'), context)
    expect((await response.json()).superficialMendAmount).toBe(3)
    expect(response.headers.get('cache-control')).toContain('no-store')
    await db.execute(sql`UPDATE characters SET campaign_id = NULL WHERE id = ${character.id}::uuid`)
    await expect(getCharacterBloodPotencyEffects(character.id, 'narrator')).rejects.toMatchObject({ status: 403 })
  })
  it('rejeita derivados forjados e conserva danos/Fome ao editar Potência', async () => {
    await expect(createCharacter('owner', { name: 'Inválida', data: { 'potencia-de-sangue': 2, 'bonus-de-poder': 999 } })).rejects.toMatchObject({ status: 422 })
    const character = await createCharacter('owner', { name: 'Helena', data: { 'potencia-de-sangue': 1, fome: 4 } })
    await db.execute(sql`UPDATE characters SET game_state = '{"hunger":4,"healthDamage":{"superficial":2,"aggravated":1}}'::jsonb WHERE id = ${character.id}::uuid`)
    await expect(updateCharacter(character.id, 'owner', { data: { 'surto-de-sangue': 50 }, expectedRevision: 0 })).rejects.toMatchObject({ status: 422 })
    await updateCharacter(character.id, 'owner', { data: { 'potencia-de-sangue': 3 }, expectedRevision: 0 })
    const stored = await db.execute<{ game_state: Record<string, unknown> }>(sql`SELECT game_state FROM characters WHERE id = ${character.id}::uuid`)
    expect(stored.rows[0].game_state).toMatchObject({ hunger: 4, healthDamage: { superficial: 2, aggravated: 1 } })
    expect((await getCharacterBloodPotencyEffects(character.id, 'owner')).bloodSurgeDice).toBe(2)
  })
  it('mostra os seis campos somente leitura e erro de tabela ausente', () => {
    const html = renderToStaticMarkup(createElement(BloodPotencySummary, { draft: { 'potencia-de-sangue': 3 } }))
    expect(html).toContain('Surto de Sangue'); expect(html).toContain('Penalidade de Alimentação')
    expect(html).toContain('Disciplinas até nível 2'); expect(html).not.toContain('<input')
    expect(renderToStaticMarkup(createElement(BloodPotencySummary, { draft: { 'potencia-de-sangue': 6 } }))).toContain('Potência 6')
  })
})
