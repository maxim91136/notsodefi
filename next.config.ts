import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Required for static export
  },
  experimental: {
    globalNotFound: true, // 404-Seite ohne gemeinsames Wurzel-Layout (Englisch und Deutsch haben je eines)
  },
};

export default nextConfig;
