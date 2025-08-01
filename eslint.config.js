import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // Allow unused vars with underscore or capital letter, warn instead of error
      'no-unused-vars': [
        'warn',
        {
          varsIgnorePattern: '^[A-Z_]',      // Ignore React, _var
          argsIgnorePattern: '^_',           // Ignore unused function arguments
          destructuredArrayIgnorePattern: '^_', // Ignore unused destructured items
        },
      ],

      // Optional: Turn off prop-types check if using TypeScript or not needed
      'react/prop-types': 'off',
    },
  },
])
