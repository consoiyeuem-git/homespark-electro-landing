import type { Metadata } from "next";

const siteName = "DIEN MAY THUY DAM";
const defaultTitle = "Dien May Thuy Dam | Sieu thi dien may va gia dung hien dai";
const baseDescription =
  "Dien May Thuy Dam la sieu thi dien may va gia dung hien dai voi flash sale, blog tu van, giao nhanh va bao hanh dien tu minh bach.";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://homespark-electro-landing.pages.dev";

export function buildMetadata({
  title = defaultTitle,
  description = baseDescription,
  path = "",
}: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: "vi_VN",
      type: "website",
      images: [
        {
          url: "/og-default.svg",
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-default.svg"],
    },
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data);
}
