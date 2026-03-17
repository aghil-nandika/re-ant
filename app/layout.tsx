import type { Metadata } from "next";
import "./globals.css";
import { ConfigProvider } from "antd";
import Script from "next/script";
import themeConfig from "./theme/themeConfig";
import AppLayout from "./components/AppLayout";
import "leaflet/dist/leaflet.css";

export const metadata: Metadata = {
  title: "Red Ant",
  description: "Discovery The Entire Network With Red Ant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin="" />
        <Script
          src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
          crossOrigin=""
          strategy="beforeInteractive"
        />
      </head>

      <body>
        <ConfigProvider theme={themeConfig}>
          <AppLayout>{children}</AppLayout>
        </ConfigProvider>
      </body>
    </html>
  );
}