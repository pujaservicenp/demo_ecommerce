"use client";

import { useState } from "react";

import { useBrandColor } from "@/utils/use-brand-color";
import { useGetServiceData, sendServiceInquiry } from "@/api/service";
import { Iconify } from "@/components/iconify";
import { getErrorMessage } from "@/utils/error-message";
import { whatsappLink } from "@/utils/whatsapp";

import { UNITS, LIMITS, areaSqFt, validateRequest, buildRequestMessage } from "./request.mjs";

// ----------------------------------------------------------------------

const OTHER = { slug: "custom-order", title: "Something else" };

const INITIAL = {
  service: "",
  width: "",
  height: "",
  unit: "ft",
  material: "",
  quantity: "1",
  hasDesign: "yes",
  instructions: "",
  name: "",
  phone: "",
  email: "",
};

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-semibold text-gray-800">{label}</span>
      {/* The ring is on the wrapper because global.css removes the input's own focus style */}
      <span
        className={`flex rounded-xl border focus-within:ring-2 focus-within:ring-blue-500 ${error ? "border-red-500" : "border-gray-300"}`}
      >
        {children}
      </span>
      {error && <span className="text-sm text-red-600">{error}</span>}
    </label>
  );
}

const CONTROL = "w-full min-w-0 rounded-xl bg-transparent px-4 py-3 text-base outline-none";

export function CustomOrderView({ heading, intro }) {
  const { serviceData, isLoading } = useGetServiceData();

  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const services = [...serviceData, OTHER];
  const service = services.find((item) => item.slug === values.service);
  const area = areaSqFt(values.width, values.height, values.unit);
  const brandColor = useBrandColor();

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (event) => {
      setValues((current) => ({ ...current, [name]: event.target.value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
      setStatus(null);
    },
    "aria-invalid": Boolean(errors[name]),
    className: CONTROL,
  });

  const check = (requireEmail) => {
    const found = validateRequest({ ...values, service: service?.slug }, { requireEmail });
    setErrors(found);
    const valid = !Object.keys(found).length;
    setStatus(valid ? null : { type: "error", text: "Please check the highlighted fields." });
    return valid;
  };

  const handleWhatsApp = () => {
    if (!check(false)) return;

    window.open(whatsappLink(buildRequestMessage(values, service.title)), "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      text: "WhatsApp is opening. Press send there, then attach your design file in the same chat.",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!check(true)) return;

    setIsSending(true);

    try {
      const response = await sendServiceInquiry({
        full_name: values.name.trim(),
        email: values.email.trim(),
        phone_number: values.phone.trim(),
        subject: `Custom order: ${service.title}`.slice(0, 200),
        message: buildRequestMessage(values, service.title),
        service: service.slug,
      });

      if (response?.success === false) throw response;

      setValues({ ...INITIAL });
      setStatus({
        type: "success",
        text: "Request sent. We will contact you with a quotation. If you have a design file, send it to us on WhatsApp.",
      });
    } catch (error) {
      setStatus({ type: "error", text: getErrorMessage(error) });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="smoke-bg container mx-auto max-w-3xl px-3 py-6 md:py-10">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{heading}</h1>
        <p className="mx-auto mt-2 max-w-xl text-gray-600">{intro}</p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-gray-200 bg-white p-5 md:p-8"
      >
        <Field label="Service" error={errors.service}>
          <select {...bind("service")}>
            <option value="">{isLoading ? "Loading services..." : "Choose a service"}</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-3 gap-3">
          <Field label="Width" error={errors.width}>
            <input type="number" inputMode="decimal" min="0" step="any" {...bind("width")} />
          </Field>
          <Field label="Height" error={errors.height}>
            <input type="number" inputMode="decimal" min="0" step="any" {...bind("height")} />
          </Field>
          <Field label="Unit">
            <select {...bind("unit")}>
              {Object.entries(UNITS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <p className="-mt-3 text-sm text-gray-500">
          {area ? `Area: ${area} sq ft each.` : "Leave the size empty if it does not apply or you are not sure."}
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Material (if you know it)">
            <input type="text" maxLength={LIMITS.material} {...bind("material")} />
          </Field>
          <Field label="Quantity" error={errors.quantity}>
            <input type="number" inputMode="numeric" min="1" step="1" {...bind("quantity")} />
          </Field>
        </div>

        <Field label="Your design">
          <select {...bind("hasDesign")}>
            <option value="yes">I have a design file (JPG, PNG, PDF, AI, CDR)</option>
            <option value="no">I need help with the design</option>
          </select>
        </Field>

        <Field label="Special instructions">
          <textarea rows={4} maxLength={LIMITS.instructions} {...bind("instructions")} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" error={errors.name}>
            <input type="text" autoComplete="name" maxLength={100} {...bind("name")} />
          </Field>
          <Field label="Phone" error={errors.phone}>
            <input type="tel" autoComplete="tel" maxLength={20} {...bind("phone")} />
          </Field>
        </div>
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" maxLength={100} {...bind("email")} />
        </Field>

        <p className="flex gap-2 rounded-xl border border-dashed border-gray-300 p-3 text-sm text-gray-600">
          <Iconify icon="solar:paperclip-bold" width={18} className="mt-0.5 shrink-0" />
          Files cannot be uploaded on this website yet. Send your request on WhatsApp and attach the file in
          the chat (send it as a document to keep full quality).
        </p>

        {status && (
          <p
            role="status"
            className={`text-sm font-semibold ${status.type === "error" ? "text-red-600" : "text-green-600"}`}
          >
            {status.text}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#128C4B] px-4 py-3 font-bold text-white"
          >
            <Iconify icon="mdi:whatsapp" width={22} />
            Send on WhatsApp
          </button>
          <button
            type="submit"
            disabled={isSending}
            className="rounded-xl px-4 py-3 font-bold text-white disabled:opacity-60"
            style={{ backgroundColor: brandColor }}
          >
            {isSending ? "Sending..." : "Send from website"}
          </button>
        </div>
      </form>
    </div>
  );
}
