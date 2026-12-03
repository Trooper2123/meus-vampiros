import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { getCommandCharacter, type CommandCharacter } from '@/lib/character-commands'
import { createTestCampaign, createTestCharacter, preparePostgresTest, saveTestCharacter } from './postgres-test-helpers'

const session = vi.hoisted(() => vi.fn())
vi.mock('@/lib/auth0', () => ({ getSessionOrDev: session }))

import { getClanView, selectCharacterClan } from '@/lib/character-clans'
import { updateCharacter } from '@/lib/characters'
import { duplicateCharacter } from '@/lib/characters'
import { persistPredatorTypeData } from '@/lib/predator-types'
import { applyPredatorTypeSelection, PREDATOR_TYPE_BY_CODE, removePredatorTypeSelection } from '@/lib/vtm-v5/predator-types'
import { GET, POST } from '@/app/api/characters/[id]/clan/route'
import type { ClanSelection } from '@/lib/vtm-v5/clans'

let id: string
let campaignId: string
const key = '33333333-3333-4333-8333-333333333333'
const context = () => ({ params: Promise.resolve({ id }) })
const selection: ClanSelection = { code: 'NOSFERATU', disciplineDots: { Animalismo: 2, Ofuscação: 1 } }
const stored = async () => {
  const character = await getCommandCharacter(id)
  if (!character) throw new Error('Fixture character not found.')
  return character
}
const editStored = async (edit: (character: CommandCharacter) => void) => {
  const character = await stored()
  edit(character)
  await saveTestCharacter(character)
}
const request = (body: unknown) => new Request(`http://localhost/api/characters/${id}/clan`, { method: 'POST', body: JSON.stringify(body) })

describe('clã: comandos, origens e autorização PostgreSQL', () => {
  beforeEach(async () => {
    preparePostgresTest()
    campaignId = (await createTestCampaign('narrator', 'Mesa')).id
    id = (await createTestCharacter('player', campaignId, 'Helena', { humanidade: 7, 'potencia-de-sangue': 1 })).id
    await db.execute(sql`UPDATE characters SET total_xp = 10 WHERE id = ${id}::uuid`)
    session.mockReset()
    session.mockResolvedValue({ user: { sub: 'player' } })
  })

  it('aplica uma vez, rastreia o defeito e rejeita revisão obsoleta', async () => {
    const first = await selectCharacterClan(id, 'player', selection, 0, key)
    expect(await selectCharacterClan(id, 'player', selection, 0, key)).toEqual(first)
    const character = await stored()
    expect(character.data).toMatchObject({ cla: 'Nosferatu', clanCode: 'NOSFERATU', creationFlawDots: 2 })
    expect(character.data.defeitos).toEqual([expect.objectContaining({ id: 'grant:CLAN:FLAW:Repulsivo', level: 2 })])
    expect((await db.execute(sql`SELECT id FROM character_ledger_events WHERE character_id = ${id}::uuid`)).rows).toHaveLength(1)
    await expect(selectCharacterClan(id, 'player', selection, 0, 'stale')).rejects.toMatchObject({ status: 409 })
  })

  it('troca apenas concessões e preserva pontos externos e traços pessoais', async () => {
    await selectCharacterClan(id, 'player', selection, 0, key)
    await editStored(character => {
      const rows = character.data.disciplinas as { name: string; level: number }[]
      rows[0].level += 1
      character.data.defeitos = [...character.data.defeitos as object[], { name: 'Pessoal', level: 1 }]
    })
    await selectCharacterClan(id, 'player', { code: 'BRUJAH', disciplineDots: { Rapidez: 2, Potência: 1 } }, 1, 'change')
    const character = await stored()
    expect(character.data.disciplinas).toEqual(expect.arrayContaining([expect.objectContaining({ disciplineId: 'ANIMALISM', level: 1 }), expect.objectContaining({ disciplineId: 'CELERITY', level: 2 })]))
    expect(character.data.defeitos).toEqual([{ name: 'Pessoal', level: 1 }])
    expect(character.data.creationFlawDots).toBe(0)
  })

  it('não sobrescreve alocação existente incompatível nem permite apagar concessão', async () => {
    await editStored(character => { character.data.disciplinas = [{ id: 'old', name: 'Potência', level: 3 }] })
    await expect(selectCharacterClan(id, 'player', selection, 0, key)).rejects.toMatchObject({ status: 409 })
    expect((await stored()).revision).toBe(0)
    await editStored(character => { character.data.disciplinas = [] })
    await selectCharacterClan(id, 'player', selection, 0, key)
    await expect(updateCharacter(id, 'player', { data: { disciplinas: [] }, expectedRevision: 1 })).rejects.toMatchObject({ status: 422 })
    await expect(updateCharacter(id, 'player', { data: { cla: 'Tremere' }, expectedRevision: 1 })).rejects.toMatchObject({ status: 422 })
  })

  it('valida isolamento e oculta orientações do Narrador', async () => {
    await expect(getClanView(id, 'other')).rejects.toMatchObject({ status: 403 })
    expect((await getClanView(id, 'player')).clans[0]).not.toHaveProperty('guidance')
    expect((await getClanView(id, 'narrator')).clans[0]).toHaveProperty('guidance')
    await expect(selectCharacterClan(id, 'other', selection, 0, key)).rejects.toMatchObject({ status: 403 })
    await db.execute(sql`UPDATE characters SET status = 'APPROVED' WHERE id = ${id}::uuid`)
    await expect(selectCharacterClan(id, 'player', selection, 0, key)).rejects.toMatchObject({ status: 409 })
    await selectCharacterClan(id, 'narrator', selection, 0, key)
    expect((await stored()).status).toBe('APPROVED')
  })

  it('aplica exceções Caitiff/sangue-ralo e restrições cruzadas', async () => {
    await editStored(character => { character.data.predatorTypeCode = 'SIREN' })
    await expect(selectCharacterClan(id, 'player', { code: 'THIN_BLOOD', disciplineDots: {} }, 0, key)).rejects.toMatchObject({ status: 422 })
    await editStored(character => { delete character.data.predatorTypeCode })
    await selectCharacterClan(id, 'player', { code: 'THIN_BLOOD', disciplineDots: {} }, 0, key)
    expect((await stored()).data).toMatchObject({ isThinBlood: true, cla: '', 'potencia-de-sangue': 0 })
  })

  it('aceita Nosferatu com Siren e Aparência positiva sem apagar os traços', async () => {
    await editStored(character => {
      character.data.predatorTypeCode = 'SIREN'
      character.data.vantagens = [{ name: 'Aparência: Bela', level: 2 }]
    })
    await selectCharacterClan(id, 'player', selection, 0, key)
    const character = await stored()
    expect(character.data.clanCode).toBe('NOSFERATU')
    expect(character.data.vantagens).toEqual([{ name: 'Aparência: Bela', level: 2 }])
    expect(character.data.defeitos).toContainEqual(expect.objectContaining({ name: 'Repulsivo', level: 2 }))
  })

  it('aplica Siren a Nosferatu sem bloquear as demais concessões', async () => {
    await selectCharacterClan(id, 'player', selection, 0, key)
    const definition = PREDATOR_TYPE_BY_CODE.get('SIREN')!
    const applied = applyPredatorTypeSelection((await stored()).data, definition, { code: 'SIREN', specialty: 'Persuasão (Sedução)', discipline: 'Presença', optionCodes: [] })
    await persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 1, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    const character = await stored()
    expect(character.data.predatorTypeCode).toBe('SIREN')
    expect(character.data.defeitos).toContainEqual(expect.objectContaining({ name: 'Repulsivo', level: 2 }))
  })

  it('troca clã independente sem exigir pacote 2+1 ou apagar disciplinas livres', async () => {
    await editStored(character => {
      character.campaignId = null
      character.data.disciplinas = [{ id: 'manual', name: 'Animalismo', level: 5, powers: [] }]
    })
    await selectCharacterClan(id, 'player', { code: 'VENTRUE', disciplineDots: {} }, 0, key)
    const selected = await stored()
    expect(selected.data.clanCode).toBe('VENTRUE')
    expect(selected.data.disciplinas).toEqual([{ id: 'manual', name: 'Animalismo', level: 5, powers: [] }])
    await updateCharacter(id, 'player', { data: { disciplinas: [{ id: 'manual', name: 'Animalismo', level: 1, powers: [] }] } })
    expect((await stored()).data.disciplinas).toEqual([expect.objectContaining({ disciplineId: 'ANIMALISM', level: 1 })])
  })

  it('libera redução de pontos iniciais em independente preservando o defeito de clã', async () => {
    await selectCharacterClan(id, 'player', selection, 0, key)
    await editStored(character => { character.campaignId = null })
    const character = await stored()
    const rows = character.data.disciplinas as Record<string, unknown>[]
    await updateCharacter(id, 'player', { data: { disciplinas: rows.map(row => ({ ...row, level: 0 })) } })
    const changed = await stored()
    expect(changed.data.defeitos).toContainEqual(expect.objectContaining({ name: 'Repulsivo', level: 2 }))
    expect(changed.gameState.creationEffects).not.toContainEqual(expect.objectContaining({ origin: 'CLAN', kind: 'DISCIPLINE' }))
    expect(changed.data.disciplinas).toEqual(expect.arrayContaining([expect.objectContaining({ level: 0 })]))
  })

  it('retorna 401/403/400 e rejeita campos forjados na API', async () => {
    session.mockResolvedValue(null)
    expect((await GET(new Request('http://localhost'), context())).status).toBe(401)
    expect((await POST(request({}), context())).status).toBe(401)
    session.mockResolvedValue({ user: { sub: 'other' } })
    expect((await GET(new Request('http://localhost'), context())).status).toBe(403)
    session.mockResolvedValue({ user: { sub: 'player' } })
    expect((await POST(request({ selection, expectedRevision: 0, key, masterOverride: true }), context())).status).toBe(400)
    expect((await POST(request({ selection, expectedRevision: 0, key }), context())).status).toBe(200)
    expect((await GET(new Request('http://localhost'), { params: Promise.resolve({ id: 'invalid' }) })).status).toBe(400)
  })

  it('predação independente concede especialidade automaticamente, inclusive na cópia', async () => {
    await editStored(character => { character.campaignId = null; character.data['habilidade-persuasao'] = 2 })
    const definition = PREDATOR_TYPE_BY_CODE.get('SIREN')!
    const applied = applyPredatorTypeSelection((await stored()).data, definition, { code: 'SIREN', specialty: 'Persuasão (Sedução)', discipline: 'Presença', optionCodes: [] })
    await persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 0, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    expect((await stored()).gameState.specialties).toEqual([expect.objectContaining({ status: 'APPROVED', origin: 'PREDATOR' })])
    const copy = await duplicateCharacter(id, 'player')
    expect((await getCommandCharacter(copy!.id))?.gameState.specialties).toEqual([expect.objectContaining({ status: 'APPROVED' })])
  })

  it('predação independente concede especialidade automaticamente, inclusive na cópia (regressão)', async () => {
    await editStored(character => { character.campaignId = null; character.data['habilidade-persuasao'] = 2 })
    const definition = PREDATOR_TYPE_BY_CODE.get('SIREN')!
    const applied = applyPredatorTypeSelection((await stored()).data, definition, { code: 'SIREN', specialty: 'Persuasão (Sedução)', discipline: 'Presença', optionCodes: [] })
    await persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 0, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    expect((await stored()).gameState.specialties).toEqual([expect.objectContaining({ status: 'APPROVED', origin: 'PREDATOR' })])
    const copy = await duplicateCharacter(id, 'player')
    expect((await getCommandCharacter(copy!.id))?.gameState.specialties).toEqual([expect.objectContaining({ status: 'APPROVED' })])
  })

  it('materializa predação, não duplica concessões e reverte somente sua origem', async () => {
    await editStored(character => { character.data['habilidade-persuasao'] = 2 })
    await selectCharacterClan(id, 'player', { code: 'TOREADOR', disciplineDots: { Auspícios: 2, Presença: 1 } }, 0, key)
    const definition = PREDATOR_TYPE_BY_CODE.get('SIREN')!
    const applied = applyPredatorTypeSelection((await stored()).data, definition, { code: 'SIREN', specialty: 'Persuasão (Sedução)', discipline: 'Presença', optionCodes: [] })
    await persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 1, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    let character = await stored()
    expect(character.data.disciplinas).toEqual(expect.arrayContaining([expect.objectContaining({ disciplineId: 'PRESENCE', level: 2 })]))
    expect(character.gameState.specialties).toEqual([expect.objectContaining({ origin: 'PREDATOR', status: 'PENDING', costXp: 0 })])
    await persistPredatorTypeData(id, character.data, 'player', { expectedRevision: 2, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    character = await stored()
    expect(character.data.creationAdvantageDots).toBe(2)
    expect(character.gameState.specialties).toHaveLength(1)
    await editStored(current => { current.gameState.humanity = 5 })
    character = await stored()
    await persistPredatorTypeData(id, removePredatorTypeSelection(character.data), 'player', { expectedRevision: 3, eventType: 'PREDATOR_TYPE_REMOVED', payload: {} })
    character = await stored()
    expect(character.data.disciplinas).toEqual(expect.arrayContaining([expect.objectContaining({ disciplineId: 'PRESENCE', level: 1 })]))
    expect(character.data.creationAdvantageDots).toBe(0)
    expect(character.gameState.specialties).toHaveLength(0)
    expect(character.spentXp).toBe(0)
    expect(character.gameState.humanity).toBe(5)
  })

  it('copia origens públicas sem aprovação da mesa ou dados privados', async () => {
    await selectCharacterClan(id, 'player', selection, 0, key)
    await editStored(character => { character.gameState.privateNarratorNotes = 'não copiar' })
    const copy = await duplicateCharacter(id, 'player')
    const character = await getCommandCharacter(copy!.id)
    if (!character) throw new Error('Copied test character not found.')
    expect(character.data.clanCode).toBe('NOSFERATU')
    expect(character.data.creationFlawDots).toBe(2)
    expect(character.gameState!.creationEffects).toHaveLength(3)
    expect(character.gameState).not.toHaveProperty('privateNarratorNotes')
    expect(character.campaignId).toBeNull()
    await selectCharacterClan(character.id, 'player', { code: 'BRUJAH', disciplineDots: { Rapidez: 2, Potência: 1 } }, 0, 'new-copy')
    expect((await getCommandCharacter(character.id))?.data.disciplinas).toHaveLength(2)
  })

  it('bloqueia Feitiçaria fora de Tremere e mantém conversão da especialidade sem habilidade', async () => {
    const definition = PREDATOR_TYPE_BY_CODE.get('BAGGER')!
    await editStored(character => { character.data.cla = 'Toreador'; character.data['habilidade-ladroagem'] = 1 })
    const applied = applyPredatorTypeSelection((await stored()).data, definition, { code: 'BAGGER', specialty: 'Ladroagem (Arrombamento)', discipline: 'Feitiçaria de Sangue', optionCodes: [] })
    await expect(persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 0, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })).rejects.toMatchObject({ status: 422 })
    expect((await stored()).revision).toBe(0)
    await editStored(character => { delete character.data['habilidade-ladroagem'] })
    applied.data.predatorTypeSelection = { ...applied.data.predatorTypeSelection, discipline: 'Ofuscação' }
    await persistPredatorTypeData(id, applied.data, 'player', { expectedRevision: 0, eventType: 'PREDATOR_TYPE_APPLIED', payload: {} })
    const character = await stored()
    expect(character.data['habilidade-ladroagem']).toBe(1)
    expect(character.gameState.creationEffects).toEqual(expect.arrayContaining([expect.objectContaining({ origin: 'PREDATOR', kind: 'SKILL', id: 'ladroagem' })]))
  })
})
