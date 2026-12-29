import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://danielfebrian.dev"),
  title: "Daniel Febrian Eka Wijaya — Fullstack Software Engineer",
  description:
    "Fullstack Software Engineer specializing in Spring Boot, NestJS, Go Echo, and Next.js. Shipped 4 production apps solo in under a year.",
  keywords:
    "fullstack engineer, software engineer, spring boot, nestjs, golang, nextjs, indonesia, portfolio",
  authors: [{ name: "Daniel Febrian Eka Wijaya" }],
  openGraph: {
    title: "Daniel Febrian — Fullstack Software Engineer",
    description: "I build end-to-end web applications. 4 production apps shipped solo.",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Daniel Febrian Eka Wijaya",
      jobTitle: "Fullstack Software Engineer",
      url: "https://danielfebrian.dev",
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
      className="h-full antialiased"
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
