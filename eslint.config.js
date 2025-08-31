// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import testingLibrary from "eslint-plugin-testing-library";
import vitest from "eslint-plugin-vitest";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
    // Ignore non-JS/TS and build artifacts
    {
        ignores: [
            "node_modules/**",
            "dist/**",
            "coverage/**",
            ".vitest/**",
            ".vscode/**",
            ".idea/**",
            "vite.svg",
            "**/*.css",
            "**/*.scss",
            "**/*.sass",
        ],
    },

    js.configs.recommended,
    ...tseslint.configs.recommended,

    {
        files: ["src/**/*.**"],
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
        plugins: {
            "react-hooks": reactHooks,
        },
        rules: {
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
        },
    },

    {
        files: ["tests/**/*.{js,jsx,ts,tsx}"],
        plugins: {
            "testing-library": testingLibrary,
            vitest,
        },
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                ...vitest.environments.env.globals,
            },
        },
        rules: {
            "testing-library/prefer-screen-queries": "error",
        },
    },

    {
        files: ["vitest.setup.{js,ts}"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...vitest.environments.env.globals,
            },
        },
    },

    {
        files: [
            "vite.config.*",
            "vitest.config.*",
            "*.config.{js,cjs,mjs,ts}",
            "**/*.config.{js,cjs,mjs,ts}",
        ],
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
    },
];
