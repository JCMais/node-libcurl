import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globalSetup: ['./test/globalSetup.ts'],
    testTimeout: 60000,
    pool: 'forks',
    execArgv: ['--expose-gc'],
  },
})
