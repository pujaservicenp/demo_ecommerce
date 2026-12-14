"use client";

// The footer's print-shop touches: a running strip of services, proof-sheet marks and a colour bar

import { paths } from "@/routes/paths";
import { RouterLink } from "@/routes/components";
import { useGetServiceData } from "@/api/service";

// ----------------------------------------------------------------------

export function ServiceTicker() {
  const { serviceData } = useGetServiceData();

  if (!serviceData.length) return null;

  // Each half has to be wider than the screen, or the loop shows a gap
  const items = Array.from({ length: Math.ceil(8 / serviceData.length) }, () => serviceData).flat();

  const half = (copy) => (
    <ul className="flex shrink-0 items-center" inert={copy} aria-hidden={copy || undefined}>
      {items.map((service, index) => (
        <li key={`${service.slug}-${index}`} className="flex items-center">
          <RouterLink
            href={paths.service.details(service.slug)}
            className="whitespace-nowrap px-6 font-display text-lg font-bold uppercase tracking-wide hover:opacity-70 md:text-2xl"
          >
            {service.title}
          </RouterLink>
          <span aria-hidden="true" className="text-lg opacity-60">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ticker overflow-hidden bg-primary py-4 text-on-primary">
      <div className="ticker-track flex w-max">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------

const CORNERS = [
  "-left-3 -top-3 border-l-2 border-t-2",
  "-right-3 -top-3 border-r-2 border-t-2",
  "-bottom-3 -left-3 border-b-2 border-l-2",
  "-bottom-3 -right-3 border-b-2 border-r-2",
];

// Printer's crop marks around whatever is inside
export function CropMarks({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {CORNERS.map((corner) => (
        <span key={corner} aria-hidden="true" className={`pointer-events-none absolute size-7 border-muted/60 ${corner}`} />
      ))}
      {children}
    </div>
  );
}

// Process inks first, then the shop's own colours. These are printer's swatches, so the inks are literal.
const SWATCHES = ["bg-[#00aeef]", "bg-[#ec008c]", "bg-[#fff200]", "bg-[#231f20]", "bg-primary", "bg-secondary", "bg-accent"];

export function ColorBar() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3">
      <svg viewBox="0 0 24 24" className="size-6 text-muted" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="6" />
        <path d="M12 1v22M1 12h22" />
      </svg>
      <div className="flex overflow-hidden rounded-sm border border-line">
        {SWATCHES.map((swatch) => (
          <span key={swatch} className={`h-3 w-6 hover:scale-y-150 md:w-9 ${swatch}`} />
        ))}
      </div>
    </div>
  );
}

// The shop name, large and outlined, closing the page
export function Wordmark({ name }) {
  if (!name) return null;

  return (
    <p
      aria-hidden="true"
      className="wordmark pointer-events-none select-none whitespace-nowrap text-center font-display font-extrabold leading-none tracking-tighter"
    >
      {name}
    </p>
  );
}
