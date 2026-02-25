import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matilde na Lua",
  description: "Matilde na Lua — cantautora portuguesa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
