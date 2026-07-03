# 方外云的云上书房

个人网站，Next.js 静态导出，通过 GitHub Actions 自动部署。

## 页面结构

| 路径 | 说明 |
|------|------|
| `/` | 首页，三个入口卡片 |
| `/thinking` | 随笔目录，读取 `notes/thinking/` |
| `/thinking/[n]` | 单篇随笔 |
| `/interest` | 爱好页，四个分类 |
| `/interest/reading` | 阅读目录，读取 `notes/books/` |
| `/interest/reading/[n]` | 单本书笔记 |
| `/interest/piano` | 钢琴（暂无内容） |
| `/interest/guitar` | 吉他（暂无内容） |
| `/interest/cooking` | 烹饪（暂无内容） |

## 本地笔记同步

笔记存在 Obsidian，需手动同步到项目的 `notes/` 目录后才能构建/预览。

**同步来源**

| 目标文件夹 | Obsidian 路径 |
|-----------|--------------|
| `notes/thinking/` | `写作/思考` |
| `notes/books/` | `笔记/2026/书` |

### 增量同步（只复制有变动的文件）

```bash
node scripts/sync-notes.mjs
```

### 全量同步（强制覆盖所有文件）

```bash
node scripts/sync-notes.mjs --force
```

> 遇到同步卡住或文件数量不对时，用 `--force` 全量重来。

## 本地预览

```bash
npm run dev
```

浏览器打开 http://localhost:3000

停止：`Ctrl+C`，或在此对话输入 `! kill $(lsof -ti :3000)`

## 部署流程

```bash
# 1. 同步笔记
node scripts/sync-notes.mjs --force

# 2. 提交
git add notes/
git commit -m "sync notes"
git push
```

push 后 GitHub Actions 自动构建并部署。

## 开发说明

- 内容配置：`content/site.ts`（首页文案）
- 笔记读取：`lib/notes.ts`（随笔），`lib/books.ts`（阅读）
- slug 为数字索引（1, 2, 3…），按文件名字母顺序排列
