import { CustomOrderView } from "@/sections/custom-order/custom-order-view";

// ----------------------------------------------------------------------

export const metadata = {
  title: "Upload Your Design",
  description: "Send us your JPG, PNG, PDF, AI or CDR design and we will quote for printing it.",
};

export default function Page() {
  return (
    <CustomOrderView
      heading="Send us your design"
      intro="Fill in what you want made, then attach your file in WhatsApp. We check it and confirm the price with you."
    />
  );
}
