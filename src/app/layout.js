import "./globals.css";
import { Poppins } from "next/font/google";

export const metadata = {
  metadataBase: new URL("https://devicepulse.ai"),

  title: {
    default:
      "DevicePulse.AI | AI-Powered IoT Device Monitoring & Fleet Management Platform",
    template: "%s | DevicePulse.AI",
  },

  description:
    "Monitor, manage, and optimize your IoT devices with AI-powered analytics, predictive maintenance, remote diagnostics, and centralized fleet management.",

  applicationName: "DevicePulse.AI",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://devicepulse.ai",
  },

  openGraph: {
    title:
      "DevicePulse.AI | AI-Powered IoT Device Monitoring Platform",
    description:
      "Monitor, manage, and optimize IoT devices with AI-powered analytics and real-time monitoring.",
    url: "https://devicepulse.ai",
    siteName: "DevicePulse.AI",
    images: [
      {
        url: "/images/Home/logo2.png",
        width: 1200,
        height: 630,
        alt: "DevicePulse.AI Dashboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "DevicePulse.AI | AI-Powered IoT Device Monitoring Platform",
    description:
      "AI-powered IoT monitoring, analytics and fleet management.",
    images: ["/images/seo/devicepulse-og.jpg"],
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}