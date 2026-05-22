import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Metrics Watchdog — Alert When Key Metrics Drop",
  description: "Monitor your startup KPIs and get intelligent alerts when metrics deviate from expected patterns. Protect your MRR, churn, DAU, and conversion rates."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d729339a-8961-4ce9-b843-2f28db6994b2"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
