import reactRefresh from 'eslint-plugin-react-refresh';
import wildpastry from '@wildpastry/eslint-config';

export default [
  { ignores: ['dist', '**/models'] },
  ...wildpastry,
  // The shared config has type-aware rules, so every file needs a TS program
  {
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ['*.js'] },
        tsconfigRootDir: import.meta.dirname
      }
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ]
    }
  },
  // A triple-slash reference is not a comment, and --fix would break it
  { files: ['src/vite-env.d.ts'], rules: { 'spaced-comment': 'off' } }
];
