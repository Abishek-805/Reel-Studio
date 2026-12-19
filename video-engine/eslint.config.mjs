import { config } from "@remotion/eslint-config-flat";

export default [
  ...config,
  // Licensed private copies are immutable. TypeScript still checks their imports.
  { ignores: ["src/projects/*/external-vendor/**"] },
  {
    files: ["src/projects/**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { console: "readonly", process: "readonly", __dirname: "readonly" },
    },
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    files: ["src/**/*.{ts,tsx,mts,cts}"],
    // tsc cannot exempt imported vendor sources from its unused-local policy.
    rules: { "@typescript-eslint/no-unused-vars": "error" },
  },
];
