"use client";

import { Iconify } from "@/components/iconify";
import { useColorMode } from "@/theme/theme-provider";

// ----------------------------------------------------------------------

const MODES = [
  { value: "light", label: "Light", icon: "solar:sun-bold-duotone" },
  { value: "dark", label: "Dark", icon: "solar:moon-bold-duotone" },
  { value: "system", label: "System", icon: "solar:monitor-bold-duotone" },
];

export function ThemeToggleButton() {
  const { mode, setMode } = useColorMode();

  const index = Math.max(0, MODES.findIndex((item) => item.value === mode));
  const current = MODES[index];
  const next = MODES[(index + 1) % MODES.length];
  const label = `Theme: ${current.label}. Switch to ${next.label}`;

  return (
    <button
      type="button"
      onClick={() => setMode(next.value)}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
    >
      <Iconify icon={current.icon} width={22} />
    </button>
  );
}
