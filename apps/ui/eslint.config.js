import js from "@eslint/js";
import stylex from "@stylexjs/eslint-plugin";
import boundaries from "eslint-plugin-boundaries";
import importX from "eslint-plugin-import-x";
import perfectionist from "eslint-plugin-perfectionist";
import globals from "globals";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

const moduleDirs = "{types,constants,lib,store,hooks,icons,components,layouts}";

const srcFiles = [
  `src/${moduleDirs}/**/*.{ts,tsx}`,
  "src/*.{ts,tsx}",
];

// Temporary refinement scope; keep in sync with the oxfmt allowlist.
const refinedFiles = [
  "src/main.tsx",
  "src/App.tsx",
  "src/layouts/**",
  "src/components/index.ts",
  "src/components/header/**",
  "src/components/workbench/**",
  "src/icons/**",
  "src/hooks/**",
  "src/store/**",
  "src/lib/index.ts",
  "src/lib/events/**",
  "src/lib/platform/**",
  "src/constants/index.ts",
  "src/constants/modules.ts",
  "src/types/**",
];

const barrelFiles = [`src/${moduleDirs}/**/index.ts`];

const noCommentPlacement = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      moveComment: "Move this comment above the import block.",
      keepCommentFlush: "Keep this comment flush with the first import.",
      keepExportCommentFlush: "Keep this comment flush with the first export.",
    },
  },
  create(context) {
    const checkFirstStatementFlush = (node, messageId) => {
      const last = context.sourceCode.getCommentsBefore(node).at(-1);
      if (last) {
        const gap = node.loc.start.line - last.loc.end.line;
        if (gap === 0) {
          context.report({ loc: last.loc, messageId: "moveComment" });
        } else if (gap > 1) {
          context.report({ loc: last.loc, messageId });
        }
      }
    };
    return {
      ImportDeclaration(node) {
        const body = node.parent.body;
        const index = body.indexOf(node);
        if (!body.slice(0, index).some((stmt) => stmt.type === "ImportDeclaration")) {
          checkFirstStatementFlush(node, "keepCommentFlush");
        }
        const prev = body[index - 1];
        if (prev?.type === "ImportDeclaration") {
          for (const comment of context.sourceCode.getCommentsBefore(node)) {
            context.report({ loc: comment.loc, messageId: "moveComment" });
          }
        }
        for (const comment of context.sourceCode.getCommentsInside(node)) {
          context.report({ loc: comment.loc, messageId: "moveComment" });
        }
        if (body[index + 1]?.type !== "ImportDeclaration") {
          for (const comment of context.sourceCode.getCommentsAfter(node)) {
            if (comment.loc.start.line === node.loc.end.line) {
              context.report({ loc: comment.loc, messageId: "moveComment" });
            }
          }
        }
      },
      // TBD: 待真实案例出现后，对称沿用内部/行尾禁注释到 re-export（node.source 为围栏）。
      ExportNamedDeclaration(node) {
        const body = node.parent.body;
        if (body[0] === node) {
          checkFirstStatementFlush(node, "keepExportCommentFlush");
        }
      },
    };
  },
};

const sharedSyntax = [
  {
    selector: "EmptyStatement",
    message: "Remove empty statements; keep imports in one sortable block.",
  },
  {
    selector: "ImportExpression",
    message: "Use static imports only; dynamic import() is not allowed.",
  },
  {
    selector:
      "ExportNamedDeclaration[source][attributes.length>0], ExportAllDeclaration[attributes.length>0]",
    message: "Write re-exports without attributes.",
  },
];

const importSyntax = [
  {
    selector: "ImportDeclaration > Literal.source[raw=/^'/]",
    message: "Use double quotes in imports.",
  },
  {
    selector: "ImportSpecifier > Literal.imported",
    message: "Use identifiers for imported names.",
  },
  {
    selector: "ImportDeclaration[attributes.length>0]",
    message: "Write imports without attributes; loaders need no metadata here.",
  },
  {
    selector:
      String.raw`ImportDeclaration > Literal.source[raw=/(?:^|[^\\])(?:\\\\)*\\[ux\r\n\u2028\u2029]/]` +
      String.raw`:not([value=/^(?:@|\.)\u002Ffeatures(?:\u002F|$)/])` +
      String.raw`:not([value=/\.css(?:[?#].*)?$/i])`,
    message:
      "Write import sources directly without Unicode/hexadecimal escapes or line continuations.",
  },
];

const reExportSyntax = [
  {
    selector: "ExportNamedDeclaration[source]",
    message: "Re-export through index.ts module entries only.",
  },
  {
    selector: "ExportAllDeclaration",
    message: "Re-export through index.ts module entries only.",
  },
];

const dependencyAllows = {
  types: [],
  constants: ["types"],
  lib: ["types"],
  store: ["types", "constants"],
  hooks: ["types", "constants", "lib", "store"],
  icons: ["types", "styles", "store"],
  components: ["types", "constants", "lib", "store", "hooks", "styles", "icons", "features"],
  layouts: ["lib", "hooks", "components", "styles"],
  app: ["features", "layouts", "styles"],
};

const moduleTypes = Object.keys(dependencyAllows);

const boundaryPolicies = [
  ...Object.entries(dependencyAllows).map(([from, allow]) => ({
    from: { element: { type: from } },
    allow: [{ to: { element: { type: [...allow, from] } } }],
  })),
  ...moduleTypes.map((from) => ({
    from: { element: { type: from } },
    to: {
      element: {
        type: moduleTypes.filter((type) => type !== "app" && type !== from),
      },
    },
    disallow: [
      { dependency: { source: ["!@/**", "@/**/index{,.*}"] } },
      { to: { element: { fileInternalPath: "!index.ts" } } },
    ],
    message: "Use @/ public entries without /index.",
  })),
  {
    from: { element: { type: moduleTypes } },
    dependency: { relationship: { from: "internal" } },
    disallow: {
      dependency: {
        source: [
          "!+([.]/|[.][.]/)**",
          "+([.]/|[.][.]/)?(**/)*.{js,jsx,ts,tsx}",
        ],
      },
    },
    message: "Use relative paths without script extensions within modules.",
  },
];

const tsResolver = {
  typescript: {
    alwaysTryTypes: true,
    project: "tsconfig.app.json",
  },
};

const importRules = {
  "import-x/no-rename-default": "error",
  "simple-import-sort/imports": [
    "error",
    {
      groups: [
        ["^\\u0000@?\\w", "^@?\\w"],
        [
          "^\\u0000(?:@/|\\./)",
          "^@/types(?:/|\\u0000|$)",
          "^@/constants(?:/|\\u0000|$)",
          "^@/lib(?:/|\\u0000|$)",
          "^@/store(?:/|\\u0000|$)",
          "^@/hooks(?:/|\\u0000|$)",
          "^@/styles(?:/|\\u0000|$)",
          "^@/icons(?:/|\\u0000|$)",
          "^@/features(?:/|\\u0000|$)",
          "^@/components(?:/|\\u0000|$)",
          "^@/layouts(?:/|\\u0000|$)",
          "^@/",
          "^\\./",
          "^\\.\\./",
        ],
      ],
    },
  ],
};

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.recommended,
    ],
    rules: {
      "@typescript-eslint/no-array-constructor": "off",
      "for-direction": "off",
      "no-async-promise-executor": "off",
      "no-case-declarations": "off",
      "no-compare-neg-zero": "off",
      "no-cond-assign": "off",
      "no-constant-binary-expression": "off",
      "no-constant-condition": "off",
      "no-control-regex": "off",
      "no-debugger": "off",
      "no-delete-var": "off",
      "no-dupe-else-if": "off",
      "no-duplicate-case": "off",
      "no-empty": "off",
      "no-empty-character-class": "off",
      "no-empty-pattern": "off",
      "no-empty-static-block": "off",
      "no-ex-assign": "off",
      "no-extra-boolean-cast": "off",
      "no-fallthrough": "off",
      "no-global-assign": "off",
      "no-irregular-whitespace": "off",
      "no-loss-of-precision": "off",
      "no-misleading-character-class": "off",
      "no-nonoctal-decimal-escape": "off",
      "no-octal": "off",
      "no-prototype-builtins": "off",
      "no-regex-spaces": "off",
      "no-self-assign": "off",
      "no-shadow-restricted-names": "off",
      "no-sparse-arrays": "off",
      "no-unassigned-vars": "off",
      "no-unexpected-multiline": "off",
      "no-unsafe-finally": "off",
      "no-unsafe-optional-chaining": "off",
      "no-unused-labels": "off",
      "no-unused-private-class-members": "off",
      "no-useless-assignment": "off",
      "no-useless-backreference": "off",
      "no-useless-catch": "off",
      "no-useless-escape": "off",
      "no-var": "off",
      "prefer-const": "off",
      "prefer-rest-params": "off",
      "prefer-spread": "off",
      "preserve-caught-error": "off",
      "react-hooks/rules-of-hooks": "off",
      "require-yield": "off",
      "use-isnan": "off",
      "valid-typeof": "off",
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  {
    files: refinedFiles,
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "error",
    },
  },
  // TBD: 混合阶段暂单独管理样式规则；全部迁移后统一规划与 srcFiles 的关系及规则归属。
  // TBD: 后续考虑通过成熟的 ESLint 规则进一步约束样式写法的唯一性。
  {
    files: ["src/styles/**/*.ts"],
    plugins: {
      "@stylexjs": stylex,
    },
    rules: {
      "@stylexjs/valid-styles": "error",
      "@stylexjs/valid-shorthands": "error",
      "@stylexjs/sort-keys": "error",
      "@stylexjs/no-nonstandard-styles": "error",
      "@stylexjs/no-legacy-contextual-styles": "error",
    },
  },
  {
    files: srcFiles,
    settings: {
      "import/resolver": tsResolver,
      "import-x/resolver": tsResolver,
      "import-x/extensions": [".js", ".jsx", ".ts", ".tsx"],
      "boundaries/elements": [
        { type: "types", pattern: "src/types/**" },
        { type: "constants", pattern: "src/constants/**" },
        { type: "lib", pattern: "src/lib/**" },
        { type: "store", pattern: "src/store/**" },
        { type: "hooks", pattern: "src/hooks/**" },
        { type: "styles", pattern: "src/styles/**" },
        { type: "icons", pattern: "src/icons/**" },
        { type: "features", pattern: "src/features/**" },
        { type: "components", pattern: "src/components/**" },
        { type: "layouts", pattern: "src/layouts/**" },
        { type: "app", pattern: "src" },
      ],
    },
    plugins: {
      boundaries,
      "import-x": importX,
      local: { rules: { "no-comment-placement": noCommentPlacement } },
      perfectionist,
    },
    rules: {
      "no-restricted-syntax": ["error", ...sharedSyntax],
      "perfectionist/sort-jsx-props": "error",
      "local/no-comment-placement": "error",
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          checkInternals: true,
          policies: boundaryPolicies,
        },
      ],
    },
  },
  {
    files: srcFiles,
    ignores: barrelFiles,
    plugins: {
      "import-x": importX,
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      ...importRules,
      "no-restricted-syntax": [
        "error",
        ...sharedSyntax,
        ...importSyntax,
        ...reExportSyntax,
      ],
    },
  },
  {
    files: barrelFiles,
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/exports": "error",
      "no-restricted-syntax": [
        "error",
        ...sharedSyntax,
        {
          selector: "ImportDeclaration",
          message: "Keep index.ts barrels pure; write re-exports only.",
        },
      ],
    },
  },
]);
