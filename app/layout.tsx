import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sandesh — Full Stack Software Engineer",
  description: "Building scalable backend systems with Go and modern web applications.",
  keywords: ["Golang", "Full Stack", "Backend Engineer", "Microservices", "Next.js", "Software Engineer"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
