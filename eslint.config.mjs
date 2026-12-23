import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  { plugins: { js }, extends: ["js/recommended"] },
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: null,
          doMock: null,
          fn: null,
          spyOn: null,
          stubGlobal: null,
          importMock: null,
        },
      ],
    },
  },
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
