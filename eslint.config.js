import reactRefresh from 'eslint-plugin-react-refresh';
import wildpastry from '@wildpastry/eslint-config';

export default [
  { ignores: ['dist', '**/models', 'src/vite-env.d.ts'] },
  ...wildpastry,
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
