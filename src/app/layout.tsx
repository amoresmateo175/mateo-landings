import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mateo's LandingPages | High-Converting Landing Pages",
  description:
    "We design and optimize landing pages that convert visitors into customers. Improve your ROI with our expert CRO strategies.",
  keywords: ["landing pages", "CRO", "conversion optimization"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}