import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { articles } from "@/data/articles";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "home" }, ...articles.map(({ slug }) => ({ slug }))];
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (slug !== "home" && !article) return new Response("Not found", { status: 404 });
  const font = await readFile(path.join(process.cwd(), "assets/fonts/KuofengShare-Bold.ttf"));
  const mascot = await readFile(path.join(process.cwd(), "public/assets/legacy-web02/i25.png"));
  const title = article?.title ?? "汽車借款、房屋二胎與資金諮詢";

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#f1f9fc", padding: "48px 60px", color: "#164c62", fontFamily: "KuofengShare", letterSpacing: 0 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "4px solid #c9a353", paddingBottom: 24 }}>
        <div style={{ fontSize: 62 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 25 }}>借款知識與服務諮詢</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", flex: 1, gap: 32 }}>
        <div style={{ display: "flex", flex: 1, fontSize: title.length > 34 ? 44 : 52, lineHeight: 1.45 }}>{title}</div>
        {/* The original standalone mascot is unchanged; no historic branded cover is reused. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${mascot.toString("base64")}`} alt="" width={280} height={206} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, borderTop: "1px solid #b7d6e2", paddingTop: 20 }}>
        <div>{siteConfig.phone}</div>
        <div>{`營運登記：${siteConfig.legalName}`}</div>
        <div>www.kuofeng.com.tw</div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "KuofengShare", data: font, weight: 700, style: "normal" }] },
  );
}
