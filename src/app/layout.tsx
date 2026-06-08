import type { Metadata } from "next";
import logoImage from "./logo.png";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCHOOLAK | Inclusive Learning Platform",
  description: "A modern, premium and inclusive school platform connecting students, teachers, families and leadership through one friendly educational system.",
  keywords: ["inclusive school", "smart school system", "special education software", "IEP software", "parent school app", "school management portal"],
  authors: [{ name: "SCHOOLAK" }],
  icons: {
    icon: logoImage.src,
    shortcut: logoImage.src,
    apple: logoImage.src,
  },
  openGraph: {
    title: "SCHOOLAK | Inclusive Learning Platform",
    description: "A modern, premium and inclusive school platform connecting students, teachers, families and leadership.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
