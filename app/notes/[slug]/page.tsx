import ContentDetail, { contentMetadata, contentStaticParams } from "@/components/content-detail";

export const dynamicParams = false;
export const generateStaticParams = () => contentStaticParams("notes");
export const generateMetadata = ({ params }: { params: Promise<{ slug: string }> }) => contentMetadata("notes", params);

export default function NoteDetail({ params }: { params: Promise<{ slug: string }> }) {
  return <ContentDetail type="notes" params={params} />;
}
