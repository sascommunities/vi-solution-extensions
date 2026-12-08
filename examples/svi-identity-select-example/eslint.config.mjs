import js from '@eslint/js';
import angularPlugin from '@angular-eslint/eslint-plugin';
import templatePlugin from '@angular-eslint/eslint-plugin-template';
import templateParser from '@angular-eslint/template-parser';
import { defineConfig } from 'eslint/config';
import wc from 'eslint-plugin-wc';
import tsPlugin from '@typescript-eslint/eslint-plugin';

export default defineConfig(
    {
        files: ['projects/components/**/*.ts'],
        extends: [
            js.configs.recommended,
            tsPlugin.configs['flat/recommended'],
            wc.configs['flat/recommended'],
        ],
        plugins: { '@angular-eslint': angularPlugin },
        processor: templatePlugin.processors['extract-inline-html'],
        rules: {
            '@angular-eslint/contextual-lifecycle': 'error',
            '@angular-eslint/no-empty-lifecycle-method': 'error',
            '@angular-eslint/no-input-rename': 'error',
            '@angular-eslint/no-inputs-metadata-property': 'error',
            '@angular-eslint/no-output-native': 'error',
            '@angular-eslint/no-output-on-prefix': 'error',
            '@angular-eslint/no-output-rename': 'error',
            '@angular-eslint/no-outputs-metadata-property': 'error',
            '@angular-eslint/prefer-inject': 'error',
            '@angular-eslint/prefer-on-push-component-change-detection': 'error',
            '@angular-eslint/prefer-standalone': 'error',
            '@angular-eslint/use-pipe-transform-interface': 'error',
            '@angular-eslint/use-lifecycle-interface': 'warn',
            semi: 'error',
            'prefer-const': 'error',
            '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'lib', style: 'camelCase' }],
            '@angular-eslint/component-selector': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
        },
    },
    {
        files: ['projects/components/**/*.html'],
        languageOptions: { parser: templateParser },
        plugins: { '@angular-eslint/template': templatePlugin },
        rules: {
            '@angular-eslint/template/banana-in-box': 'error',
            '@angular-eslint/template/eqeqeq': 'error',
            '@angular-eslint/template/no-negated-async': 'error',
            '@angular-eslint/template/prefer-control-flow': 'error',
            '@angular-eslint/template/alt-text': 'error',
            '@angular-eslint/template/click-events-have-key-events': 'error',
            '@angular-eslint/template/elements-content': 'error',
            '@angular-eslint/template/interactive-supports-focus': 'error',
            '@angular-eslint/template/label-has-associated-control': 'error',
            '@angular-eslint/template/mouse-events-have-key-events': 'error',
            '@angular-eslint/template/no-autofocus': 'error',
            '@angular-eslint/template/no-distracting-elements': 'error',
            '@angular-eslint/template/role-has-required-aria': 'error',
            '@angular-eslint/template/table-scope': 'error',
            '@angular-eslint/template/valid-aria': 'error',
        },
    },
);
