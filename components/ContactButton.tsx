"use client";

import { useState } from "react";

export default function ContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          top: 24,
          right: 32,
          zIndex: 60,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.35)",
          color: "#fff",
          fontSize: "0.82rem",
          letterSpacing: "0.06em",
          padding: "7px 18px",
          borderRadius: 20,
          cursor: "pointer",
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.25)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
      >
        联系
      </button>

      {/* Overlay */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#faf8f4",
              borderRadius: 12,
              padding: "40px 48px",
              textAlign: "center",
              boxShadow: "0 8px 40px rgba(0,0,0,0.2)",
            }}
          >
            <p style={{ margin: "0 0 8px", fontSize: "0.78rem", color: "#aaa", letterSpacing: "0.08em" }}>
              邮箱
            </p>
            <p style={{ margin: "0 0 32px", fontSize: "1.05rem", color: "#2c2c2c", fontFamily: "monospace" }}>
              yusheitong@gmail.com
            </p>
            <button
              onClick={() => setOpen(false)}
              style={{
                padding: "8px 28px",
                borderRadius: 20,
                border: "1px solid #ccc",
                background: "transparent",
                color: "#555",
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "all 0.12s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#2c2c2c";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.borderColor = "#2c2c2c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#555";
                e.currentTarget.style.borderColor = "#ccc";
              }}
            >
              返回
            </button>
          </div>
        </div>
      )}
    </>
  );
}
