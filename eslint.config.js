import reactRefresh from 'eslint-plugin-react-refresh';
import wildpastry from '@wildpastry/eslint-config';

export default [
  { ignores: ['dist', '**/models', 'src/vite-env.d.ts'] },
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
  }
];
