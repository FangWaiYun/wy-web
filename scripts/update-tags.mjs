/**
 * 扫描 posts/ 中所有 md 文件，将新出现的标签追加到 tags.json。
 * 在 npm run build 前自动运行。
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(ROOT, "posts");
const TAGS_FILE = path.join(ROOT, "tags.json");

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return [];
  const tagsMatch = match[1].match(/tags:\s*\[([^\]]*)\]/);
  if (!tagsMatch) return [];
  return tagsMatch[1].split(",").map((t) => t.trim().replace(/['"]/g, "")).filter(Boolean);
}

const existing = fs.existsSync(TAGS_FILE)
  ? JSON.parse(fs.readFileSync(TAGS_FILE, "utf-8"))
  : [];

const tagSet = new Set(existing);
let added = 0;

for (const f of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"))) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf-8");
  for (const tag of parseFrontmatter(raw)) {
    if (!tagSet.has(tag)) {
      tagSet.add(tag);
      added++;
      console.log(`新标签：${tag}`);
    }
  }
}

fs.writeFileSync(TAGS_FILE, JSON.stringify([...tagSet], null, 2) + "\n");
console.log(`tags.json 已更新（新增 ${added} 个标签，共 ${tagSet.size} 个）`);
