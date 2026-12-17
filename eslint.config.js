import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  ...config.default,
  ...config.recommendedActions,
  {
    rules: {
      'jest/no-restricted-jest-methods': 'off',
    },
  },
  {
    // @lvce-editor/test-with-playwright 15.x pins @playwright/test 1.59.0; the override keeps the 1.60.0 that Node 26 CI needs
    files: ['package.json'],
    rules: {
      'eslint-config/no-overrides': 'off',
    },
  },
])
