import { generateRss } from "@/lib/rss";

export const dynamic = "force-static";

export function GET() {
  return new Response(generateRss(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
