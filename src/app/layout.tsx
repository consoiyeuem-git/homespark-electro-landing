import type { Metadata } from "next";
import { Nunito_Sans, Rubik } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { AppProviders } from "@/components/providers/app-providers";
import { buildMetadata } from "@/lib/seo";
import { getStoreSettings } from "@/lib/storefront";
import "./globals.css";

const headingFont = Rubik({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const bodyFont = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = buildMetadata();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getStoreSettings();

  return (
    <html
      lang="vi"
      className={`${headingFont.variable} ${bodyFont.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <AppProviders>
          <div className="flex min-h-screen flex-col bg-[var(--surface-subtle)] text-slate-900">
            <Header brandName={settings.brandName} hotline={settings.hotline} />
            <main className="flex-1">{children}</main>
            <Footer
              hotline={settings.hotline}
              email={settings.email}
              address={settings.address}
            />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
