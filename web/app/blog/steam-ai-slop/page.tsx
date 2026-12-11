import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import TopMenu from "@/components/TopMenu";
import BlogPostLayout from "@/components/pages/blog/BlogPostLayout";
import { postMetadata } from "@/components/pages/blog/meta";
import PostBody from "@/components/pages/post-steam-ai-slop/PostBody";

const SLUG = "steam-ai-slop";

export const generateMetadata = (): Promise<Metadata> => postMetadata(SLUG);

export default function SteamAiSlopPostPage() {
  return (
    <div data-wp-page="post-steam-ai-slop" style={{ display: "contents" }}>
      <div className="wp-site-blocks">
        <div className="wp-block wp-block-kubio-header position-relative wp-block-kubio-header__container style-single-theme-Zam-Tq5W3-container" data-kubio="kubio/header">
          <TopMenu page="post-steam-ai-slop" active="blog" />
        </div>
        <BlogPostLayout slug={SLUG}>
          <PostBody />
        </BlogPostLayout>
        <SiteFooter />
      </div>
    </div>
  );
}
