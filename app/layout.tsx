import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "方外云",
  description: "记录思考与生活",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body
        style={{
          margin: 0,
          fontFamily: "'Noto Serif SC', 'Source Han Serif SC', Georgia, serif",
          background: "#faf8f4",
          color: "#2c2c2c",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
