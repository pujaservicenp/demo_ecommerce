import { paths } from "@/routes/paths";

import { Iconify } from "@/components/iconify";

export const mobileNavData = [
  {
    title: "Home",
    path: paths.home,
    icon: <Iconify width={22} icon="solar:home-2-bold-duotone" />,
  },
  {
    title: "Product",
    path: paths.product.root,
    icon: <Iconify width={22} icon="solar:bag-smile-bold" />,
  },
  {
    title: "Services",
    path: paths.service.root,
    icon: <Iconify width={22} icon="solar:printer-bold-duotone" />,
  },
  {
    title: "Custom Order",
    path: paths.customOrder,
    icon: <Iconify width={22} icon="solar:ruler-pen-bold-duotone" />,
  },
  {
    title: "Portfolio",
    path: paths.portfolio,
    icon: <Iconify width={22} icon="solar:gallery-bold-duotone" />,
  },
  {
    title: "Track Order",
    path: paths.trackOrder,
    icon: <Iconify width={22} icon="solar:delivery-bold-duotone" />,
  },
  {
    title: "About",
    path: paths.about,
    icon: <Iconify width={22} icon="solar:info-circle-bold" />,
  },
  {
    title: "Brands",
    path: paths.brand,
    icon: <Iconify width={22} icon="solar:tag-price-bold-duotone" />,
  },
  {
    title: "Cart",
    path: paths.cart,
    icon: <Iconify width={22} icon="solar:cart-large-minimalistic-bold-duotone" />,
  },
  {
    title: "Profile",
    path: paths.profile.root,
    icon: <Iconify width={22} icon="solar:user-id-bold" />,
  },
  {
    title: "Contact",
    path: paths.contact,
    icon: <Iconify width={22} icon="solar:phone-bold-duotone" />,
  },
  {
    title: "Upload Design",
    path: paths.uploadDesign,
    icon: <Iconify width={22} icon="solar:upload-bold-duotone" />,
  },
  {
    title: "My Orders",
    path: paths.order.root,
    icon: <Iconify width={22} icon="solar:box-bold-duotone" />,
  },
  {
    title: "FAQ",
    path: paths.faqs,
    icon: <Iconify width={22} icon="solar:question-circle-bold-duotone" />,
  },
  {
    title: "Return and Refund",
    path: paths.refund,
    icon: <Iconify width={22} icon="solar:refresh-circle-bold-duotone" />,
  },
  {
    title: "Privacy Policy",
    path: paths.policy,
    icon: <Iconify width={22} icon="solar:shield-check-bold-duotone" />,
  },
  {
    title: "Terms and Conditions",
    path: paths.terms,
    icon: <Iconify width={22} icon="solar:document-text-bold-duotone" />,
  },
  {
    title: "Wishlist",
    path: paths.wishlist,
    icon: <Iconify width={22} icon="solar:heart-bold-duotone" />,
  },
];
