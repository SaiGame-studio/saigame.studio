// Blog posts shown on /blog/, newest first. Each post page lives at /blog/<slug>/ (app/blog/<slug>/page.tsx).
// title and excerpt pass through t(): English ones get vi/ja entries in i18n/, Vietnamese ones are shown as is.
export type BlogPost = {
  slug: string;
  title: string;
  /** ISO date, shown in the visitor's language */
  date: string;
  image?: string;
  imageAlt?: string;
  /** the post page shows no cover because the body opens with a video embed or places the image itself; the list still shows the image */
  skipCover?: boolean;
  excerpt?: string;
  /** meta description and structured-data summary (English key for t(); Vietnamese posts keep Vietnamese) */
  description: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "steam-ai-slop",
    title: "Is every game made with AI “AI Slop”? Steam made me declare it next to drugs and nudity",
    date: "2026-12-12",
    image: "/images/blog/steam-ai-content-survey.jpg",
    skipCover: true,
    description: "Publishing Infinite Bookshelf on Steam: declaring generative AI in the same content survey as violence, drugs and nudity casts every AI-assisted game as “AI Slop”.",
    excerpt: "Steam asks about generative AI in the same survey as violence, drugs and nudity. Is a game polished for five years with AI more “AI Slop” than one rushed out in a month without it?",
  },
  {
    slug: "unity-spark",
    title: "Unity Spark made an archery game and held the bow backwards",
    date: "2026-12-12",
    image: "/images/blog/unity-spark-archery-prototype.jpg",
    imageAlt: "Unity Spark’s archery prototype showing the character holding the bow in the wrong hand",
    description: "SaiGame reviews Unity Spark beta: fast 3D prototypes, a bow held backwards, and why bringing a project into Unity Editor matters before paying.",
    excerpt: "A playable prototype in two hours. Five or six prompts to fix the bow. SaiGame reviews where Unity Spark saves time and where it gets in the way.",
  },
  {
    slug: "game-making-challenge",
    description: "SaiGame's Game Making Challenge: the games made month by month, from Hạnh đầu đà and Thánh Gióng to SG11 and Infinite Bookshelf.",
    title: "Game Making Challenge",
    date: "2026-02-01",
    excerpt: "January: Hạnh đầu đà. March: Thánh Gióng. June: SG11. October: Infinite Bookshelf.",
  },
  {
    slug: "sai-game-lore-1",
    description: "Bản soft release lore của Sai Game gồm 3 chương: Vết Nứt, 99.99% và Ông Chủ.",
    title: "Sai Game Lore #1",
    date: "2025-12-28",
    image: "/wp-content/uploads/2025/12/Gemini_Generated_Image_ca1d1ica1d1ica1d-scaled.png",
    excerpt: "Đây là soft release lore của Sai Game, AE xem rồi góp ý nhé. Chương 1: Vết Nứt. Chương 2: 99.99%. Chương 3: Ông Chủ.",
  },
  {
    slug: "purgatory-game-tutorial",
    description: "How to play Purgatory: let chat viewers join with “join”, buy coupons, reset item prices with gold, open the rarity chests and equip your hero.",
    title: "Purgatory – Game Tutorial",
    date: "2025-12-18",
    image: "/wp-content/uploads/2025/12/Screenshot_2-1.jpg",
    excerpt: "Viewers in chat can join the game in the working phase by entering “join”.",
  },
  {
    slug: "ss05-backend-tutorial",
    description: "Purgatory backend tutorial for streamers: open and close the game, set how much in-game gold a $1 donation gives, and show only VIP chat in the game.",
    title: "Purgatory – Backend Tutorial",
    date: "2025-12-02",
    image: "/wp-content/uploads/2025/12/Screenshot_3.jpg",
    excerpt: "Open and close the game from the top menu, and adjust the gold rate to decide how much in-game…",
  },
  {
    slug: "how-to-configure-google-cloud-enable-youtube-data-api-v3-for-desktop-applications",
    description: "Step by step: enable YouTube Data API v3 in Google Cloud Console and create OAuth 2.0 credentials for a desktop application.",
    title: "How to Configure Google Cloud & Enable YouTube Data API v3 (for Desktop Applications)",
    date: "2025-11-25",
    image: "/wp-content/uploads/2025/11/Screenshot_26.jpg",
    excerpt: "Enable YouTube Data API v3 in Google Cloud Console, step by step.",
  },
  {
    slug: "sai-rewind-2024-nhat-ky-e3",
    description: "Nhật ký Sai Game tập 3 (video): nhìn lại năm 2024 của Sai Game.",
    skipCover: true,
    title: "Sai Rewind 2024 – Nhật ký E3",
    date: "2025-06-01",
    image: "/wp-content/uploads/2025/06/maxresdefault.webp",
  },
  {
    slug: "cu-phot-unity-2023-nhat-ky-e2",
    description: "Nhật ký Sai Game tập 2 (video): nhìn lại cú phốt Unity năm 2023.",
    skipCover: true,
    title: "Cú phốt Unity 2023 – Nhật Ký – E2",
    date: "2025-06-01",
    image: "/wp-content/uploads/2025/06/maxresdefault.jpg",
  },
  {
    slug: "nguon-goc-sai-game",
    description: "Nhật ký Sai Game tập 1 (video): câu chuyện Sai Game bắt đầu như thế nào.",
    skipCover: true,
    title: "Nguồn gốc Sai Game – Nhật Ký – E1",
    date: "2025-02-25",
    image: "/wp-content/uploads/2025/02/maxresdefault.jpg",
  },
];
