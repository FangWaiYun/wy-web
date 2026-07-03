import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "posts");

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  content: string;
  excerpt: string;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf-8");
      const { data, content } = matter(raw);
      const excerpt = content.trim().split("\n\n")[0].slice(0, 200);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? f.replace(/\.md$/, "")),
        date: String(data.date ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        content: content.trim(),
        excerpt,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllTags(): string[] {
  const tagsFile = path.join(process.cwd(), "tags.json");
  if (!fs.existsSync(tagsFile)) return [];
  return JSON.parse(fs.readFileSync(tagsFile, "utf-8")) as string[];
}
