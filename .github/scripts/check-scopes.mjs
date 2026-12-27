import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { rules } = require("../../commitlint.config.cjs");
const TYPES = rules["type-enum"][2];
const SCOPES = rules["scope-enum"][2];
const WORKFLOW_PATH = new URL("../workflows/pr-title.yml", import.meta.url);

function readList(workflow, key) {
  const lines = workflow.split("\n");
  const start = lines.findIndex((line) => line.trim() === `${key}: |`);
  const items = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.startsWith("            ")) break;
    items.push(line.trim());
  }
  return items;
}

function difference(expected, actual) {
  return expected.filter((item) => !actual.includes(item));
}

const workflow = readFileSync(WORKFLOW_PATH, "utf8");
const problems = [
  ...difference(TYPES, readList(workflow, "types")).map((item) => `type "${item}" is missing from pr-title.yml`),
  ...difference(readList(workflow, "types"), TYPES).map(
    (item) => `type "${item}" is missing from commitlint.config.cjs`,
  ),
  ...difference(SCOPES, readList(workflow, "scopes")).map((item) => `scope "${item}" is missing from pr-title.yml`),
  ...difference(readList(workflow, "scopes"), SCOPES).map(
    (item) => `scope "${item}" is missing from commitlint.config.cjs`,
  ),
];

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Commit scopes and PR title scopes match (${SCOPES.length} scopes, ${TYPES.length} types).`);
