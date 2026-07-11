#!/usr/bin/env node
/**
 * 프로젝트 고유 불변식 체커 (zero-dependency).
 * 과거에 실제로 겪은 버그가 재발하지 못하게 grep 수준에서 강제한다.
 * 위반 발견 시 exit 1 → CI 실패.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const SRC = new URL("../src", import.meta.url).pathname;
const errors = [];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (/\.(ts|tsx)$/.test(name)) yield path;
  }
}

const checks = [
  {
    // force-dynamic과 revalidate 동시 선언 → revalidate가 무시되는 죽은 설정 (2026-07 실제 버그)
    name: "force-dynamic + revalidate 동시 선언 금지",
    test: (file, text) =>
      text.includes('dynamic = "force-dynamic"') &&
      /export const revalidate\s*=/.test(text),
  },
  {
    // 브랜드 컬러는 primary-* 토큰만 사용 (indigo/blue 혼용 드리프트 재발 방지)
    name: "raw blue-* 클래스 금지 (primary-* 토큰 사용)",
    test: (file, text) =>
      /(?:bg|text|ring|border)-blue-\d/.test(text),
  },
  {
    // 라벨 마크업은 ui/label.tsx가 유일한 소스 (복붙 재발 방지)
    name: "라벨 클래스 블롭 금지 (ui/Label 또는 FormField 사용)",
    test: (file, text) =>
      !file.endsWith("ui/label.tsx") &&
      text.includes("mb-2 block text-sm font-medium text-slate-700"),
  },
  {
    // 사용자 피드백은 toast로 통일
    name: "alert() 금지 (ui/toast 사용)",
    test: (file, text) => /(?<![\w.])alert\(/.test(text),
  },
  {
    // 프로덕션 코드에 console.log 금지 (error/warn은 허용)
    name: "console.log 금지 (console.error/warn만 허용)",
    test: (file, text) => /console\.log\(/.test(text),
  },
];

for (const file of walk(SRC)) {
  const text = readFileSync(file, "utf8");
  for (const check of checks) {
    if (check.test(file, text)) {
      errors.push(`${relative(process.cwd(), file)}: ${check.name}`);
    }
  }
}

if (errors.length > 0) {
  console.error("불변식 위반:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`check-invariants: OK (${checks.length}개 규칙)`);
