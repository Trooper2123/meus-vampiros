import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  session: vi.fn(),
  getPlayerCampaigns: vi.fn(),
}))

vi.mock('@/lib/auth0', () => ({ getSessionOrDev: mocks.session }))
vi.mock('@/lib/player-campaigns', () => ({
  getPlayerCampaigns: mocks.getPlayerCampaigns,
  isInactiveCampaign: (status: string) => ['Arquivada', 'Encerrada', 'Pausada'].includes(status),
}))
vi.mock('next/navigation', () => ({ redirect: (href: string) => { throw new Error(`NEXT_REDIRECT:${href}`) } }))
vi.mock('swr', () => ({ default: () => ({ data: { campaigns: [] } }) }))

import { ArchiveHeader } from '@/components/archive-header'
import { PlayerCampaignList } from '@/components/player-campaigns/player-campaign-list'
import PlayerCampaignsPage from '@/app/campaigns/player/page'

afterEach(() => vi.clearAllMocks())

const campaigns = [
  { id: 'active-id', name: 'Noite Atual', theme: 'Cidade', principios: null, status: 'Ativa', masterName: 'Narrador', characterCount: 1 },
  { id: 'inactive-id', name: 'Crônica Antiga', theme: null, principios: null, status: 'Pausada', masterName: null, characterCount: 1 },
]

it('exige sessão e deriva a lista do ator autenticado', async () => {
  mocks.session.mockResolvedValue(null)
  await expect(PlayerCampaignsPage({ searchParams: Promise.resolve({}) })).rejects.toThrow('NEXT_REDIRECT:/auth/login?returnTo=/campaigns/player')

  mocks.session.mockResolvedValue({ user: { sub: 'auth0|player' } })
  mocks.getPlayerCampaigns.mockResolvedValue(campaigns)
  const page = await PlayerCampaignsPage({ searchParams: Promise.resolve({ view: 'inactive' }) })
  const markup = renderToStaticMarkup(await PlayerCampaignList(page.props))

  expect(mocks.getPlayerCampaigns).toHaveBeenCalledWith('auth0|player')
  expect(markup).toContain('Crônica Antiga')
  expect(markup).not.toContain('Noite Atual')
  expect(markup).toContain('Minhas mesas')
  expect(markup).toContain('Visão do Jogador')
  expect(markup).toContain('Jogador · Minhas mesas')
})

it('separa os caminhos e marca a perspectiva e o filtro ativos', () => {
  const markup = renderToStaticMarkup(createElement(ArchiveHeader, {
    title: 'Campanhas', variant: 'campaigns', campaignPerspective: 'player', campaignSection: 'inactive',
  }))

  expect(markup).toContain('href="/campaigns"')
  expect(markup).toContain('href="/campaigns?view=inactive"')
  expect(markup).toContain('href="/campaigns/player"')
  expect(markup).toMatch(/aria-current="page" class="is-active" href="\/campaigns\/player\?view=inactive"/)
  expect(markup).toContain('href="/profile"')
  expect(markup).toContain('Pesquisa e referência')
})

it('mostra estado vazio quando o usuário ainda não tem mesas como jogador', async () => {
  mocks.getPlayerCampaigns.mockResolvedValue([])
  const markup = renderToStaticMarkup(await PlayerCampaignList({ actorId: 'auth0|empty', inactive: false }))
  expect(markup).toContain('Nenhuma mesa encontrada')
  expect(markup).toContain('Vincule um personagem a uma campanha')
})
