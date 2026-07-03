"use client";

import { useState, useEffect, useRef } from "react";
import type { Post } from "../lib/posts";

interface Props {
  posts: Post[];
  allTags: string[];
}

export default function Feed({ posts, allTags }: Props) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [html, setHtml] = useState<Record<string, string>>({});
  const panelRef = useRef<HTMLDivElement>(null);

  // Render markdown client-side to avoid SSR/client mismatch
  useEffect(() => {
    import("marked").then(({ marked }) => {
      const map: Record<string, string> = {};
      for (const p of posts) {
        map[p.slug] = marked(p.content) as string;
      }
      setHtml(map);
    });
  }, [posts]);

  const filtered =
    selectedTags.length === 0
      ? posts
      : posts.filter((p) => selectedTags.every((t) => p.tags.includes(t)));

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  return (
    <>
      {/* Right-edge trigger strip */}
      <div
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          width: 20,
          height: "100vh",
          zIndex: 40,
          cursor: "pointer",
        }}
        onMouseEnter={() => setPanelOpen(true)}
      />

      {/* Tag filter panel */}
      <div
        ref={panelRef}
        onMouseLeave={() => setPanelOpen(false)}
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          height: "100vh",
          width: 240,
          background: "#faf8f4",
          borderLeft: "1px solid #e8e4dc",
          transform: panelOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.22s ease",
          zIndex: 50,
          overflowY: "auto",
          padding: "48px 20px 32px",
          boxSizing: "border-box",
        }}
      >
        <p style={{ fontSize: "0.75rem", color: "#aaa", letterSpacing: "0.08em", marginBottom: 20, margin: "0 0 20px" }}>
          标签筛选
        </p>

        {selectedTags.length > 0 && (
          <button
            onClick={() => setSelectedTags([])}
            style={{
              display: "block",
              marginBottom: 16,
              fontSize: "0.8rem",
              color: "#888",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textDecoration: "underline",
            }}
          >
            清除筛选
          </button>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {allTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  textAlign: "left",
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: `1px solid ${active ? "#2c2c2c" : "#e0dcd4"}`,
                  background: active ? "#2c2c2c" : "transparent",
                  color: active ? "#fff" : "#555",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.12s",
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Posts feed */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {filtered.length === 0 && (
          <p style={{ color: "#aaa", fontSize: "0.95rem", textAlign: "center", padding: "60px 0" }}>
            没有符合条件的内容
          </p>
        )}

        {filtered.map((post, i) => (
          <article
            key={post.slug}
            style={{
              padding: "40px 0",
              borderBottom: i < filtered.length - 1 ? "1px solid #ede9e0" : "none",
            }}
          >
            {/* Meta */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
              <time style={{ fontSize: "0.8rem", color: "#bbb" }}>
                {post.date}
              </time>
              {post.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  style={{
                    fontSize: "0.75rem",
                    padding: "2px 8px",
                    borderRadius: 4,
                    border: `1px solid ${selectedTags.includes(tag) ? "#2c2c2c" : "#ddd"}`,
                    background: selectedTags.includes(tag) ? "#2c2c2c" : "transparent",
                    color: selectedTags.includes(tag) ? "#fff" : "#999",
                    cursor: "pointer",
                    transition: "all 0.12s",
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            <h2 style={{ fontSize: "1.15rem", fontWeight: 600, margin: "0 0 16px", color: "#1a1a1a" }}>
              {post.title}
            </h2>

            <div
              style={{ fontSize: "0.95rem", lineHeight: 1.9, color: "#444" }}
              dangerouslySetInnerHTML={{ __html: html[post.slug] ?? post.excerpt }}
            />
          </article>
        ))}
      </div>
    </>
  );
}
