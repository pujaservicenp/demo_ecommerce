import { HomeFaq } from "@/sections/home/home-faq";

// ----------------------------------------------------------------------

export const metadata = {
  title: "FAQ",
  description: "Common questions about ordering, design files, delivery and payment.",
};

export default function Page() {
  return (
    <div className="container mx-auto px-2 py-4">
      <h1 className="sr-only">Frequently asked questions</h1>
      <HomeFaq />
    </div>
  );
}
