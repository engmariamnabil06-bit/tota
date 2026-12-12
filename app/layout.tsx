import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import IntroVeil from "@/components/ui/IntroVeil";
import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: siteUrl } } : {}),
  title: {
    default: "Mariam Nabil — Web Developer",
    template: "%s | Mariam Nabil",
  },
  description: "The portfolio of Mariam Nabil, a web developer building complete websites: content, interface, and the data behind it.",
  applicationName: "Mariam Nabil Portfolio",
  keywords: ["Mariam Nabil", "Full-Stack Developer", "Web Developer", "React", "Next.js", "Frontend Development", "Backend Development"],
  openGraph: {
    title: "Mariam Nabil — Web Developer",
    description: "Explore selected projects, technologies, and web experiences by Mariam Nabil.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [{ url: "/og-card-v4.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Mariam Nabil, Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mariam Nabil — Web Developer",
    description: "Explore selected projects and web experiences by Mariam Nabil.",
    images: [{ url: "/og-card-v4.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Mariam Nabil, Web Developer" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mariam Nabil",
  jobTitle: "Web Developer",
  description: "Web developer building complete websites: content, interface, and the data behind it.",
  sameAs: [
    "https://github.com/engmariamnabil06-bit",
    "https://www.linkedin.com/in/mariam-nabil-ba719a352/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ background: "#08070d" }} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: "(function(){var d=document.documentElement;d.classList.add('reveal-ready');try{if(sessionStorage.getItem('portfolio-intro-seen')==='1')return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('portfolio-intro-seen','1');d.classList.add('intro-play');setTimeout(function(){d.classList.remove('intro-play')},4000)}catch(e){}})();" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <IntroVeil />
        <CustomCursor />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
