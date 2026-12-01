import { expect, it, vi } from 'vitest'
import { getMasterResearchCatalog, pool } from '@/lib/db'

it('reads the research catalog without writing to it', async () => {
  if (!pool) throw new Error('Configure o PostgreSQL local de testes.')
  const client = await pool.connect()
  const query = vi.spyOn(client, 'query')
  const connect = vi.spyOn(pool, 'connect').mockImplementation(async () => client)
  try {
    await getMasterResearchCatalog()
    const statements = query.mock.calls.map(([statement]) => String(statement).trim())
    expect(statements[0]).toBe('BEGIN READ ONLY')
    expect(statements.some(statement => /^(INSERT|UPDATE|DELETE|CREATE|ALTER)\b/i.test(statement))).toBe(false)
  } finally {
    connect.mockRestore()
    query.mockRestore()
  }
})
