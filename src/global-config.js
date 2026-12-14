import packageJson from "../package.json";

import { paths } from "./routes/paths";

// ----------------------------------------------------------------------

export const CONFIG = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "",

  appVersion: packageJson.version,

  // "demo" shows sample content (src/demo). Anything else uses only the live API.
  isDemo: process.env.NEXT_PUBLIC_DATA_SOURCE === "demo",

  whatsappNumber:
    process.env.NEXT_PUBLIC_DATA_SOURCE === "demo"
      ? "+9779800000000"
      : process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+9779802316667",

  serverUrl:
    process.env.NEXT_PUBLIC_SERVER_URL ??
    "https://venturekartapi.walkershive.com.np/api/frontend/",

  assetsDir:
    process.env.NEXT_PUBLIC_ASSETS_DIR ??
    "https://venturekartapi.walkershive.com.np/",

  vendorToken: "hAMF6A1y4i3ASZMjHVB7Ba0Y5mEpfpdQTD6W2V01k44ADVJ5SPtcf6UlVJMy",

  vendorId: process.env.NEXT_PUBLIC_VENDOR_ID ?? "1",

  // Store-specific redux-persist key so storefronts on the same origin don't share login/cart
  persistKey: `saurav-${process.env.NEXT_PUBLIC_VENDOR_ID ?? "1"}`,

  auth: {
    redirectPath: paths.home,
  },

  genericErrorMessage: "Oops! Something went wrong. Please try again.",

  pusher: {
    key: "c35c0621c3312fb4fe89",
    cluster: "ap2",
  },
};
