import { CONFIG } from "@/global-config";

import { getAppName } from "@/api";
import { ServiceView } from "@/sections/service";

// ----------------------------------------------------------------------

export async function generateMetadata() {
  const { appName } = await getAppName();

  return {
    metadataBase: new URL("https://glowon.com.np"),
    title: `Our Services | ${appName}`,
    description:
      "Flex printing, signboards, 3D and light boards, stickers, number plates and Token of Love A4 photo frames. Request a quote or order online.",
    keywords: [
      "printing services",
      "signboard",
      "delivery",
      "customer support",
      "secure payments",
      appName,
    ],
    authors: [{ name: appName }],
    creator: appName,
    publisher: appName,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    // icons: {
    //   icon: "/api/favicon.ico",
    // },
    alternates: {
      canonical: "/service",
      languages: {
        "en-US": "/service",
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://glowon.com.np/service",
      title: `Our Services | ${appName}`,
      description:
        "Flex printing, signboards, 3D and light boards, stickers, number plates and Token of Love A4 photo frames. Request a quote or order online.",
      siteName: appName,
    },
  };
}

export default function ServicePage() {
  return <ServiceView />;
}
