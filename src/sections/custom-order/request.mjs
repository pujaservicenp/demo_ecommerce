// Turns the custom order form into the text that staff receive

export const UNITS = { ft: "feet", in: "inches", cm: "cm" };

// The inquiry endpoint takes 1000 characters, so long free text is capped
export const LIMITS = { material: 100, instructions: 500 };

const SQFT_PER_UNIT = { ft: 1, in: 1 / 144, cm: 1 / 929.0304 };

const clean = (value) => String(value ?? "").trim();

export function areaSqFt(width, height, unit) {
  const area = Number(width) * Number(height) * (SQFT_PER_UNIT[unit] ?? NaN);

  return Number.isFinite(area) && area > 0 ? Math.round(area * 100) / 100 : null;
}

export function validateRequest(values, { requireEmail }) {
  const errors = {};
  const width = clean(values.width);
  const height = clean(values.height);
  const quantity = Number(values.quantity);
  const email = clean(values.email);

  if (!clean(values.service)) errors.service = "Choose a service";
  if (width && !(Number(width) > 0)) errors.width = "Enter a number above 0";
  if (height && !(Number(height) > 0)) errors.height = "Enter a number above 0";
  if (!width !== !height) errors[width ? "height" : "width"] = "Enter both sides";
  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Enter 1 or more";
  if (clean(values.name).length < 2) errors.name = "Enter your name";
  if (clean(values.phone).replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit number";

  if (requireEmail && !email) errors.email = "Email is needed to send from the website";
  else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check the email address";

  return errors;
}

export function buildRequestMessage(values, serviceTitle) {
  const area = areaSqFt(values.width, values.height, values.unit);
  const material = clean(values.material).slice(0, LIMITS.material);
  const instructions = clean(values.instructions).slice(0, LIMITS.instructions);

  return [
    `Custom order request: ${serviceTitle}`,
    clean(values.width) &&
      `Size: ${clean(values.width)} x ${clean(values.height)} ${UNITS[values.unit]}${area ? ` (${area} sq ft each)` : ""}`,
    `Material: ${material || "Please advise"}`,
    `Quantity: ${clean(values.quantity)}`,
    values.hasDesign === "yes" ? "Design: I have a file" : "Design: I need help with the design",
    instructions && `Instructions: ${instructions}`,
    `Name: ${clean(values.name)}`,
    `Phone: ${clean(values.phone)}`,
  ]
    .filter(Boolean)
    .join("\n");
}
