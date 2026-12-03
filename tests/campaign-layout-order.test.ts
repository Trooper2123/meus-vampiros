import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('navegação da gestão da mesa', () => {
  it('preserva as vistas conhecidas, seus destinos e acesso do Narrador', () => {
    const source = readFileSync('app/campaigns/[id]/page.tsx', 'utf8')
    const views = ['overview', 'characters', 'participants', 'npcs', 'handouts', 'calendar', 'xp', 'possessions', 'limits', 'missions', 'projects', 'coterie', 'messages', 'notes', 'research', 'settings']
    expect(source).toContain("const view = allowedViews.find(item => item === requestedView) ?? 'overview'")
    expect(source).toContain("const viewHref = (nextView: string) => `/campaigns/${campaign.id}?view=${nextView}`")
    for (const view of views) expect(source).toContain(`href={viewHref('${view}')}`)
    expect(source).toContain("if (!campaign) notFound()")
    expect(source).not.toContain('<AwakePanel')
    expect(source).not.toContain('<BloodPolicySettings')
    expect(source).not.toContain('<LiveKitRoomLink')
    expect(source).not.toContain('/npcs?campaignId=')
    expect(source).not.toContain('/npcs/new')
    expect(source).not.toContain('MasterPredatorReviewPanel')
    expect(source).not.toContain('/evolution')
  })

  it('deixa a videochamada somente dentro do modo sessão', () => {
    const tools = readFileSync('components/campaign-calendar/campaign-tools.tsx', 'utf8')
    const session = readFileSync('components/game-session/session-workspace.tsx', 'utf8')
    expect(tools).not.toContain('LiveKitRoomLink')
    expect(session).toContain('<LiveKitRoomLink')
    expect(session).toContain('<SessionPlayerWorkspace')
  })

  it('reaproveita catálogo filtrado e criação contextual de NPCs', () => {
    const catalogue = readFileSync('components/npcs/npc-catalogue.tsx', 'utf8')
    expect(catalogue).toContain('<NewNpcModal campaignId={campaignId} />')
    expect(catalogue).toContain('data?.npcs.map(npc =>')
    expect(catalogue).toContain('`/npcs/${npc.id}`')
  })
})
