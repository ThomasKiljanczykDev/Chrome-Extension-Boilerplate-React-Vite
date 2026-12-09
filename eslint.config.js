// @ts-check
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

import eslintReact from '@eslint-react/eslint-plugin';
import eslint from '@eslint/js';

export default defineConfig(
    eslint.configs.recommended,
    tseslint.configs.recommended,
    {
        files: ['**/*.ts', '**/*.tsx'],
        extends: [eslintReact.configs['recommended-typescript']]
    },
    eslintPluginReactHooks.configs.flat.recommended,
    eslintConfigPrettier,
    {
        files: ['**/*.ts', '**/*.tsx'],
        rules: {
            // Covered by eslint-plugin-react-hooks
            '@eslint-react/error-boundaries': 'off',
            '@eslint-react/exhaustive-deps': 'off',
            '@eslint-react/purity': 'off',
            '@eslint-react/rules-of-hooks': 'off',
            '@eslint-react/set-state-in-effect': 'off',
            '@eslint-react/set-state-in-render': 'off',
            '@eslint-react/static-components': 'off',
            '@eslint-react/unsupported-syntax': 'off',
            '@eslint-react/use-memo': 'off',

            // eslint-plugin-react recommended rules not in @eslint-react recommended
            '@eslint-react/dom-no-unknown-property': 'error',
            '@eslint-react/dom-no-unsafe-target-blank': 'error',
            '@eslint-react/no-duplicate-key': 'error',
            '@eslint-react/no-missing-component-display-name': 'error',
            '@eslint-react/no-missing-context-display-name': 'error'
        }
    },
    {
        ignores: ['dist', 'node_modules']
    }
);
