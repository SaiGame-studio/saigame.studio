import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import TopMenu from "@/components/TopMenu";
import BlogPostLayout from "@/components/pages/blog/BlogPostLayout";
import { postMetadata } from "@/components/pages/blog/meta";
import PostBody from "@/components/pages/post-unity-spark/PostBody";

const SLUG = "unity-spark";

export const generateMetadata = (): Promise<Metadata> => postMetadata(SLUG);

export default function UnitySparkPostPage() {
  return (
    <div data-wp-page="post-unity-spark" style={{ display: "contents" }}>
      <div className="wp-site-blocks">
        <div className="wp-block wp-block-kubio-header position-relative wp-block-kubio-header__container style-single-theme-Zam-Tq5W3-container" data-kubio="kubio/header">
          <TopMenu page="post-unity-spark" active="blog" />
        </div>
        <BlogPostLayout slug={SLUG}>
          <PostBody />
        </BlogPostLayout>
        <SiteFooter />
      </div>
    </div>
  );
}
