import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-lao";
import "./globals.css";

export const metadata: Metadata = {
  title: "KIPTEXT API",
  description: "Convert numbers to Lao text with JSON output",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lo">
      <body className="font-lao antialiased">
        {children}
      </body>
    </html>
  );
}
