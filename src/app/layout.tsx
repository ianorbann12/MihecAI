import type { Metadata } from "next";
import "./globals.css";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { FloatingElements } from "@/components/animations/FloatingElements";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";

export const metadata: Metadata = {
  title: "MihecAI - Interaktivni tutor za osnovno šolo",
  description:
    "Prijazen AI pomočnik za učenje za učence od 1. do 9. razreda osnovne šole.",
  openGraph: {
    title: "MihecAI - Interaktivni tutor za osnovno šolo",
    description:
      "Mihec je prijazen AI pomočnik, ki pomaga učencem od 1. do 9. razreda pri učenju.",
    type: "website",
    locale: "sl_SI",
  },
  appleWebApp: {
    capable: true,
    title: "MihecAI",
    statusBarStyle: "default",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover" as const,
  themeColor: "#6366f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sl" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <FloatingElements />
        <ServiceWorkerRegistrar />
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
