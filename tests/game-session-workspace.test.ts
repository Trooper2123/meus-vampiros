import { createElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ data: null as unknown, error: null as Error | null, refreshIntervals: [] as number[] }))
vi.mock('swr', () => ({ SWRConfig: ({ children }: { children: ReactNode }) => children, default: (url: string | null, _read: unknown, options: { refreshInterval?: number } = {}) => { mocks.refreshIntervals.push(options.refreshInterval ?? 0); const path = url ?? ''; const resource = { state: { hunger: 1, healthCurrent: 4, willpowerCurrent: 5 }, maxima: { healthMax: 5, willpowerMax: 5 } }; const data = path.includes('/resources') ? resource : path.includes('/participants') ? { participants: [] } : path.includes('/character-sms') ? { enabled: false, threads: [] } : mocks.data; return { data, error: path.endsWith('/sessions') ? mocks.error : null, mutate: async () => data } }, useSWRConfig: () => ({ mutate: async () => undefined }) }))
vi.mock('@/components/livekit/livekit-room-link', () => ({ LiveKitRoomLink: () => createElement('div', { 'aria-label': 'Videochamada' }, 'Sala de vídeo') }))
vi.mock('@/components/character-summary/session-resources', () => ({ SessionResources: ({ characterId }: { characterId: string }) => createElement('div', null, `Recursos ${characterId}`) }))
vi.mock('@/components/character-summary/character-rolls', () => ({ CharacterRolls: ({ characterId }: { characterId: string }) => createElement('div', null, `Rolagens ${characterId}`) }))
vi.mock('@/components/awake-panel', () => ({ AwakePanel: () => createElement('div', null, 'Despertar') }))
vi.mock('@/components/master-panel', () => ({ CampaignPossessionsManager: () => createElement('div', null, 'XP e pertences') }))
vi.mock('@/components/notes/notes-panel', () => ({ NotesPanel: () => createElement('div', null, 'Anotações') }))
vi.mock('@/components/npcs/npc-session-panel', () => ({ NpcSessionPanel: () => createElement('div', null, 'NPCs autorizados'), SessionReveals: () => createElement('div', null, 'Revelações autorizadas') }))

import { CampaignSessionWorkspace } from '@/components/game-session/session-workspace'

const campaignId = '11111111-1111-4111-8111-111111111111'
const session = { id: '22222222-2222-4222-8222-222222222222', status: 'ACTIVE' as const, revision: 1, chronicleNightIds: [] }
function render(canManage: boolean, characters: Array<{ id: string; name: string }>, activeSession: typeof session | null = session, sessions: Array<{ id: string; status: 'ACTIVE' | 'CLOSED'; startedAt: string }> = activeSession ? [{ id: activeSession.id, status: activeSession.status, startedAt: '2026-10-29T20:00:00Z' }] : []) {
  mocks.refreshIntervals = []
  mocks.data = { session: activeSession, sessions, canManage, characters }
  return renderToStaticMarkup(createElement(CampaignSessionWorkspace, { campaignId, actorId: 'actor' }))
}

it('jogador vê somente as fichas autorizadas e acessa as ferramentas do próprio espaço', () => {
  const html = render(false, [{ id: 'own', name: 'Ficha autorizada' }])
  expect(html).toContain('Ficha autorizada')
  expect(html).toContain('Resumo da Ficha')
  expect(html).toContain('Vitalidade')
  expect(html).toContain('Rolar Dados')
  expect(html).not.toContain('/master/catalogo')
  expect(html).not.toContain('/master/vantagens-defeitos')
  expect(html).toContain('Sala de vídeo')
  expect(html).toContain('Videochamada')
  expect(html).toContain('Anotações')
  expect(html).not.toContain('Despertar')
  expect(html).not.toContain('XP e pertences')
  expect(mocks.refreshIntervals).toContain(5000)
})

it('Narrador recebe ferramentas contextuais com sessão ativa', () => {
  const html = render(true, [{ id: 'approved', name: 'Ficha aprovada' }])
  expect(html).toContain('Encerrar')
  expect(html).toContain('Início da noite')
  expect(html).toContain('XP e pertences')
  expect(html).toContain('Pesquisas')
  expect(html).toContain('/characters/approved/summary')
})

it('mantém a videochamada acessível antes de iniciar o modo sessão', () => {
  const html = render(false, [], null)
  expect(html).toContain('Sala de vídeo')
  expect(html).toContain('Videochamada')
})

it('permite ao jogador selecionar uma sessão encerrada para consultar o histórico', () => {
  const html = render(false, [], null, [{ id: 'closed', status: 'CLOSED', startedAt: '2026-10-29T20:00:00Z' }])
  expect(html).toContain('Sessão para consultar notas e revelações')
  expect(html).toMatch(/<option value="closed" selected="">.*Encerrada/)
})

it('informa carregamento antes de receber o snapshot autorizado', () => {
  mocks.data = null
  const html = renderToStaticMarkup(createElement(CampaignSessionWorkspace, { campaignId, actorId: 'actor' }))
  expect(html).toContain('Carregando sessão...')
  expect(html).not.toContain('Aguardando o Narrador')
  expect(html).not.toContain('Sala de vídeo')
})

it('descarta a projeção anterior e informa a falha de revalidação', () => {
  mocks.error = new Error('Acesso negado.')
  try {
    const html = render(true, [{ id: 'private', name: 'Ficha privada' }])
    expect(html).toContain('Acesso negado.')
    for (const content of ['Ficha privada', 'Recursos private', 'Rolagens private', 'Sala de vídeo', 'Despertar', 'XP e pertences', 'Anotações', 'Encerrar sessão']) {
      expect(html).not.toContain(content)
    }
  } finally {
    mocks.error = null
  }
})
