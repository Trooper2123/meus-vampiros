import { defineConfig } from 'vitest/config'

// A POC não usa o globalSetup PostgreSQL nem carrega credenciais do aplicativo.
export default defineConfig({
  test: { environment: 'node', include: ['tests/vtm-wiki-poc.test.ts'] },
})
