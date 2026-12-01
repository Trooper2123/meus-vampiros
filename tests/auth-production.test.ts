import { afterEach, expect, it, vi } from 'vitest'

const session = vi.hoisted(() => vi.fn())
vi.mock('@auth0/nextjs-auth0/server', () => ({ Auth0Client: class { getSession = session } }))
import { getSessionOrDev, getUserOrDev } from '@/lib/auth0'

afterEach(() => { vi.unstubAllEnvs(); session.mockReset() })

it.each(['1', '0', undefined])('produção nunca aceita bypass com flag %s', async flag => {
  vi.stubEnv('NODE_ENV', 'production')
  vi.stubEnv('DEV_AUTH_BYPASS', flag)
  session.mockResolvedValue(null)
  expect(await getSessionOrDev()).toBeNull()
  expect(await getUserOrDev()).toBeNull()
  session.mockResolvedValue({ user: { sub: 'real-user' } })
  expect(await getUserOrDev()).toEqual({ sub: 'real-user' })
})

it('só libera identidade local com opt-in explícito em desenvolvimento local', async () => {
  vi.stubEnv('NODE_ENV', 'development')
  vi.stubEnv('DEV_AUTH_BYPASS', '')
  expect(await getUserOrDev()).toBeNull()
  session.mockClear()
  vi.stubEnv('DEV_AUTH_BYPASS', '1')
  expect(await getUserOrDev()).toMatchObject({ sub: 'dev|local' })
  expect(session).not.toHaveBeenCalled()
})

it('bloqueia bypass em testes e em deployments Vercel', async () => {
  vi.stubEnv('DEV_AUTH_BYPASS', '1')
  vi.stubEnv('NODE_ENV', 'test')
  expect(await getUserOrDev()).toBeNull()
  vi.stubEnv('NODE_ENV', 'development')
  vi.stubEnv('VERCEL', '1')
  expect(await getUserOrDev()).toBeNull()
  expect(session).toHaveBeenCalledTimes(2)
})
