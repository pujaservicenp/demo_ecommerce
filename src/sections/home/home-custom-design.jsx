"use client";

import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";
import { Iconify } from "@/components/iconify";
import { useBrandColor } from "@/utils/use-brand-color";

// ----------------------------------------------------------------------

export function HomeCustomDesign() {
  const brandColor = useBrandColor();

  return (
    <section className="smoke-bg rounded-3xl border border-line px-4 py-8 text-center md:py-12">
      <h2 className="text-2xl font-bold text-ink md:text-3xl">Have your own design?</h2>
      <p className="mx-auto mt-2 max-w-xl text-muted">
        Send us the size, material and artwork. We will quote before we print.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <RouterLink
          href={paths.uploadDesign}
          className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-white"
          style={{ backgroundColor: brandColor }}
        >
          <Iconify icon="solar:upload-bold" width={20} />
          Send your design
        </RouterLink>
        <RouterLink
          href={paths.portfolio}
          className="inline-flex items-center rounded-xl border border-line bg-surface px-6 py-3 font-bold text-ink"
        >
          See our work
        </RouterLink>
      </div>
    </section>
  );
}
