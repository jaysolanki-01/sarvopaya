import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { getBlogPostBySlug } from "@/lib/blogPosts";

export const size = { width: 1200, height: 630 };

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  // If the post has a custom image, serve it directly from the public folder
  if (post?.image) {
    try {
      const imagePath = path.join(process.cwd(), "public", post.image);
      const imageData = await readFile(imagePath);
      const ext = path.extname(post.image).toLowerCase().slice(1);
      const mimeType = ext === "webp" ? "image/webp" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/png";
      return new Response(imageData, {
        headers: { "Content-Type": mimeType, "Cache-Control": "public, max-age=31536000, immutable" },
      });
    } catch {
      // Fall through to generated image if file not found
    }
  }

  const title = post?.title ?? "Sarvopaya Blog";
  const tag = post?.tag ?? "Growth Insights";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#080808",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "60px 72px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Red accent top bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: "#ed2830",
          }}
        />

        {/* Brand name top-left */}
        <div
          style={{
            position: "absolute",
            top: 52,
            left: 72,
            fontSize: 20,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          SARVOPAYA
        </div>

        {/* Background watermark text */}
        <div
          style={{
            position: "absolute",
            bottom: -20,
            right: 40,
            fontSize: 160,
            fontWeight: 900,
            color: "rgba(237,40,48,0.06)",
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          BLOG
        </div>

        {/* Tag chip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#ed2830",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              background: "rgba(237,40,48,0.12)",
              padding: "6px 14px",
              borderRadius: 4,
              border: "1px solid rgba(237,40,48,0.3)",
            }}
          >
            {tag}
          </div>
        </div>

        {/* Post title */}
        <div
          style={{
            fontSize: title.length > 65 ? 40 : title.length > 50 ? 48 : 54,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.18,
            maxWidth: 950,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>

        {/* Footer line */}
        <div
          style={{
            marginTop: 36,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 32,
              height: 3,
              background: "#ed2830",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "0.06em",
            }}
          >
            sarvopaya.com
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
