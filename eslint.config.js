import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import typescript from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import pluginVitest from '@vitest/eslint-plugin';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import importPlugin from 'eslint-plugin-import-x';
import perfectionist from 'eslint-plugin-perfectionist';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// https://developer.skao.int/projects/ska-ems-portal-webapp/en/latest/eslintSetup.html

/** @type {import('eslint').Linter.Config[]} */
const config = tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,

  {
    plugins: { perfectionist },
    rules: {
      'perfectionist/sort-array-includes': ['error', { partitionByNewLine: true, type: 'natural' }],
      'perfectionist/sort-exports': ['error', { partitionByNewLine: true, type: 'natural' }],
      'perfectionist/sort-interfaces': ['error', { partitionByNewLine: true, type: 'natural' }],
      'perfectionist/sort-object-types': ['error', { partitionByNewLine: true, type: 'natural' }],
      'perfectionist/sort-union-types': ['error', { type: 'natural' }],

      'perfectionist/sort-named-exports': ['error', { type: 'natural' }],
      'perfectionist/sort-named-imports': ['error', { type: 'natural' }],

      'perfectionist/sort-imports': [
        'error',
        {
          groups: [
            'type-import',
            ['value-builtin', 'value-external'],
            'type-internal',
            ['value-internal'],
            ['type-parent', 'type-sibling', 'type-index'],
            ['value-parent', 'value-sibling', 'value-index'],
            'ts-equals-import',
            'unknown',
          ],
          type: 'natural',
        },
      ],
    },
  },

  {
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', next: 'return', prev: '*' },
        { blankLine: 'always', next: '*', prev: ['const', 'let', 'var'] },
        { blankLine: 'any', next: ['const', 'let', 'var'], prev: ['const', 'let', 'var'] },
      ],
    },
  },

  {
    files: ['**/*.{ts,mts,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      parser: tsParser,
      parserOptions: {
        extraFileExtensions: ['.vue'],
        parser: '@typescript-eslint/parser',
        project: ['./tsconfig.app.json', './tsconfig.node.json', './tsconfig.vitest.json'],
      },
      sourceType: 'module',
    },

    name: 'app/files-to-lint',

    plugins: {
      '@typescript-eslint': typescript,
      'import-x': importPlugin,
    },

    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { fixStyle: 'separate-type-imports', prefer: 'type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^_',
        },
      ],
      'import-x/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import-x/no-duplicates': 'error',

      'func-style': ['error', 'declaration'],
      'no-console': ['error', { allow: ['error'] }],
      'no-unused-vars': 'off',
    },
  },

  {
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**', '**/node_modules/**'],
    name: 'app/files-to-ignore',
  },

  ...pluginVue.configs['flat/recommended'],
  skipFormatting,

  {
    languageOptions: { globals: { ...globals.browser } },
  },

  {
    rules: {
      'vue/attributes-order': ['error', { alphabetical: true }],
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'vue/component-name-in-template-casing': [
        'error',
        'PascalCase',
        { ignores: ['i18n'], registeredComponentsOnly: false },
      ],
      'vue/html-self-closing': ['error', { html: { void: 'any' } }],
      'vue/no-empty-component-block': 'error',
      'vue/no-static-inline-styles': ['error', { allowBinding: false }],
      'vue/prop-name-casing': ['error', 'camelCase', { ignoreProps: ['onUpdate:modelValue'] }],
      'vue/v-bind-style': ['error', 'shorthand', { sameNameShorthand: 'always' }],
      'vue/valid-v-slot': ['error', { allowModifiers: true }],
    },
  },

  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*'],
  }
);

export default config;
