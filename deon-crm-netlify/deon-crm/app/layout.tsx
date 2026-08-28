import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DEON CRM",
  description: "B2B customer and sales pipeline management for DEON Outdoor",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
