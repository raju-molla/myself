import { ImageResponse } from "next/og";
import connectMongoDb from "@/libs/mongodb";
import Blog from "@/models/blog";

// Share card for posts without a cover image. A plain route is used instead of
// opengraph-image.tsx because route groups add a hash to that file's URL.
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  await connectMongoDb();
  const blog = await Blog.findOne({ slug, status: "published" })
    .select("title tags")
    .lean<{ title: string; tags?: string[] }>();

  if (!blog) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0f14",
          color: "#f4f4f0",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#9aa4ad" }}>
          {(blog.tags || []).slice(0, 3).join("  ·  ")}
        </div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.15 }}>
          {blog.title}
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>Raju Molla  ·  rajumolla.com</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
