import { renderToStaticMarkup } from 'react-dom/server'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { CharacterSummaryClient } from '@/app/characters/[id]/character-summary-client'
import { CharacterSummary } from '@/components/character-summary/character-summary'
import { NotesBacklinks } from '@/components/notes/notes-panel'
import { CharacterDisciplineProgression } from '@/components/character-summary/character-discipline-progression'
import { SummaryHeader } from '@/components/character-summary/summary-header'
import { SummaryAttributes } from '@/components/character-summary/summary-attributes'
import { SummarySkills } from '@/components/character-summary/summary-skills'

const hooks = vi.hoisted(() => ({ index: 0, values: [] as unknown[], setRollPrefill: vi.fn() }))
vi.mock('react', async original => ({
  ...await original<typeof import('react')>(),
  useState: (initial: unknown) => {
    const index = hooks.index++
    hooks.values[index] ??= initial
    return [hooks.values[index], (next: unknown) => {
      hooks.values[index] = next
      if (index === 0) hooks.setRollPrefill(next)
    }]
  },
}))

type Element = ReactElement<Record<string, any>>
function elements(node: ReactNode): Element[] {
  if (Array.isArray(node)) return node.flatMap(elements)
  if (!node || typeof node !== 'object' || !('props' in node)) return []
  const element = node as Element
  return [element, ...elements(element.props.children)]
}
function renderSummary(data: ComponentProps<typeof CharacterSummaryClient>['data']) {
  hooks.index = 0
  hooks.values = []
  const tree = CharacterSummaryClient({ data })
  const summary = elements(tree).find(element => element.type === CharacterSummary)!
  return { tree, summary }
}
beforeEach(() => {
  hooks.index = 0
  hooks.values = []
  hooks.setRollPrefill.mockClear()
})

it.each([['PLAYER_VAMPIRE', 'CHARACTER'], ['HUMAN_NPC', 'NPC'], ['VAMPIRE_NPC', 'NPC']])('anotações de %s abrem em nova guia junto ao nome', (characterType, targetType) => {
  const data: ComponentProps<typeof CharacterSummaryClient>['data'] = { id: '11111111-1111-4111-8111-111111111111', characterType, name: 'Helena', clan: null, predator: null, generation: null, campaignName: null, campaignTheme: null, attributes: {}, skills: {}, merits: [], flaws: [], disciplines: [], resources: { humanidade: 7, vontade: 5, vitalidade: 5, fome: 1 } }
  const { tree, summary } = renderSummary(data)
  const actions = summary.props.headerActions
  const action = actions.props.children.find((child: ReactElement<{ href?: string }> | false) => child && child.props.href?.startsWith('/notes'))
  expect(action.props.href).toBe(`/notes?targetType=${targetType}&targetId=${data.id}`)
  expect(action.props.target).toBe('_blank')
  expect(action.props.rel).toBe('noopener noreferrer')
  const html = renderToStaticMarkup(SummaryHeader({ ...data, actions }))
  expect(html.indexOf('Helena')).toBeLessThan(html.indexOf('target="_blank"'))
  expect(html).toContain('abre em nova guia')
  expect(html.includes(`/characters/${data.id}/evolution`)).toBe(characterType === 'PLAYER_VAMPIRE')
  expect(summary.props.specialties).toBeUndefined()
  expect(elements(tree).some(element => element.type === CharacterDisciplineProgression)).toBe(false)
  expect(elements(tree).some(element => element.type === NotesBacklinks)).toBe(false)
})

it('o dossiê leva atributos e habilidades ao painel existente', () => {
  const data: ComponentProps<typeof CharacterSummaryClient>['data'] = { id: '11111111-1111-4111-8111-111111111111', characterType: 'PLAYER_VAMPIRE', name: 'Helena', clan: null, predator: null, generation: null, campaignName: null, campaignTheme: null, attributes: { forca: 3 }, skills: { Briga: 2 }, merits: [], flaws: [], disciplines: [], resources: { humanidade: 7, vontade: 5, vitalidade: 5, fome: 1 } }
  const { summary } = renderSummary(data)
  const attributes = SummaryAttributes({ attributes: data.attributes, onRoll: summary.props.onRollAttribute })
  const skills = SummarySkills({ skills: data.skills, onRoll: summary.props.onRollSkill })
  expect(renderToStaticMarkup(attributes)).toContain('href="#rolagens"')
  expect(renderToStaticMarkup(skills)).toContain('href="#rolagens"')
  elements(attributes).find(element => element.type === 'a')!.props.onClick()
  elements(skills).find(element => element.type === 'a')!.props.onClick()
  expect(hooks.setRollPrefill).toHaveBeenNthCalledWith(1, { attribute: 'forca' })
  expect(hooks.setRollPrefill).toHaveBeenNthCalledWith(2, { skill: 'briga' })
})

it('mantém a navegação lateral contextual ligada a seções existentes e em fluxo normal', () => {
  const data: ComponentProps<typeof CharacterSummaryClient>['data'] = { id: '11111111-1111-4111-8111-111111111111', characterType: 'PLAYER_VAMPIRE', name: 'Helena', clan: null, predator: null, generation: null, campaignName: null, campaignTheme: null, attributes: {}, skills: {}, merits: [], flaws: [], disciplines: [], resources: { humanidade: 7, vontade: 5, vitalidade: 5, fome: 1 } }
  const { tree } = renderSummary(data)
  const nav = elements(tree).find(element => element.type === 'nav' && element.props.className === 'character-summary-nav')!
  const html = renderToStaticMarkup(nav)
  expect(nav.props['aria-label']).toBe('Navegação do dossiê')
  expect(html).toContain('aria-current="page"')
  expect(elements(nav).filter(element => element.type === 'button').map(element => element.props.children)).toEqual([
    'Visão geral', 'Atributos', 'Habilidades', 'Vantagens e defeitos', 'Disciplinas', 'Potência de Sangue', 'Recursos', 'Rolagens',
  ])
  elements(nav).find(element => element.type === 'button' && element.props.children === 'Atributos')!.props.onClick()
  expect(hooks.values[1]).toBe('atributos')
})
