import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
   
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "share.google",
      },
    ],
  },
};

export default nextConfig;
