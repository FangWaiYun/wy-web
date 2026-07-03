import { getAllPosts, getAllTags } from "../lib/posts";
import Feed from "../components/Feed";
import ContactButton from "../components/ContactButton";

export default function HomePage() {
  const posts = getAllPosts();
  const allTags = getAllTags();

  return (
    <>
      <ContactButton />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          backgroundImage: "url(/bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Darkening overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 100%)",
          }}
        />

        {/* Title block */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 700,
            padding: "0 40px",
          }}
        >
          <div
            style={{
              fontSize: "clamp(2.8rem, 8vw, 5rem)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              letterSpacing: "0.04em",
              textShadow: "0 2px 24px rgba(0,0,0,0.4)",
            }}
          >
            <div style={{ textAlign: "left" }}>方外云</div>
            <div style={{ textAlign: "right" }}>的云上书房</div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.6)",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>向下滚动</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <path d="M8 4 L8 20 M2 14 L8 20 L14 14" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* Feed */}
      <main style={{ maxWidth: 660, margin: "0 auto", padding: "0 24px 120px" }}>
        <section style={{ paddingTop: 80 }}>
          <Feed posts={posts} allTags={allTags} />
        </section>
      </main>
    </>
  );
}
