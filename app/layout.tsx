import type { Metadata, Viewport } from "next";
import { Fredoka, Caveat, Space_Mono } from "next/font/google";
import "./globals.css";
import { SiteMotion } from "@/components/SiteMotion";
import { Nav } from "@/components/Nav";

const display = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const serif = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portfolio-kappa-six-2rzjm0rgs0.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shahzaib Shams — Senior Full-Stack Engineer",
    template: "%s — Shahzaib Shams",
  },
  description:
    "Shahzaib Shams is a Senior Full-Stack Engineer in Karachi, Pakistan, with 6+ years building scalable web applications, interactive 3D experiences, and resilient backend architectures.",
  keywords: [
    "Shahzaib Shams",
    "Senior Full-Stack Engineer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Three.js",
    "WebGL",
    "TypeScript",
    "Node.js",
    "Spring Boot",
    "Python",
    "ASP.NET Core",
    "Karachi",
    "Pakistan",
  ],
  authors: [{ name: "Shahzaib Shams" }],
  creator: "Shahzaib Shams",
  publisher: "Shahzaib Shams",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Shahzaib Shams — Portfolio",
    title: "Shahzaib Shams — Senior Full-Stack Engineer",
    description:
      "Engineering scalable web applications, interactive 3D experiences, and resilient backend architectures.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahzaib Shams — Senior Full-Stack Engineer",
    description:
      "Engineering scalable web applications, interactive 3D experiences, and resilient backend architectures.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff4df",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <SiteMotion />
        {children}
      </body>
    </html>
  );
}
