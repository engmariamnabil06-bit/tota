import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: siteUrl } } : {}),
  title: {
    default: "Mariam Nabil — Full-Stack Developer",
    template: "%s | Mariam Nabil",
  },
  description: "The portfolio of Mariam Nabil, a Full-Stack Developer with 2+ years of hands-on experience building responsive web experiences and thoughtful digital products.",
  applicationName: "Mariam Nabil Portfolio",
  keywords: ["Mariam Nabil", "Full-Stack Developer", "Web Developer", "React", "Next.js", "Frontend Development", "Backend Development"],
  openGraph: {
    title: "Mariam Nabil — Full-Stack Developer",
    description: "Explore selected projects, technologies, and web experiences by Mariam Nabil.",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Mariam Nabil — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mariam Nabil — Full-Stack Developer",
    description: "Explore selected projects and web experiences by Mariam Nabil.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mariam Nabil",
  jobTitle: "Full-Stack Developer",
  description: "Full-Stack Developer with 2+ years of hands-on experience building responsive web experiences and thoughtful digital products.",
  sameAs: [
    "https://github.com/engmariamnabil06-bit",
    "https://www.linkedin.com/in/mariam-nabil-ba719a352/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <CustomCursor />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
