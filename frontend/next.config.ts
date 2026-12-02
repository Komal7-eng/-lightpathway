import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */

  // Tell Next.js/Turbopack that the project root is this `frontend` folder.
  // Without this, it finds the repo-level package-lock.json one folder up and
  // warns about multiple lockfiles.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
