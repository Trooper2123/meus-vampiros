import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { probeVtmWiki } from '../scripts/vtm-wiki-poc.mjs'
import { setTimeout as pause } from 'node:timers/promises'

vi.mock('node:timers/promises', () => ({ setTimeout: vi.fn().mockResolvedValue(undefined) }))
const fetcher = vi.fn<typeof fetch>()
const timestamp = '2026-10-26T20:00:00Z'
const change = { pageid: 7, revid: 11, timestamp }
const site = { query: { general: { generator: 'MediaWiki synthetic-test' }, rightsinfo: { url: 'https://example.invalid/license' } } }
const recent = { query: { recentchanges: [change] }, continue: { rccontinue: '20261026200000|11', continue: '-||' } }
const next = { query: { recentchanges: [{ ...change, revid: 10 }] } }
const revisions = { query: { pages: [{ pageid: 7, revisions: [{ revid: 12, timestamp }] }] } }
function json(body: unknown, init: ResponseInit = {}) { return Response.json(body, init) }
function successfulResponses() {
  fetcher.mockResolvedValueOnce(json(site)).mockResolvedValueOnce(json(recent)).mockResolvedValueOnce(json(next)).mockResolvedValueOnce(json(revisions))
}

beforeEach(() => { vi.clearAllMocks(); fetcher.mockReset(); vi.stubGlobal('fetch', fetcher) })
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

describe('POC de metadados da VTM Wiki, sem rede ou banco reais', () => {
  it('confirma capacidades sem liberar ingestão nem copiar conteúdo', async () => {
    successfulResponses()
    const report = await probeVtmWiki()
    expect(report).toMatchObject({ status: 'BLOCKED', technicalStatus: 'PASSED', licenseStatus: 'UNVERIFIED', publicationAllowed: false, pageId: 7, revisionId: 12, checks: { siteinfo: true, recentchanges: true, pagination: true, revisions: true }, reason: { code: 'EDITORIAL_REVIEW_REQUIRED' } })
    expect(fetcher).toHaveBeenCalledTimes(4)
    expect(vi.mocked(pause).mock.calls).toEqual([[15_000], [15_000], [15_000]])
    for (const [input, init] of fetcher.mock.calls) {
      const url = new URL(String(input))
      expect(url.origin).toBe('https://vtm.paradoxwikis.com')
      expect(url.searchParams.get('action')).toBe('query')
      expect(url.searchParams.get('formatversion')).toBe('2')
      expect(url.searchParams.get('rvprop') ?? '').not.toContain('content')
      expect(init).toMatchObject({ method: 'GET', redirect: 'error', credentials: 'omit', cache: 'no-store' })
    }
    expect(new URL(String(fetcher.mock.calls[2][0])).searchParams.get('rccontinue')).toBe(recent.continue.rccontinue)
    expect(new URL(String(fetcher.mock.calls[3][0])).searchParams.get('pageids')).toBe('7')
    expect(JSON.stringify(report)).not.toContain('example.invalid')
  })

  it.each([
    'http://vtm.paradoxwikis.com/api.php', 'https://127.0.0.1/api.php', 'https://169.254.169.254/api.php',
    'https://vtm.paradoxwikis.com.evil.invalid/api.php', 'https://vtm.paradoxwikis.com:8443/api.php',
    'https://user:password@vtm.paradoxwikis.com/api.php', 'https://vtm.paradoxwikis.com/api.php?action=edit',
    'https://vtm.paradoxwikis.com/api.php#fragment', 'https://vtm.paradoxwikis.com/VTM_Wiki',
    'https://vtm.paradoxwikis.com/%61pi.php', 'not-a-url',
  ])('rejeita endpoint não autorizado sem fazer request: %s', async endpoint => {
    const report = await probeVtmWiki(endpoint)
    expect(report.reason?.code).toBe('INVALID_ENDPOINT')
    expect(report.publicationAllowed).toBe(false)
    expect(fetcher).not.toHaveBeenCalled()
    expect(JSON.stringify(report)).not.toContain('password')
  })

  it.each([401, 403, 429, 503])('interrompe em HTTP %i sem retry nem vazar corpo', async status => {
    fetcher.mockResolvedValue(json({ token: 'private-response' }, { status, headers: { 'Retry-After': '120' } }))
    const report = await probeVtmWiki()
    expect(report.reason).toMatchObject({ code: 'HTTP_ERROR', httpStatus: status })
    expect(JSON.stringify(report)).not.toContain('private-response')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('não segue redirecionamentos', async () => {
    fetcher.mockResolvedValue(new Response(null, { status: 302, headers: { Location: 'http://127.0.0.1/secret' } }))
    expect((await probeVtmWiki()).reason?.code).toBe('HTTP_ERROR')
    expect(fetcher.mock.calls[0][1]?.redirect).toBe('error')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('rejeita resposta com origem final divergente', async () => {
    const response = json(site)
    Object.defineProperty(response, 'url', { value: 'https://evil.invalid/api.php' })
    fetcher.mockResolvedValue(response)
    expect((await probeVtmWiki()).reason?.code).toBe('INVALID_ORIGIN')
  })

  it('rejeita desafio HTML sem tratá-lo como API', async () => {
    fetcher.mockResolvedValue(new Response('<html>private-response</html>', { headers: { 'Content-Type': 'text/html' } }))
    const report = await probeVtmWiki()
    expect(report.reason?.code).toBe('UNEXPECTED_CONTENT')
    expect(JSON.stringify(report)).not.toContain('private-response')
  })

  it('rejeita JSON inválido', async () => {
    fetcher.mockResolvedValue(new Response('{', { headers: { 'Content-Type': 'application/json' } }))
    expect((await probeVtmWiki()).reason?.code).toBe('INVALID_JSON')
  })

  it.each([{ error: { info: 'private-response' } }, { query: {}, warnings: { info: 'private-response' } }, null, []])('rejeita erros e envelopes inesperados: %j', async body => {
    fetcher.mockResolvedValue(json(body))
    expect((await probeVtmWiki()).reason?.code).toBe('INVALID_RESPONSE')
  })

  it('limita o tamanho anunciado antes de ler o body', async () => {
    fetcher.mockResolvedValue(json(site, { headers: { 'Content-Length': String(1024 * 1024 + 1) } }))
    expect((await probeVtmWiki()).reason?.code).toBe('RESPONSE_TOO_LARGE')
  })

  it('limita bytes reais mesmo com tamanho anunciado falso', async () => {
    const cancel = vi.fn()
    const stream = new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(1024 * 1024 + 1)) }, cancel })
    fetcher.mockResolvedValue(new Response(stream, { headers: { 'Content-Type': 'application/json', 'Content-Length': '1' } }))
    expect((await probeVtmWiki()).reason?.code).toBe('RESPONSE_TOO_LARGE')
    expect(cancel).toHaveBeenCalled()
  })

  it('aborta a conexão em 10 segundos sem expor erro interno', async () => {
    vi.useFakeTimers()
    fetcher.mockImplementation((_input, init) => new Promise((_resolve, reject) => init?.signal?.addEventListener('abort', () => reject(new Error('private-network-error')))))
    const pending = probeVtmWiki()
    await vi.advanceTimersByTimeAsync(10_000)
    const report = await pending
    expect(report.reason?.code).toBe('TIMEOUT')
    expect(JSON.stringify(report)).not.toContain('private-network-error')
  })

  it('mantém o timeout durante a leitura de um body incompleto', async () => {
    vi.useFakeTimers()
    fetcher.mockImplementation(async (_input, init) => new Response(new ReadableStream({ start(controller) { init?.signal?.addEventListener('abort', () => controller.error(new Error('aborted'))) } }), { headers: { 'Content-Type': 'application/json' } }))
    const pending = probeVtmWiki()
    await vi.advanceTimersByTimeAsync(10_000)
    expect((await pending).reason?.code).toBe('TIMEOUT')
  })

  it('sanitiza falhas de rede e não repete a consulta', async () => {
    fetcher.mockRejectedValue(new Error('private-network-error credential=secret'))
    const report = await probeVtmWiki()
    expect(report.reason?.code).toBe('NETWORK_ERROR')
    expect(JSON.stringify(report)).not.toContain('credential')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('não confirma paginação quando o servidor não fornece continue', async () => {
    fetcher.mockResolvedValueOnce(json(site)).mockResolvedValueOnce(json({ query: recent.query })).mockResolvedValueOnce(json(revisions))
    const report = await probeVtmWiki()
    expect(report.checks.revisions).toBe(true)
    expect(report.checks.pagination).toBe(false)
    expect(report.reason?.code).toBe('PAGINATION_UNVERIFIED')
  })

  it('não aceita continuação repetindo a mesma revisão', async () => {
    fetcher.mockResolvedValueOnce(json(site)).mockResolvedValueOnce(json(recent)).mockResolvedValueOnce(json({ query: recent.query }))
    expect((await probeVtmWiki()).reason?.code).toBe('INVALID_CONTINUATION')
  })

  it('não aceita revisão de outra página', async () => {
    fetcher.mockResolvedValueOnce(json(site)).mockResolvedValueOnce(json(recent)).mockResolvedValueOnce(json(next)).mockResolvedValueOnce(json({ query: { pages: [{ pageid: 999, revisions: [{ revid: 12, timestamp }] }] } }))
    expect((await probeVtmWiki()).reason?.code).toBe('INVALID_REVISION')
  })
})
