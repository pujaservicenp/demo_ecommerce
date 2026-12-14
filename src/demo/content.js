// Every piece of demo content. Replace or remove before launch (see REPLACE_BEFORE_LAUNCH.md).

const service = (id, slug, title, short_description) => ({ id, slug, title, short_description, description: short_description });

export const demoServices = [
  service(1, "flex-printing", "Flex Printing", "Banners for shops, events and offers, printed to your width and height."),
  service(2, "vinyl-sticker-printing", "Vinyl and Sticker Printing", "Labels, wall graphics and window films in any shape."),
  service(3, "sign-boards", "2D and 3D Sign Boards", "Flat boards and raised lettering for a bold shop front."),
  service(4, "led-sign-boards", "LED Sign Boards", "Lit signs that stay readable day and night."),
  service(5, "laser-cutting", "CO2 Laser Cutting", "Clean cuts and engraving on wood and acrylic."),
  service(6, "acp-acrylic-work", "ACP and Acrylic Work", "Cladding, name plates and reception signs."),
];

const review = (id, name, designation, comment) => ({ id, name, designation, comment, rating: 5, image: null });

export const demoStats = [
  { label: "Sample: projects finished", value: 1200, suffix: "+" },
  { label: "Sample: repeat customers", value: 350, suffix: "+" },
  { label: "Sample: years of work", value: 8, suffix: "" },
  { label: "Sample: print materials", value: 25, suffix: "" },
];

const PORTFOLIO = [
  ["Flex Printing Projects", "flex", "Opening banner", "Offer banner"],
  ["2D Sign Boards", "board2d", "Cafe board", "Office board"],
  ["3D Sign Boards", "board3d", "Raised gold letters", "Raised letters at night"],
  ["LED Sign Boards", "led", "Open sign", "Outline light sign"],
  ["Acrylic Work", "acrylic", "Clinic name plate", "Reception sign"],
  ["Laser Cutting Projects", "laser", "Engraved wood panel", "Cut pattern panel"],
  ["Sticker Printing Projects", "sticker", "Product labels", "Offer stickers"],
  ["Shop Signage and Branding", "shop", "Shop front", "Store fascia"],
];

// Same shape as the CMS "portfolio" page, so one parser serves both
export const demoPortfolioPage = {
  title: "Portfolio",
  description: PORTFOLIO.map(
    ([category, file, ...titles]) =>
      `<h2>${category}</h2>` +
      titles.map((title, i) => `<img src="/demo/${file}-${i + 1}.svg" alt="Sample: ${title}">`).join("")
  ).join(""),
};
