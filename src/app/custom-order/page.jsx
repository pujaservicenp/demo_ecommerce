import { CustomOrderView } from "@/sections/custom-order/custom-order-view";

// ----------------------------------------------------------------------

export const metadata = {
  title: "Custom Printing Order",
  description: "Send your size, material and design for flex, vinyl, stickers, laser cutting and sign boards.",
};

export default function Page() {
  return (
    <CustomOrderView
      heading="Custom printing order"
      intro="Tell us the size, material and quantity. We will reply with a quotation before any work starts."
    />
  );
}
