import type { Metadata } from "next";
import { Amiko, EB_Garamond, Space_Mono } from "next/font/google";
import "./globals.css";
import { personal } from "@/data/personal";
import { ThemeProvider } from "@/components/ThemeProvider";

const amiko = Amiko({
  weight: ["400", "600", "700"],
  variable: "--font-amiko",
  subsets: ["latin"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  weight: ["400", "500", "600", "700"],
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danielfebrian.online"),
  title: `${personal.name} — ${personal.role}`,
  description:
    "Daniel Febrian is a Full Stack Software Engineer with over a year of experience building web applications for government, AI automation, and hospitality.",
  keywords:
    "fullstack engineer, software engineer, spring boot, nestjs, golang, nextjs, indonesia, portfolio",
  authors: [{ name: "Daniel Febrian Eka Wijaya" }],
  openGraph: {
    title: `${personal.nameShort} — ${personal.role}`,
    description: personal.description,
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Daniel Febrian Eka Wijaya",
      jobTitle: personal.role,
      url: "https://danielfebrian.online",
      sameAs: ["https://github.com/danielfebrianew"],
      knowsAbout: ["Spring Boot", "NestJS", "Go", "Next.js", "PostgreSQL", "MySQL"],
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${amiko.variable} ${ebGaramond.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
