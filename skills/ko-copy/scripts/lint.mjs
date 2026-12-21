#!/usr/bin/env node
// ko-copy lint — 저장소별 patterns.json으로 한글 문구를 기계 검사한다. 의존성 없음.
//   --self-test                      패턴마다 pass/fail 예문을 검사한다
//   --root <repo> --files a b ...    파일의 한글 문자열을 검사한다(경로는 root 기준)
//   --root <repo> --diff <base>      base...HEAD에서 더해진 줄만 검사한다
//   --text "<문장>" --scope <이름,…>  초안 문장 하나를 검사한다(기본: 그 프로젝트 patterns.json의 모든 범위)
//   패턴의 except_paths(glob)에 걸린 파일은 그 패턴만 건너뛴다(rules.md 예외 절).
//   --patterns <patterns.json>       기본: ~/.claude/ko-copy/<slug>/patterns.json (slug는 root의 origin에서)
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);

function valueOf(flag) {
  const index = argv.indexOf(flag);
  if (index === -1) return null;

  return argv[index + 1] ?? null;
}

function listAfter(flag) {
  const index = argv.indexOf(flag);
  if (index === -1) return [];

  const items = [];
  for (const item of argv.slice(index + 1)) {
    if (item.startsWith("--")) break;
    items.push(item);
  }

  return items;
}

function slugOf(root) {
  const url = execFileSync("git", ["-C", root, "remote", "get-url", "origin"], { encoding: "utf8" }).trim();

  return url.replace(/\.git$/, "").replace(/^.*[:/]([^/:]+)\/([^/]+)$/, "$1-$2");
}

function globToRegex(glob) {
  const escaped = glob
    .split("**")
    .map((part) => part.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*"))
    .join(".*");

  return new RegExp(`^${escaped}$`);
}

function matchesAny(path, globs) {
  return globs.some((glob) => globToRegex(glob).test(path));
}

const root = valueOf("--root") ? resolve(valueOf("--root")) : null;
const patternsPath =
  valueOf("--patterns") ?? (root ? join(homedir(), ".claude", "ko-copy", slugOf(root), "patterns.json") : null);
if (!patternsPath || !existsSync(patternsPath)) {
  console.error(`patterns.json을 찾지 못했습니다: ${patternsPath ?? "(--root 또는 --patterns 필요)"}`);
  process.exit(2);
}

const config = JSON.parse(readFileSync(patternsPath, "utf8"));
const patterns = config.patterns.map((pattern) => ({ ...pattern, re: new RegExp(pattern.regex, "u") }));

if (argv.includes("--self-test")) {
  let failures = 0;
  for (const pattern of patterns) {
    for (const sample of pattern.pass ?? []) {
      if (pattern.re.test(sample)) {
        failures += 1;
        console.log(`FAIL ${pattern.id}: 통과해야 할 예문이 걸림 — ${sample}`);
      }
    }
    for (const sample of pattern.fail ?? []) {
      if (!pattern.re.test(sample)) {
        failures += 1;
        console.log(`FAIL ${pattern.id}: 걸려야 할 예문이 통과 — ${sample}`);
      }
    }
  }
  console.log(failures === 0 ? `self-test ok (${patterns.length} patterns)` : `self-test ${failures} failures`);
  process.exit(failures === 0 ? 0 : 1);
}

const HANGUL = /[가-힣]/u;
const LITERAL = /(["'`])((?:\\.|(?!\1).)*?)\1/gu;

function literalsOf(line) {
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) return [];

  const found = [];
  for (const match of line.matchAll(LITERAL)) {
    if (HANGUL.test(match[2])) found.push(match[2]);
  }
  // JSX 텍스트(따옴표 밖 한글)도 본다 — 태그 사이 글자.
  for (const match of line.matchAll(/>([^<>{}]*[가-힣][^<>{}]*)</gu)) found.push(match[1].trim());
  // 여러 줄로 나뉜 JSX 텍스트 — 따옴표 · 태그 · 코드 기호 없이 한글 글자만 있는 줄.
  if (found.length === 0 && /^[^<>{}"'`=;()[\]]*[가-힣][^<>{}"'`=;()[\]]*$/u.test(trimmed)) found.push(trimmed);

  return found;
}

function scopesFor(path) {
  return Object.entries(config.scopes)
    .filter(([, globs]) => matchesAny(path, globs))
    .map(([name]) => name);
}

const findings = [];

function check(text, scopes, where) {
  for (const pattern of patterns) {
    if (!scopes.includes(pattern.scope)) continue;
    if (where !== "draft" && matchesAny(where.replace(/:\d+$/, ""), pattern.except_paths ?? [])) continue;
    const match = text.match(pattern.re);
    if (match) findings.push({ where, id: pattern.id, severity: pattern.severity, hit: match[0], text, replace: pattern.replace });
  }
}

function checkLines(path, numberedLines) {
  if (matchesAny(path, config.skip_paths ?? [])) return;
  const scopes = scopesFor(path);
  if (scopes.length === 0) return;

  // 마크다운은 줄 전체가 글이다. 따옴표 · 괄호가 있는 줄을 건너뛰지 않도록 줄 전체를 검사한다.
  const isMarkdown = path.endsWith(".md");
  for (const [lineNumber, line] of numberedLines) {
    const texts = isMarkdown ? (HANGUL.test(line) ? [line.trim()] : []) : literalsOf(line);
    for (const literal of texts) check(literal, scopes, `${path}:${lineNumber}`);
  }
}

const draft = valueOf("--text");
if (draft) {
  // 범위는 쉼표로 여럿 줄 수 있다. 빼면 그 프로젝트가 정의한 범위를 모두 본다.
  check(draft, (valueOf("--scope")?.split(",") ?? Object.keys(config.scopes)), "draft");
} else if (valueOf("--diff")) {
  const base = valueOf("--diff");
  const diff = execFileSync("git", ["-C", root, "diff", "-U0", `${base}...HEAD`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  let path = null;
  let lineNumber = 0;
  const byFile = new Map();
  for (const line of diff.split("\n")) {
    if (line.startsWith("+++ ")) {
      path = line.startsWith("+++ b/") ? line.slice(6) : null;
      continue;
    }
    const hunk = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)/);
    if (hunk) {
      lineNumber = Number(hunk[1]);
      continue;
    }
    if (!path) continue;
    if (line.startsWith("+")) {
      if (!byFile.has(path)) byFile.set(path, []);
      byFile.get(path).push([lineNumber, line.slice(1)]);
      lineNumber += 1;
    }
  }
  for (const [file, lines] of byFile) checkLines(file, lines);
} else {
  for (const file of listAfter("--files")) {
    const lines = readFileSync(join(root, file), "utf8").split("\n").map((line, index) => [index + 1, line]);
    checkLines(file, lines);
  }
}

for (const finding of findings) {
  console.log(`${finding.severity === "error" ? "ERROR" : "WARN "} ${finding.where} [${finding.id}] "${finding.hit}" → ${finding.replace}\n      ${finding.text}`);
}
const errors = findings.filter((finding) => finding.severity === "error").length;
console.log(`ko-copy lint: error ${errors} · warn ${findings.length - errors}`);
process.exit(errors > 0 ? 1 : 0);
