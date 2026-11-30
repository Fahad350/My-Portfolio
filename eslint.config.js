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
      // `motion` is only ever referenced as a JSX member expression
      // (<motion.div />). Detecting that needs eslint-plugin-react's
      // jsx-uses-vars rule, which isn't installed here, so exempt it
      // explicitly rather than disabling unused-var checking outright.
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^(motion|AnimatePresence|[A-Z_])',
          // Components destructured from props/map callbacks ({ icon: Icon })
          // are used as <Icon />, which is JSX-only usage too.
          argsIgnorePattern: '^[A-Z_]',
        },
      ],
    },
  },
])
