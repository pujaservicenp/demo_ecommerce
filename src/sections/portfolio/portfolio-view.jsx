"use client";

import { useState } from "react";

import { Lightbox, useLightBox } from "@/components/lightbox";
import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";
import { useBrandColor } from "@/utils/use-brand-color";

// ----------------------------------------------------------------------

export function PortfolioView({ items }) {
  const [category, setCategory] = useState("");
  const brandColor = useBrandColor();

  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))];
  const visible = category ? items.filter((item) => item.category === category) : items;

  const slides = visible.map((item) => ({ src: item.src, title: item.title }));
  const lightbox = useLightBox(slides);

  return (
    <div className="smoke-bg container mx-auto px-3 py-6 md:py-10">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Our work</h1>
        <p className="mt-2 text-gray-600">Signage and printing we have made.</p>
      </div>

      {categories.length > 1 && (
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {["", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              style={category === name ? { backgroundColor: brandColor, borderColor: brandColor } : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                category === name ? "text-white" : "border-gray-300 bg-white text-gray-700"
              }`}
            >
              {name || "All"}
            </button>
          ))}
        </div>
      )}

      {!items.length && (
        <p className="py-12 text-center text-gray-600">Photos of our work are coming soon.</p>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <figure key={item.src} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <button
              type="button"
              onClick={() => lightbox.onOpen(item.src)}
              aria-label={`View ${item.title || item.category || "project"} full size`}
              className="block w-full cursor-zoom-in overflow-hidden"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="hover-zoom aspect-square w-full object-cover"
              />
            </button>
            {item.title && <figcaption className="p-3 text-sm text-gray-700">{item.title}</figcaption>}
          </figure>
        ))}
      </div>

      <div className="mt-8 text-center">
        <RouterLink
          href={paths.customOrder}
          className="inline-block rounded-xl px-6 py-3 font-bold text-white"
          style={{ backgroundColor: brandColor }}
        >
          Order something like this
        </RouterLink>
      </div>

      <Lightbox
        index={lightbox.selected}
        slides={slides}
        open={lightbox.open}
        close={lightbox.onClose}
        onGetCurrentIndex={(index) => lightbox.setSelected(index)}
      />
    </div>
  );
}
