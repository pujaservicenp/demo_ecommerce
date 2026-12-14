"use client";

import { paths } from "@/routes/paths";
import { PageHero } from "@/components/page-hero";
import { Button, Card } from "@/components/ui";

// ----------------------------------------------------------------------

// Draft wording. The shop must confirm time limits and conditions before launch.
const SECTIONS = [
  {
    title: "Custom printed and made-to-order items",
    text: "Flex, vinyl, stickers, sign boards, acrylic, ACP, laser cut pieces and visiting cards are made for your order. They cannot be returned or refunded because of a change of mind once production has started.",
  },
  {
    title: "Damaged, faulty or wrong items",
    text: "If an item arrives damaged, has a production fault or does not match the confirmed order, contact us with your order number and clear photos. We check it and then offer a reprint, repair, replacement or refund.",
  },
  {
    title: "Check your design before approving",
    text: "Spelling, sizes, colours and layout are printed as approved. Colours on a screen can differ slightly from the printed result.",
  },
  {
    title: "Cancellations",
    text: "You can ask to cancel before production or dispatch. Work already done or material already cut may be charged.",
  },
  {
    title: "How refunds are paid",
    text: "Approved refunds are returned by the original payment method or by bank transfer. We will confirm the method and timing with you.",
  },
];

export function RefundPolicyView() {
  return (
    <>
      <PageHero eyebrow="Fair and clear" title="Return and Refund Policy" description="What happens if something is wrong with your order." />

      <div className="mx-auto w-full max-w-3xl space-y-4 px-4 pb-16">
        <p role="note" className="rounded-2xl border border-dashed border-accent px-4 py-3 text-sm font-semibold text-ink">
          Draft for client review. These terms are not final.
        </p>

        {SECTIONS.map((section) => (
          <Card key={section.title}>
            <h2 className="font-display text-xl font-bold text-ink">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{section.text}</p>
          </Card>
        ))}

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Button href={paths.contact}>Contact us</Button>
          <Button href={paths.trackOrder} variant="outline">Track an order</Button>
        </div>
      </div>
    </>
  );
}
