import type { NextConfig } from "next";

// Game pages live under /games/<slug>/; WordPress served them at the root (/purgatory/).
const GAME_PAGES: string[] = ["purgatory", "the-immortal", "the-watcher"];
// Blog posts live under /blog/<slug>/; WordPress served them at the root.
const BLOG_POSTS: string[] = [
  "sai-game-lore-1",
  "purgatory-game-tutorial",
  "ss05-backend-tutorial",
  "how-to-configure-google-cloud-enable-youtube-data-api-v3-for-desktop-applications",
  "sai-rewind-2024-nhat-ky-e3",
  "cu-phot-unity-2023-nhat-ky-e2",
  "nguon-goc-sai-game",
];

const nextConfig: NextConfig = {
  // allow the dev server to be opened through http://local.saigame.studio
  allowedDevOrigins: ["local.saigame.studio", "*.saigame.studio"],
  reactStrictMode: true,
  // WordPress URLs end with a slash (/games/, /purgatory/)
  trailingSlash: true,
  async redirects() {
    const redirects = [
      ...GAME_PAGES.map((slug) => ({ source: `/${slug}`, destination: `/games/${slug}/`, permanent: true })),
      ...BLOG_POSTS.map((slug) => ({ source: `/${slug}`, destination: `/blog/${slug}/`, permanent: true })),
      // "Thử Thách Làm Game" moved to an English slug (old WordPress root URL included)
      { source: "/thu-thach-lam-game", destination: "/blog/game-making-challenge/", permanent: true },
      { source: "/blog/thu-thach-lam-game", destination: "/blog/game-making-challenge/", permanent: true },
      // WordPress listing URLs now use the current blog and careers indexes.
      { source: "/category/tutorial", destination: "/blog/", permanent: true },
      { source: "/category/podcasts", destination: "/blog/", permanent: true },
      { source: "/recruitment", destination: "/careers/", permanent: true },
      // Legacy author, date and comment archives have current pages for the same posts.
      { source: "/author/simonsai", destination: "/blog/", permanent: true },
      { source: "/2025/06/01", destination: "/blog/", permanent: true },
      { source: "/2025/11/25", destination: "/blog/how-to-configure-google-cloud-enable-youtube-data-api-v3-for-desktop-applications/", permanent: true },
      { source: "/2025/12/02", destination: "/blog/ss05-backend-tutorial/", permanent: true },
      { source: "/2026/02/01", destination: "/blog/game-making-challenge/", permanent: true },
      { source: "/nguon-goc-sai-game/comment-page-:page(\\d+)", destination: "/blog/nguon-goc-sai-game/", permanent: true },
      // the Unity Dev Basic course moved to /game-courses/ (old WordPress URLs included)
      { source: "/unity-dev-basic", destination: "/game-courses/", permanent: true },
      { source: "/courses/unity-dev-basic", destination: "/game-courses/", permanent: true },
      // the Basic Sai Server page was removed; Sai Server is presented on /products/
      { source: "/co-ban-sai-server", destination: "/products/", permanent: true },
      // the standalone Sai Server landing was merged into /products/sai-server/ (one page for the "Sai Server" search)
      { source: "/sai-server", destination: "/products/sai-server/", statusCode: 301 },
      // the Infinite Bookshelf page first shipped at /products/infinity-book-shelf/
      { source: "/products/infinity-book-shelf", destination: "/products/infinite-bookshelf/", permanent: true },
      // then at /products/infinite-book-shelf/ until the name became one word (Bookshelf)
      { source: "/products/infinite-book-shelf", destination: "/products/infinite-bookshelf/", statusCode: 301 },
    ];
    return redirects.flatMap((redirect) => [
      redirect,
      ...["vi", "ja"].map((lang) => ({
        ...redirect,
        source: `/${lang}${redirect.source}`,
        destination: `/${lang}${redirect.destination}`,
      })),
    ]);
  },
};

export default nextConfig;
