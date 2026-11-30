import rules from '@shelf/eslint-config/typescript.js';

export default [
  ...rules,
  {
    ignores: [
      '**/.circleci',
      '**/node_modules/',
      '**/coverage/',
      '**/lib/',
      'renovate.json',
      'tsconfig.json',
    ],
  },
];
