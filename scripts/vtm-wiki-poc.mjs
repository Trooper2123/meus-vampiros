import { setTimeout as pause } from 'node:timers/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const DEFAULT_ENDPOINT = 'https://vtm.paradoxwikis.com/api.php'
const MAX_BYTES = 1024 * 1024
const TIMEOUT_MS = 10_000
// Intervalo publicado em https://vtm.paradoxwikis.com/robots.txt.
const REQUEST_INTERVAL_MS = 15_000

/**
 * @typedef {object} WikiProbeReport
 * @property {'BLOCKED'} status
 * @property {'BLOCKED'|'PASSED'} technicalStatus
 * @property {string} checkedAt
 * @property {{siteinfo:boolean,recentchanges:boolean,pagination:boolean,revisions:boolean}} checks
 * @property {'UNVERIFIED'} licenseStatus
 * @property {false} publicationAllowed
 * @property {string} [endpoint]
 * @property {boolean} [rightsMetadataPresent]
 * @property {number} [pageId]
 * @property {number} [revisionId]
 * @property {{code:string,message:string,httpStatus?:number}} [reason]
 */

class ProbeFailure extends Error {
  constructor(code, message, httpStatus) {
    super(message)
    this.code = code
    this.httpStatus = httpStatus
  }
}

function endpointUrl(value) {
  let url
  try { url = new URL(value) } catch { throw new ProbeFailure('INVALID_ENDPOINT', 'Endpoint da wiki inválido.') }
  if (url.protocol !== 'https:' || url.hostname !== 'vtm.paradoxwikis.com' || url.port || url.username || url.password || url.search || url.hash || !['/api.php', '/w/api.php'].includes(url.pathname)) {
    throw new ProbeFailure('INVALID_ENDPOINT', 'Use apenas o endpoint HTTPS autorizado da VTM Wiki, sem credenciais, parâmetros ou fragmentos.')
  }
  return url
}

async function readJson(endpoint, params) {
  const url = new URL(endpoint)
  url.search = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params }).toString()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  let reader
  try {
    const response = await fetch(url, {
      method: 'GET', redirect: 'error', credentials: 'omit', cache: 'no-store', signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'MeusVampiros-WikiPOC/0.1 (diagnostico somente leitura)' },
    })
    if (response.status !== 200) throw new ProbeFailure('HTTP_ERROR', 'A wiki não autorizou ou não concluiu a consulta de metadados.', response.status)
    if (response.url && new URL(response.url).origin !== endpoint.origin) throw new ProbeFailure('INVALID_ORIGIN', 'A resposta não pertence à origem autorizada.')
    if (response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') throw new ProbeFailure('UNEXPECTED_CONTENT', 'A wiki não retornou JSON; acesso técnico não confirmado.')
    if (Number(response.headers.get('content-length')) > MAX_BYTES) throw new ProbeFailure('RESPONSE_TOO_LARGE', 'A resposta excede o limite de 1 MiB.')
    if (!response.body) throw new ProbeFailure('INVALID_RESPONSE', 'A wiki retornou uma resposta vazia.')
    reader = response.body.getReader()
    const chunks = []
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BYTES) throw new ProbeFailure('RESPONSE_TOO_LARGE', 'A resposta excede o limite de 1 MiB.')
      chunks.push(value)
    }
    let body
    try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { throw new ProbeFailure('INVALID_JSON', 'A wiki retornou JSON inválido.') }
    if (!isRecord(body) || body.error || body.errors || body.warnings || !isRecord(body.query)) throw new ProbeFailure('INVALID_RESPONSE', 'A resposta não confirma o formato MediaWiki esperado.')
    return body
  } catch (error) {
    if (controller.signal.aborted) throw new ProbeFailure('TIMEOUT', 'A consulta excedeu o limite de 10 segundos.')
    if (error instanceof ProbeFailure) throw error
    throw new ProbeFailure('NETWORK_ERROR', 'Não foi possível consultar a wiki; nenhum conteúdo foi importado.')
  } finally {
    clearTimeout(timer)
    controller.abort()
    if (reader) void reader.cancel().catch(() => {})
  }
}

function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value) }
function positiveId(value) { return Number.isSafeInteger(value) && value > 0 }
function validTimestamp(value) { return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value) && Number.isFinite(Date.parse(value)) }

/** POC de metadados; não ingere páginas nem autoriza publicação de conteúdo. */
export async function probeVtmWiki(baseUrl = process.env.VTM_WIKI_API_BASE_URL ?? DEFAULT_ENDPOINT) {
  /** @type {WikiProbeReport} */
  const report = {
    status: 'BLOCKED', technicalStatus: 'BLOCKED', checkedAt: new Date().toISOString(),
    checks: { siteinfo: false, recentchanges: false, pagination: false, revisions: false },
    licenseStatus: 'UNVERIFIED', publicationAllowed: false,
  }
  try {
    const endpoint = endpointUrl(baseUrl)
    report.endpoint = endpoint.href
    const site = await readJson(endpoint, { meta: 'siteinfo', siprop: 'general|rightsinfo' })
    if (!isRecord(site.query.general) || typeof site.query.general.generator !== 'string' || !site.query.general.generator.startsWith('MediaWiki ')) throw new ProbeFailure('INVALID_SITEINFO', 'siteinfo não confirmou uma instalação MediaWiki.')
    report.checks.siteinfo = true
    report.rightsMetadataPresent = isRecord(site.query.rightsinfo) && typeof site.query.rightsinfo.url === 'string' && Boolean(site.query.rightsinfo.url)
    await pause(REQUEST_INTERVAL_MS)
    const changesParams = { list: 'recentchanges', rctype: 'edit|new', rcprop: 'title|ids|timestamp', rclimit: '1' }
    const changes = await readJson(endpoint, changesParams)
    if (!Array.isArray(changes.query.recentchanges) || changes.query.recentchanges.length !== 1) throw new ProbeFailure('INVALID_RECENTCHANGES', 'Não foi possível confirmar uma alteração recente de página.')
    const change = changes.query.recentchanges[0]
    if (!isRecord(change) || !positiveId(change.pageid) || !positiveId(change.revid) || !validTimestamp(change.timestamp)) throw new ProbeFailure('INVALID_RECENTCHANGES', 'A alteração recente não contém IDs e timestamp válidos.')
    report.checks.recentchanges = true
    if (isRecord(changes.continue) && typeof changes.continue.rccontinue === 'string' && changes.continue.rccontinue.length > 0 && changes.continue.rccontinue.length <= 1024 && typeof changes.continue.continue === 'string' && changes.continue.continue.length <= 128) {
      await pause(REQUEST_INTERVAL_MS)
      const next = await readJson(endpoint, { ...changesParams, rccontinue: changes.continue.rccontinue, continue: changes.continue.continue })
      const nextChange = next.query.recentchanges?.[0]
      if (!Array.isArray(next.query.recentchanges) || next.query.recentchanges.length !== 1 || !isRecord(nextChange) || !positiveId(nextChange.pageid) || !positiveId(nextChange.revid) || !validTimestamp(nextChange.timestamp) || nextChange.revid === change.revid) throw new ProbeFailure('INVALID_CONTINUATION', 'A continuação não confirmou outra revisão válida.')
      report.checks.pagination = true
    }
    await pause(REQUEST_INTERVAL_MS)
    const revisions = await readJson(endpoint, { prop: 'revisions', pageids: String(change.pageid), rvprop: 'ids|timestamp', rvlimit: '1' })
    const page = revisions.query.pages?.[0]
    const revision = page?.revisions?.[0]
    if (!Array.isArray(revisions.query.pages) || revisions.query.pages.length !== 1 || page?.pageid !== change.pageid || !Array.isArray(page.revisions) || page.revisions.length !== 1 || !isRecord(revision) || !positiveId(revision.revid) || !validTimestamp(revision.timestamp)) throw new ProbeFailure('INVALID_REVISION', 'A consulta não confirmou metadados da revisão solicitada.')
    report.checks.revisions = true
    report.pageId = page.pageid
    report.revisionId = revision.revid
    if (!report.checks.pagination) throw new ProbeFailure('PAGINATION_UNVERIFIED', 'Paginação não confirmada; não habilitar sincronização incremental.')
    report.technicalStatus = 'PASSED'
    report.reason = { code: 'EDITORIAL_REVIEW_REQUIRED', message: 'Metadados acessíveis. Conteúdo V5, limites e termos ainda exigem verificação antes de qualquer ingestão.' }
  } catch (error) {
    report.reason = error instanceof ProbeFailure
      ? { code: error.code, message: error.message, ...(error.httpStatus ? { httpStatus: error.httpStatus } : {}) }
      : { code: 'PROBE_FAILED', message: 'Não foi possível concluir o diagnóstico com segurança.' }
  }
  return report
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const report = await probeVtmWiki()
  console.log(JSON.stringify(report, null, 2))
  process.exitCode = 1
}
