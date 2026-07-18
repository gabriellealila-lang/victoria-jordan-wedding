import type { Metadata, Viewport } from "next";

// Polices auto-hébergées
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";

import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { Petals } from "@/components/ui/Petals";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victoria & Jordan | Invitation de mariage",
  description:
    "Découvrez l'invitation officielle du mariage de Victoria et Jordan.",
  applicationName: "Victoria & Jordan Wedding",
  openGraph: {
    title: "Victoria & Jordan | Invitation de mariage",
    description:
      "Découvrez l'invitation officielle du mariage de Victoria et Jordan.",
    locale: "fr_FR",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        {children}
        <MusicPlayer />
        <Petals />
      </body>
    </html>
  );
}