import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bozzit — Boss it. Soon.",
  description: "Bozzit is under construction — our ideas aren't.",
  openGraph: {
    title: "Bozzit — Boss it. Soon.",
    description: "Bozzit is under construction — our ideas aren't.",
    type: "website",
    locale: "en_US",
    siteName: "Bozzit",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}


