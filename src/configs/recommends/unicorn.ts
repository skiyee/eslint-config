import type { FlatConfigItem, UnicornOptions } from '../../types'

import { interopDefault } from '../../helper/utils'

/**
 * More than 100 powerful ESLint rules
 */
export async function unicorn(
  options: UnicornOptions = {},
): Promise<FlatConfigItem[]> {
  const pluginUnicorn = await interopDefault(import('eslint-plugin-unicorn'))

  return [
    {
      name: 'skiyee/unicorn/rules',
      plugins: {
        unicorn: pluginUnicorn,
      },
      rules: {
        ...(options.allRecommended
          ? pluginUnicorn.configs.recommended.rules
          : {
              'unicorn/consistent-empty-array-spread': 'error',
              'unicorn/error-message': 'error',
              'unicorn/escape-case': 'error',
              'unicorn/new-for-builtins': 'error',
              'unicorn/no-instanceof-builtins': ['error', {
                exclude: ['BigInt', 'Boolean', 'Function', 'Number', 'String', 'Symbol'],
              }],
              'unicorn/no-new-array': 'error',
              'unicorn/no-new-buffer': 'error',
              'unicorn/number-literal-case': 'error',
              'unicorn/prefer-dom-node-text-content': 'error',
              'unicorn/prefer-includes': 'error',
              'unicorn/prefer-node-protocol': 'error',
              'unicorn/prefer-number-properties': 'error',
              'unicorn/prefer-string-starts-ends-with': 'error',
              'unicorn/prefer-type-error': 'error',
              'unicorn/throw-new-error': 'error',
            }),
      },
    },
  ]
}
