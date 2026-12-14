import { getPageDetails } from "@/api";
import { CONFIG } from "@/global-config";

import { PortfolioView } from "@/sections/portfolio/portfolio-view";
import { parsePortfolio } from "@/sections/portfolio/parse-portfolio.mjs";

// ----------------------------------------------------------------------

export const metadata = {
  title: "Portfolio",
  description: "Flex printing, sign boards, acrylic, laser cutting and sticker projects.",
};

// Picks up CMS edits without a new deployment
export const revalidate = 300;

export default async function Page() {
  const page = await getPageDetails("portfolio");

  return <PortfolioView items={parsePortfolio(page?.description, CONFIG.assetsDir)} />;
}
