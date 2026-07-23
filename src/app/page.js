import HomePageClient from "./HomePageClient";

export const metadata = {
  metadataBase: new URL("https://devicepulse.ai"),

  title:
    "DevicePulse.AI | Enterprise IoT Device Monitoring & Remote Device Management Platform",

  description:
    "Monitor, manage, and secure thousands of IoT devices with DevicePulse.AI. Gain real-time device monitoring, remote diagnostics, predictive alerts, fleet health monitoring, OTA firmware updates, and enterprise IoT analytics from a single intelligent platform.",

  keywords: [
    // Primary
    "IoT Device Monitoring",
    "IoT Device Management",
    "Remote Device Management",
    "IoT Fleet Management",
    "Enterprise IoT Platform",

    // Secondary
    "Device Health Monitoring",
    "Connected Device Monitoring",
    "Industrial IoT",
    "IIoT Platform",
    "IoT Monitoring Dashboard",
    "IoT Analytics",
    "IoT Asset Monitoring",
    "Smart Device Monitoring",
    "Real-Time Device Monitoring",
    "Enterprise Device Management",

    // Features
    "Remote Diagnostics",
    "Predictive Alerts",
    "OTA Firmware Updates",
    "Device Performance Monitoring",
    "IoT Device Health",
    "IoT Device Analytics",
    "Predictive Maintenance",

    // Industries
    "Smart Manufacturing",
    "Manufacturing IoT",
    "Industrial Automation",
    "Factory Monitoring",
    "Production Monitoring",
    "Smart Agriculture",
    "Healthcare IoT",
    "Smart Cities",
    "Logistics Monitoring",

    // Long-tail
    "Best IoT Device Monitoring Platform",
    "Enterprise IoT Monitoring Software",
    "IoT Fleet Monitoring Solution",
    "Remote IoT Monitoring",
    "Cloud IoT Platform",
    "IoT Operations Platform"
  ],

  authors: [
    {
      name: "DevicePulse.AI",
      url: "https://devicepulse.ai",
    },
  ],

  creator: "DevicePulse.AI",

  publisher: "DevicePulse.AI",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://devicepulse.ai",
  },

  openGraph: {
    title:
      "Enterprise IoT Device Monitoring & Remote Device Management",

    description:
      "Monitor, manage and secure connected IoT devices with real-time monitoring, predictive alerts, OTA updates and enterprise fleet management.",

    url: "https://devicepulse.ai",

    siteName: "DevicePulse.AI",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/seo/devicepulse-og.jpg",
        width: 1200,
        height: 630,
        alt: "DevicePulse Enterprise IoT Monitoring Dashboard",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "DevicePulse.AI | Enterprise IoT Monitoring Platform",

    description:
      "Real-time IoT device monitoring, remote management, predictive alerts and fleet analytics.",

    images: ["/seo/devicepulse-twitter.jpg"],

    creator: "@DevicePulseAI",
  },

  category: "Technology",

  applicationName: "DevicePulse.AI",

  referrer: "origin-when-cross-origin",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function Home() {
  return <HomePageClient />;
}