import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { getContentEntries } from "@/lib/content";
import { siteConfig, withBasePath } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#141716" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: withBasePath("/"),
    types: { "application/rss+xml": withBasePath("/feed.xml") },
  },
  title: {
    default: `${siteConfig.name} — Building with AI`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Building with AI`,
    description: siteConfig.description,
    images: [{ url: withBasePath("/opengraph-image"), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const hasWriting = getContentEntries("writing").length > 0;
  const navigation = [
    ...siteConfig.navigation.slice(0, 2),
    ...(hasWriting ? [{ label: "文章", href: "/writing" }] : []),
    ...siteConfig.navigation.slice(2),
  ];

  return (
    <html lang="zh-CN" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a className="skip-link" href="#main-content">跳到主要内容</a>
          <div className="site-shell">
            <header className="site-header">
              <Link className="wordmark" href="/" aria-label={`${siteConfig.name} 首页`}>
                <span className="brand-symbol" aria-hidden="true" />
                <span>{siteConfig.name}</span>
                {siteConfig.isPlaceholderName && <span className="sr-only">（临时占位品牌名）</span>}
              </Link>
              <nav className="desktop-nav" aria-label="主导航">
                {navigation.map((item) => (
                  <Link key={item.href} href={item.href}>{item.label}</Link>
                ))}
              </nav>
              <div className="header-actions">
                <ThemeToggle />
                <MobileMenu navigation={navigation} />
              </div>
            </header>
            <main id="main-content">{children}</main>
            <footer className="site-footer">
              <div className="footer-top">
                <div>
                  <p className="footer-signoff">做真实的东西，<br />记录真实的过程。</p>
                </div>
                <div className="footer-links">
                  <div>
                    <p className="footer-label">探索</p>
                    <Link href="/projects">项目</Link>
                    <Link href="/notes">构建动态</Link>
                    <Link href="/about">关于我</Link>
                  </div>
                  <div>
                    <p className="footer-label">保持联系</p>
                    {siteConfig.github ? (
                      <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
                    ) : (
                      <span className="placeholder-link">GitHub 待添加</span>
                    )}
                    {siteConfig.email ? (
                      <a href={`mailto:${siteConfig.email}`}>发送邮件</a>
                    ) : (
                      <span className="placeholder-link">联系方式待添加</span>
                    )}
                    <Link href="/feed.xml">RSS 订阅</Link>
                  </div>
                </div>
              </div>
              <div className="footer-bottom">
                <span>© {new Date().getFullYear()} {siteConfig.name}</span>
                <span>持续构建，保持好奇。</span>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
