import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @voicelayer/agent-core is a workspace package shipped as TypeScript source.
  transpilePackages: ["@voicelayer/agent-core"],
};

export default nextConfig;
