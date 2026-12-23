/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const nextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/MHRP" : "",
  assetPrefix: isGitHubPages ? "/MHRP/" : undefined,
  images: { unoptimized: true },
  trailingSlash: true
};

export default nextConfig;
