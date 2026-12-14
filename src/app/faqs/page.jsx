import { HomeFaq } from "@/sections/home/home-faq";
import { PageHero } from "@/components/page-hero";

// ----------------------------------------------------------------------

export const metadata = {
  title: "FAQ",
  description: "Common questions about ordering, design files, delivery and payment.",
};

export default function Page() {
  return (
    <div className="container mx-auto px-2 py-4">
      <PageHero eyebrow="Help" title="Common questions" description="Ordering, design files, delivery and payment." />
      <HomeFaq />
    </div>
  );
}
