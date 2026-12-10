// ESLint flat config for the website (apps/web): the React site in src/ and its small Node server in server/.
import js from '@eslint/js';
import globals from 'globals';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'dist-ssr', 'dist-server', 'node_modules', 'playwright-report', 'test-results'] },
  {
    files: ['scripts/**/*.mjs', 'e2e/**/*.mjs'],
    extends: [js.configs.recommended],
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    rules: {
      // AGENTS.md: "no `any` without a comment" — allowed, but only with a justification comment.
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    // Config files and scripts run in Node, not the browser.
    files: ['*.config.{js,ts}', 'scripts/**/*.mjs', 'e2e/**/*.mjs', 'server/**/*.ts'],
    languageOptions: { globals: globals.node },
  },
);
