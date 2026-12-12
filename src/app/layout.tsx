import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Seaweed_Script } from "next/font/google";
import localFont from "next/font/local";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const kVictor = localFont({
  src: [
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-10Hairline.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-30Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-40Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-50Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-60Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-70Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/K Victor Trial/KVictorTrial-80Black.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-victor",
  display: "swap",
});

const vazirmatn = localFont({
  src: [
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

const seaweedScript = Seaweed_Script({
  weight: "400",
  variable: "--font-seaweed-script",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "PropPilot AI — Luxury Real Estate & AI Property Advisor in Bangladesh",
  description:
    "Discover curated luxury residences and commercial spaces across Dhaka, Chattogram, and Sylhet with 24/7 AI property guidance.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1412" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${kVictor.variable} ${seaweedScript.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
