"use client";

import { useState } from "react";

import { PageHero } from "@/components/page-hero";
import { Lightbox, useLightBox } from "@/components/lightbox";
import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";
import { useBrandColor } from "@/utils/use-brand-color";
import { htmlToPlainText } from "@/utils/html-text";
import { Skeleton } from "@/components/ui";
import { useGetHomeCommitments } from "@/api";

// ----------------------------------------------------------------------

export function PortfolioView() {
  const [category, setCategory] = useState("");
  const brandColor = useBrandColor();

  // The CMS "commitments" module holds the project photos, as on the Home page
  const { commitments, isLoading } = useGetHomeCommitments();
  const items = commitments
    .filter((item) => item.is_active !== 0 && item.featured_image)
    .map((item) => ({
      id: item.id,
      src: item.featured_image,
      title: item.title,
      description: htmlToPlainText(item.description || ""),
      category: item.category,
    }));

  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))];
  const visible = category ? items.filter((item) => item.category === category) : items;

  const slides = visible.map((item) => ({ src: item.src, title: item.title }));
  const lightbox = useLightBox(slides);

  return (
    <div className="container mx-auto px-3 pb-10">
      <PageHero eyebrow="Portfolio" title="Our work" description="Signage and printing we have made." />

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
                category === name ? "text-white" : "border-line bg-surface text-muted"
              }`}
            >
              {name || "All"}
            </button>
          ))}
        </div>
      )}

      {isLoading && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="aspect-square" />
          ))}
        </div>
      )}

      {!isLoading && !items.length && (
        <p className="py-12 text-center text-muted">Photos of our work are coming soon.</p>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item) => (
          <figure key={item.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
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
            <figcaption className="p-4">
              <h2 className="font-display font-bold text-ink">{item.title}</h2>
              {item.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{item.description}</p>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 text-center">
        <RouterLink
          href={paths.customOrder}
          className="inline-block rounded-full px-6 py-3 font-bold text-white"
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
