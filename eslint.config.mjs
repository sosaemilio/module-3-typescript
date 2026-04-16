// @ts-check
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // This section replaces the old "rules"
    rules: {
      "no-console": "off", // We want console for terminal output
      "@typescript-eslint/no-explicit-any": "off",
      "prefer-const": "warn"
    }
  },
  {
    // This section replaces .eslintignore
    ignores: ["dist/**", "node_modules/**", "jest.config.js"]
  }
);