import pluginVue from 'eslint-plugin-vue';
import vueTsConfigs from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import eslintrcImport from './.eslintrc-auto-import.json' assert { type: 'json' };

export default [
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,cjs,ts,vue,jsx,tsx}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  {
    files: ['**/*.{ts,vue}'], // adjust files to match your needs
    languageOptions: {
      ...eslintrcImport.languageOptions, // specifically target languageOptions
    },
  },

  ...pluginVue.configs['flat/essential'],
  ...vueTsConfigs.recommended,
  skipFormatting,
];
