import { beforeEach, expect, it, vi } from 'vitest'
import type { ReactElement, ReactNode } from 'react'
import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { createTestCampaign, createTestCharacter, preparePostgresTest } from './postgres-test-helpers'
const session = vi.hoisted(() => vi.fn())
vi.mock('@/lib/auth0', () => ({ getSessionOrDev: session }))
vi.mock('next/navigation', () => ({
  redirect: (path: string) => { throw new Error('redirect:' + path) },
  notFound: () => { throw new Error('not-found') },
}))
import Page from '@/app/characters/[id]/evolution/page'
import { CharacterDisciplineProgression } from '@/components/character-summary/character-discipline-progression'
import { CharacterSpecialties } from '@/components/character-summary/character-specialties'

let id: string
let campaignId: string
const params = () => Promise.resolve({ id })
function elements(node: ReactNode): ReactElement<Record<string, unknown>>[] {
  if (Array.isArray(node)) return node.flatMap(elements)
  if (!node || typeof node !== 'object' || !('props' in node)) return []
  const element = node as ReactElement<Record<string, unknown>>
  return [element, ...elements(element.props.children as ReactNode)]
}
beforeEach(async () => {
  preparePostgresTest()
  campaignId = (await createTestCampaign('narrator', 'Mesa')).id
  id = (await createTestCharacter('player', campaignId, 'Helena')).id
  session.mockResolvedValue({ user: { sub: 'player' } })
})
it.each(['player', 'narrator'])('página própria contém as opções de evolução para %s', async actor => {
  session.mockResolvedValue({ user: { sub: actor } })
  const nodes = elements(await Page({ params: params() }))
  expect(nodes.filter(node => node.type === CharacterDisciplineProgression || node.type === CharacterSpecialties)).toHaveLength(2)
  expect(nodes.find(node => node.type === CharacterSpecialties)?.props.characterId).toBe(id)
  expect(nodes.some(node => node.props.href === `/characters/${id}/summary`)).toBe(true)
})
it('pede login antes de carregar a ficha', async () => {
  session.mockResolvedValue(null)
  await expect(Page({ params: params() })).rejects.toThrow('redirect:/auth/login')
})
it.each(['other-player', 'other-narrator'])('impede acesso de %s à evolução alheia', async actor => {
  session.mockResolvedValue({ user: { sub: actor } })
  await expect(Page({ params: params() })).rejects.toThrow('not-found')
})
it('recusa IDs manipulados, ficha inexistente e tipo sem evolução implementada', async () => {
  await expect(Page({ params: Promise.resolve({ id: '../../other' }) })).rejects.toThrow('not-found')
  await expect(Page({ params: Promise.resolve({ id: '33333333-3333-4333-8333-333333333333' }) })).rejects.toThrow('not-found')
  await db.execute(sql`UPDATE characters SET character_type = 'HUMAN_NPC' WHERE id = ${id}::uuid`)
  await expect(Page({ params: params() })).rejects.toThrow('not-found')
})

