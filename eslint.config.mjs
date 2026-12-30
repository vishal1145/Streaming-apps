import { join } from "node:path";
import nextPlugin from "@next/eslint-plugin-next";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import boundaries from "eslint-plugin-boundaries";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import sonarjs from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

const REPO_ROOT = import.meta.dirname;
const BACKEND_SOURCE = ["backend/src/**/*.ts"];
const FRONTEND_SOURCE = ["frontend/src/**/*.{ts,tsx}"];
const ADMIN_SOURCE = ["admin/src/**/*.{ts,tsx}"];
const REACT_SOURCE = [...FRONTEND_SOURCE, ...ADMIN_SOURCE];
const ALL_SOURCE = [...BACKEND_SOURCE, ...FRONTEND_SOURCE, ...ADMIN_SOURCE];
const ADMIN_PAGES = ["admin/src/modules/**/pages/**/*.tsx"];
const TEST_FILES = ["**/__tests__/**", "**/*.test.*", "frontend/src/test/**", "admin/test/**"];
const TYPE_FILES = ["**/types/**", "**/interfaces/**", "**/*.d.ts"];

const TYPES_LIVE_IN_TYPES = [
  {
    selector: "TSTypeAliasDeclaration",
    message:
      "Declare a data shape in the area's types/ folder and a contract in its interfaces/ folder, not in a code file.",
  },
  {
    selector: "TSInterfaceDeclaration",
    message:
      "Declare a data shape in the area's types/ folder and a contract in its interfaces/ folder, not in a code file.",
  },
];

const PRIVATE_NAMES_START_WITH_UNDERSCORE = [
  {
    selector: "Program > VariableDeclaration > VariableDeclarator > Identifier.id[name=/^[^_]/]",
    message: "A value that is not exported from its file starts with _.",
  },
  {
    selector: "Program > FunctionDeclaration[id.name=/^[^_]/]",
    message: "A function that is not exported from its file starts with _.",
  },
  {
    selector: "Program > ClassDeclaration[id.name=/^[^_]/]",
    message: "A class that is not exported from its file starts with _.",
  },
];

const CALLS_GO_THROUGH_THE_TYPED_API = [
  {
    selector: "ImportDeclaration[source.value=/core\\/http/] > ImportSpecifier[imported.name='httpClient']",
    message: "Call the backend with `api` from @/core/http, so the address and the reply are typed.",
  },
];

const PAGES_SHOW_QUERY_STATE_THROUGH_ONE_COMPONENT = [
  {
    selector:
      "MemberExpression[object.name=/Query$/][property.name=/^(isPending|isLoading|isFetching|isError|error)$/]",
    message: "A page does not hand-write loading and error states. Pass the query to QueryStateView.",
  },
];

const ADMIN_LIBRARIES_WE_DECIDED_AGAINST = [
  { name: "@reduxjs/toolkit", message: "Server data lives in TanStack Query, the session in Zustand." },
  { name: "react-redux", message: "Server data lives in TanStack Query, the session in Zustand." },
  { name: "lucide-react", message: "Icons are our own SVGs in shared/components/icons." },
  { name: "react-icons", message: "Icons are our own SVGs in shared/components/icons." },
  { name: "@phosphor-icons/react", message: "Icons are our own SVGs in shared/components/icons." },
];

const LIBRARIES_WE_DECIDED_AGAINST = [
  { name: "@reduxjs/toolkit", message: "Server data lives in TanStack Query, UI state in Zustand." },
  { name: "react-redux", message: "Server data lives in TanStack Query, UI state in Zustand." },
  { name: "framer-motion", message: "Keep the app light: use CSS transitions." },
  { name: "motion", message: "Keep the app light: use CSS transitions." },
  { name: "lucide-react", message: "Icons are our own SVGs in shared/components/icons." },
  { name: "react-icons", message: "Icons are our own SVGs in shared/components/icons." },
  { name: "@phosphor-icons/react", message: "Icons are our own SVGs in shared/components/icons." },
];

function scopeToTypeScript(block) {
  return { ...block, files: ["backend/**/*.ts", "frontend/**/*.{ts,tsx}", "admin/**/*.{ts,tsx}"] };
}

const REACT = {
  name: "kissa/react",
  files: ["frontend/**/*.{ts,tsx}", "admin/**/*.{ts,tsx}"],
  plugins: {
    react,
    "react-hooks": reactHooks,
    import: importPlugin,
    "jsx-a11y": jsxA11y,
  },
  languageOptions: {
    parserOptions: { ecmaFeatures: { jsx: true } },
    globals: { ...globals.browser, ...globals.node },
  },
  settings: { react: { version: "19" } },
  rules: {
    ...react.configs.recommended.rules,
    ...reactHooks.configs.recommended.rules,
    "import/no-anonymous-default-export": "warn",
    "react/no-unknown-property": "off",
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "react/jsx-no-target-blank": "off",
    "jsx-a11y/alt-text": ["warn", { elements: ["img"], img: ["Image"] }],
    "jsx-a11y/aria-props": "warn",
    "jsx-a11y/aria-proptypes": "warn",
    "jsx-a11y/aria-unsupported-elements": "warn",
    "jsx-a11y/role-has-required-aria-props": "warn",
    "jsx-a11y/role-supports-aria-props": "warn",
  },
};

const NEXT = {
  name: "kissa/next",
  files: ["frontend/**/*.{ts,tsx}"],
  plugins: { "@next/next": nextPlugin },
  settings: { next: { rootDir: join(REPO_ROOT, "frontend") } },
  rules: {
    ...nextPlugin.configs.recommended.rules,
    ...nextPlugin.configs["core-web-vitals"].rules,
  },
};

const VITE = {
  name: "kissa/vite",
  files: ADMIN_SOURCE,
  ignores: ["**/routes.tsx", "**/routeTree.tsx", ...TEST_FILES],
  plugins: { "react-refresh": reactRefresh },
  rules: { "react-refresh/only-export-components": "error" },
};

const eslintConfig = [
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/coverage/**",
      "frontend/public/**",
      "*/src/contract/**",
      "frontend/next-env.d.ts",
      "backend/src/core/database/generated/**",
      "Claude outputs/**",
    ],
  },

  ...tseslint.configs.recommended.map(scopeToTypeScript),
  { files: ["backend/**/*.ts"], languageOptions: { globals: globals.node } },
  REACT,
  NEXT,
  VITE,

  {
    files: ALL_SOURCE,
    ignores: TEST_FILES,
    plugins: { sonarjs },
    rules: {
      "sonarjs/cognitive-complexity": "warn",
      "sonarjs/cyclomatic-complexity": "warn",
      "sonarjs/expression-complexity": "warn",
      "sonarjs/no-duplicate-string": "warn",
      "sonarjs/no-duplicated-branches": "warn",
      "sonarjs/no-identical-conditions": "warn",
      "sonarjs/no-identical-expressions": "warn",
      "sonarjs/no-identical-functions": "warn",
      "sonarjs/no-nested-conditional": "warn",
      "sonarjs/no-inverted-boolean-check": "warn",
      "sonarjs/no-reference-error": "warn",
      "sonarjs/no-nested-template-literals": "warn",
      "sonarjs/no-nested-functions": "warn",
      "sonarjs/no-nested-assignment": "warn",
      "sonarjs/no-nested-incdec": "warn",
      "sonarjs/too-many-break-or-continue-in-loop": "warn",
      "sonarjs/reduce-initial-value": "warn",
      "sonarjs/no-undefined-assignment": "warn",
      "sonarjs/max-union-size": "warn",
      "sonarjs/void-use": "warn",
      "sonarjs/array-constructor": "warn",
      "sonarjs/super-linear-regex": "warn",
      "sonarjs/regex-complexity": "warn",
      "sonarjs/no-empty-collection": "warn",
      "sonarjs/no-gratuitous-expressions": "warn",
      "sonarjs/no-redundant-boolean": "warn",
      "sonarjs/no-redundant-jump": "warn",
      "sonarjs/no-unused-collection": "warn",
      "sonarjs/no-use-of-empty-return-value": "warn",
      "sonarjs/prefer-immediate-return": "warn",
      "sonarjs/no-collapsible-if": "warn",
      "sonarjs/no-same-line-conditional": "warn",
      "sonarjs/no-element-overwrite": "warn",
      "sonarjs/no-dead-store": "warn",
    },
  },

  {
    files: REACT_SOURCE,
    ignores: TEST_FILES,
    plugins: { sonarjs },
    rules: {
      "sonarjs/no-debounce-throttle-in-render": "warn",
      "sonarjs/no-hook-setter-in-body": "warn",
      "sonarjs/no-useless-react-setstate": "warn",
      "sonarjs/no-uniq-key": "warn",
      "react-hooks/refs": "error",
      "react-hooks/set-state-in-effect": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },

  {
    files: ALL_SOURCE,
    rules: {
      "no-inline-comments": "warn",
      "no-warning-comments": ["warn", { terms: ["todo", "fixme", "hack", "xxx"], location: "anywhere" }],
      "line-comment-position": ["warn", { position: "above" }],
    },
  },

  {
    files: ALL_SOURCE,
    plugins: { boundaries, import: importPlugin },
    settings: {
      "boundaries/root-path": REPO_ROOT,
      "boundaries/elements": [
        { type: "frontend-app", pattern: "frontend/src/app", mode: "folder" },
        { type: "frontend-core", pattern: "frontend/src/core", mode: "folder" },
        { type: "frontend-shared", pattern: "frontend/src/shared", mode: "folder" },
        { type: "frontend-contract", pattern: "frontend/src/contract", mode: "folder" },
        { type: "frontend-feature", pattern: "frontend/src/features/*", mode: "folder", capture: ["name"] },
        { type: "admin-app", pattern: "admin/src/app", mode: "folder" },
        { type: "admin-core", pattern: "admin/src/core", mode: "folder" },
        { type: "admin-contract", pattern: "admin/src/contract", mode: "folder" },
        { type: "admin-shared", pattern: "admin/src/shared", mode: "folder" },
        { type: "admin-layouts", pattern: "admin/src/layouts", mode: "folder" },
        { type: "admin-entity", pattern: "admin/src/entities/*", mode: "folder", capture: ["name"] },
        { type: "admin-module", pattern: "admin/src/modules/*", mode: "folder", capture: ["name"] },
        { type: "backend-app", pattern: "backend/src/app", mode: "folder" },
        { type: "backend-core", pattern: "backend/src/core", mode: "folder" },
        { type: "backend-shared", pattern: "backend/src/shared", mode: "folder" },
        { type: "backend-feature", pattern: "backend/src/features/*", mode: "folder", capture: ["name"] },
      ],
      "import/resolver": {
        typescript: {
          project: [
            join(REPO_ROOT, "backend/tsconfig.json"),
            join(REPO_ROOT, "frontend/tsconfig.json"),
            join(REPO_ROOT, "admin/tsconfig.json"),
          ],
        },
      },
    },
    rules: {
      "max-lines": ["error", { max: 300, skipBlankLines: true, skipComments: true }],
      "id-length": ["error", { min: 2, exceptions: ["_"], properties: "never" }],
      "id-denylist": [
        "error",
        "res",
        "req",
        "ctx",
        "msg",
        "err",
        "tmp",
        "val",
        "arr",
        "obj",
        "cb",
        "fn",
        "idx",
        "acc",
        "sub",
        "st",
        "el",
        "ev",
        "cur",
        "prev",
        "num",
        "str",
        "cfg",
        "opts",
        "resp",
        "dst",
        "dir",
        "fmt",
        "attr",
        "elem",
      ],
      "import/no-cycle": ["error", { maxDepth: 1 }],

      "boundaries/element-types": [
        "error",
        {
          default: "disallow",
          message: "${file.type} may not import ${dependency.type} (see CONVENTIONS.md, section 13)",
          rules: [
            {
              from: "frontend-app",
              allow: ["frontend-app", "frontend-core", "frontend-shared", "frontend-contract", "frontend-feature"],
            },
            {
              from: "frontend-feature",
              allow: ["frontend-core", "frontend-shared", "frontend-contract", "frontend-feature"],
            },
            { from: "frontend-core", allow: ["frontend-core", "frontend-shared", "frontend-contract"] },
            { from: "frontend-shared", allow: ["frontend-shared", "frontend-core", "frontend-contract"] },
            { from: "frontend-contract", allow: ["frontend-contract"] },
            {
              from: "admin-app",
              allow: ["admin-app", "admin-layouts", "admin-module", "admin-entity", "admin-core", "admin-shared"],
            },
            { from: "admin-layouts", allow: ["admin-layouts", "admin-core", "admin-shared"] },
            {
              from: "admin-module",
              allow: ["admin-entity", "admin-core", "admin-shared", ["admin-module", { name: "${from.name}" }]],
            },
            { from: "admin-entity", allow: ["admin-entity", "admin-core", "admin-shared"] },
            { from: "admin-core", allow: ["admin-core", "admin-shared", "admin-contract"] },
            { from: "admin-shared", allow: ["admin-shared", "admin-core"] },
            { from: "backend-app", allow: ["backend-app", "backend-feature", "backend-core", "backend-shared"] },
            { from: "backend-feature", allow: ["backend-feature", "backend-core", "backend-shared"] },
            { from: "backend-core", allow: ["backend-core", "backend-shared"] },
            { from: "backend-shared", allow: ["backend-shared"] },
          ],
        },
      ],

      "boundaries/entry-point": [
        "error",
        {
          default: "disallow",
          message: "Import a feature only through its public index.ts, never a deep path.",
          rules: [
            {
              target: [
                "frontend-app",
                "frontend-core",
                "frontend-shared",
                "frontend-contract",
                "admin-app",
                "admin-core",
                "admin-contract",
                "admin-shared",
                "admin-layouts",
                "backend-app",
                "backend-core",
                "backend-shared",
              ],
              allow: "**",
            },
            { target: ["frontend-feature", "backend-feature", "admin-module", "admin-entity"], allow: "index.ts" },
          ],
        },
      ],
    },
  },

  {
    files: ALL_SOURCE,
    ignores: [...TEST_FILES, ...TYPE_FILES],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...TYPES_LIVE_IN_TYPES,
        ...PRIVATE_NAMES_START_WITH_UNDERSCORE,
        ...CALLS_GO_THROUGH_THE_TYPED_API,
      ],
    },
  },

  {
    files: ADMIN_PAGES,
    rules: {
      "no-restricted-syntax": [
        "error",
        ...TYPES_LIVE_IN_TYPES,
        ...PRIVATE_NAMES_START_WITH_UNDERSCORE,
        ...CALLS_GO_THROUGH_THE_TYPED_API,
        ...PAGES_SHOW_QUERY_STATE_THROUGH_ONE_COMPONENT,
      ],
    },
  },

  {
    files: ADMIN_SOURCE,
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: {
      "better-tailwindcss": { entryPoint: join(REPO_ROOT, "admin/src/index.css") },
    },
    rules: {
      "better-tailwindcss/enforce-canonical-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-deprecated-classes": "error",
      "better-tailwindcss/no-unnecessary-whitespace": "error",
      "no-restricted-imports": [
        "error",
        {
          paths: ADMIN_LIBRARIES_WE_DECIDED_AGAINST,
          patterns: [{ group: ["@radix-ui/*", "@shadcn/*"], message: "Components are our own, built with Tailwind." }],
        },
      ],
    },
  },

  {
    files: FRONTEND_SOURCE,
    plugins: { "better-tailwindcss": betterTailwindcss },
    settings: {
      "better-tailwindcss": { entryPoint: join(REPO_ROOT, "frontend/src/app/globals.css") },
    },
    rules: {
      "better-tailwindcss/enforce-canonical-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-deprecated-classes": "error",
      "better-tailwindcss/no-unnecessary-whitespace": "error",
      "no-restricted-imports": [
        "error",
        {
          paths: LIBRARIES_WE_DECIDED_AGAINST,
          patterns: [{ group: ["@radix-ui/*", "@shadcn/*"], message: "Components are our own, built with Tailwind." }],
        },
      ],
    },
  },

  {
    files: BACKEND_SOURCE,
    ignores: [
      "backend/src/features/*/*Repository.ts",
      "backend/src/core/database/**",
      "backend/src/app/**",
      ...TEST_FILES,
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "@prisma/client", message: "Only a feature's Repository file talks to the database." },
            { name: "@/core/database", message: "Only a feature's Repository file talks to the database." },
          ],
          patterns: [
            {
              group: ["**/core/database/generated/**"],
              message: "Only a feature's Repository file talks to the database.",
            },
          ],
        },
      ],
    },
  },

  {
    files: TEST_FILES,
    rules: { "max-lines": "off", "boundaries/element-types": "off", "boundaries/entry-point": "off" },
  },
];

export default eslintConfig;
