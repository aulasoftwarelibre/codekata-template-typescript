import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: { provider: 'v8' },
    include: ['src/**/*.spec.ts'],
    mockReset: true,
    reporters:
      process.env.GITHUB_ACTIONS === 'true'
        ? ['verbose', 'github-actions']
        : ['verbose'],
  },
})
