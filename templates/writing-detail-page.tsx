// Enable article detail pages by copying this file to
// app/writing/[slug]/page.tsx once content/writing/ has at least one
// published (non-draft) .mdx file.
//
// Static export cannot build a dynamic route whose generateStaticParams()
// returns an empty array, which is why this route is not active while the
// site has no articles. tests/content.test.ts fails when published articles
// exist but this file has not been enabled.

import ContentDetail, { contentMetadata, contentStaticParams } from "@/components/content-detail";

export const dynamicParams = false;
export const generateStaticParams = () => contentStaticParams("writing");
export const generateMetadata = ({ params }: { params: Promise<{ slug: string }> }) => contentMetadata("writing", params);

export default function WritingDetail({ params }: { params: Promise<{ slug: string }> }) {
  return <ContentDetail type="writing" params={params} />;
}
