/** @type {import('next').NextConfig} */
const nextConfig = {
  // Project pages were removed; keep old links pointing at the home section.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/projects/:slug", destination: "/#projects", permanent: false },
    ];
  },
};

export default nextConfig;
