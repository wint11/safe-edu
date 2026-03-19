import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 开发模式配置
  reactStrictMode: true,
  
  // 图片配置
  images: {
    unoptimized: true
  },
  
  // 服务器外部包配置
  serverExternalPackages: ['@libsql/client']
};

export default nextConfig;
