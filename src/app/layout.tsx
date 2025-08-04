import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archura Studio - Creative Digital Studio",
  description: "Modern web studio focused on innovative digital experiences and creative solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative">{children}</body>
    </html>
  );
}
