import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Work with me became the contact section of the single-page Home
   * (2026-12-30). Old links, and the one printed on the resume PDF, land
   * there. Redirects run before the filesystem, so no page is needed.
   */
  async redirects() {
    return [
      {
        source: "/work-with-me",
        destination: "/#contact",
        permanent: true,
      },
      /* About became a section of Home, with the story in a bottom sheet. */
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
    ];
  },
  images: {
    /**
     * ⚠️ SCAFFOLDING ONLY. Unsplash stands in for real project imagery while
     * the site is built out. Once Gumlet assets and local stills land (Phase
     * 2), remove this entry — leaving an open remote host in production lets
     * anyone proxy arbitrary images through the optimiser.
     */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      /** YouTube thumbnails for the experiments grid's video tiles. */
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      /** Lumin case study stills, hot-linked until local copies land. */
      {
        protocol: "https",
        hostname: "precious.studio",
        pathname: "/media/portfolio/**",
      },
    ],
    /** AVIF first, WebP fallback — both well under the JPEG weight. */
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
