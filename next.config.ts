import type { NextConfig } from "next"

// Static export: the site is served as plain files (uPress, nginx). There is no
// server, so no middleware, API routes or runtime redirects. Redirects belong in
// the host's configuration (see docs/deploy-static.md).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
