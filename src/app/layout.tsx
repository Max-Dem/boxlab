import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Syne, Unbounded } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const onest = Onest({
  subsets: ["cyrillic", "latin"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BoxLab — дизайн- и 3D-студия",
    template: "%s — BoxLab",
  },
  description:
    "BoxLab — концепт-студия дизайна и 3D: айдентика, WebGL-сцены на процедурных шейдерах и motion-системы. Демонстрационное портфолио вымышленной студии.",
  applicationName: "BoxLab",
  authors: [{ name: "BoxLab" }],
  keywords: ["дизайн-студия", "3D", "WebGL", "Three.js", "GLSL", "айдентика", "motion", "BoxLab"],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "BoxLab",
    title: "BoxLab — дизайн- и 3D-студия",
    description:
      "Форма, которую хочется трогать: айдентика, WebGL-сцены и motion-системы концепт-студии BoxLab.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BoxLab — дизайн- и 3D-студия",
    description: "Концепт-студия дизайна и 3D: айдентика, WebGL-сцены, motion-системы.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070709",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${syne.variable} ${onest.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
