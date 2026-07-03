import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",            // 关键：让 Next 产出纯静态文件到 out/ 目录
  images: { unoptimized: true }, // 静态导出不支持 Next 的服务端图片优化，必须关掉
};

export default nextConfig;