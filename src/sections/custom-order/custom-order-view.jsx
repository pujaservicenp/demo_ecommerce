"use client";

import { useEffect, useMemo, useState } from "react";

import { PageHero } from "@/components/page-hero";
import { FileDrop } from "@/components/ui";
import { useBrandColor } from "@/utils/use-brand-color";
import { useGetServiceData, sendServiceInquiry } from "@/api/service";
import { Iconify } from "@/components/iconify";
import { getErrorMessage } from "@/utils/error-message";
import { whatsappLink } from "@/utils/whatsapp";

import { UNITS, LIMITS, areaSqFt, validateRequest, buildRequestMessage } from "./request.mjs";

// ----------------------------------------------------------------------

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGES = 5;
const MAX_IMAGE_MB = 10;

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
      <span className="text-sm font-semibold text-ink">{label}</span>
      {/* The ring is on the wrapper because global.css removes the input's own focus style */}
      <span
        className={`flex rounded-xl border focus-within:ring-2 focus-within:ring-primary ${error ? "border-red-500" : "border-line"}`}
      >
        {children}
      </span>
      {error && <span className="text-sm text-red-600 dark:text-red-300">{error}</span>}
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
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState("");

  const previews = useMemo(() => images.map((file) => URL.createObjectURL(file)), [images]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const addImages = (files) => {
    const usable = files.filter((file) => IMAGE_TYPES.includes(file.type) && file.size <= MAX_IMAGE_MB * 1024 * 1024);
    const next = [...images, ...usable];

    setImageError(
      usable.length < files.length || next.length > MAX_IMAGES
        ? `Some files were left out. Add up to ${MAX_IMAGES} JPG, PNG or WebP images, ${MAX_IMAGE_MB} MB each.`
        : ""
    );
    setImages(next.slice(0, MAX_IMAGES));
    setStatus(null);
  };

  const removeImage = (index) => {
    setImages((current) => current.filter((_, i) => i !== index));
    setImageError("");
  };

  const requestMessage = () => {
    const names = images.map((file) => file.name).join(", ");
    return buildRequestMessage(values, service.title) + (names ? `\nDesign images: ${names}` : "");
  };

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

  const handleWhatsApp = async () => {
    if (!check(false)) return;

    // Phones can hand the images to WhatsApp through the share sheet. A wa.me link cannot carry files.
    const shared = { files: images, text: requestMessage() };
    if (images.length && window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.(shared)) {
      try {
        await navigator.share(shared);
        setStatus({ type: "success", text: "Choose WhatsApp, pick our chat and press send." });
        return;
      } catch (error) {
        if (error.name === "AbortError") return; // closed by the customer
      }
    }

    window.open(whatsappLink(requestMessage()), "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      text: images.length
        ? "WhatsApp is opening. Press send there, then attach your images in the same chat."
        : "WhatsApp is opening. Press send there, then attach your design file in the same chat.",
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
        message: requestMessage(),
        service: service.slug,
      });

      if (response?.success === false) throw response;

      setValues({ ...INITIAL });
      setImages([]);
      setStatus({
        type: "success",
        text: images.length
          ? "Request sent, but your images were not. Please send them to us on WhatsApp."
          : "Request sent. We will contact you with a quotation. If you have a design file, send it to us on WhatsApp.",
      });
    } catch (error) {
      setStatus({ type: "error", text: getErrorMessage(error) });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-3 pb-10">
      <PageHero eyebrow="Made to your size" title={heading} description={intro} />

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-line bg-surface p-5 md:p-8"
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
        <p className="-mt-3 text-sm text-muted">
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

        <div className="space-y-3">
          <FileDrop
            label="Add your design images"
            hint={`JPG, PNG or WebP. Up to ${MAX_IMAGES} images, ${MAX_IMAGE_MB} MB each.`}
            accept={IMAGE_TYPES.join(",")}
            onFiles={addImages}
          />
          {imageError && <p role="alert" className="text-sm text-red-600 dark:text-red-300">{imageError}</p>}

          {!!images.length && (
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {images.map((file, index) => (
                <li key={previews[index]} className="relative">
                  <img src={previews[index]} alt={file.name} className="aspect-square w-full rounded-2xl border border-line object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    aria-label={`Remove ${file.name}`}
                    className="absolute right-1 top-1 flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink"
                  >
                    <Iconify icon="mingcute:close-line" width={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className="flex gap-2 text-sm text-muted">
            <Iconify icon="solar:paperclip-bold" width={18} className="mt-0.5 shrink-0" />
            Images reach us through WhatsApp: a phone attaches them for you, on a computer you attach them in the
            chat. &quot;Send from website&quot; sends the details only. AI, CDR and PDF files can be sent in the chat too.
          </p>
        </div>

        {status && (
          <p
            role="status"
            className={`text-sm font-semibold ${status.type === "error" ? "text-red-600 dark:text-red-300" : "text-green-600 dark:text-green-300"}`}
          >
            {status.text}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-2 rounded-full bg-[#0f7a41] px-4 py-3 font-bold text-white"
          >
            <Iconify icon="mdi:whatsapp" width={22} />
            Send on WhatsApp
          </button>
          <button
            type="submit"
            disabled={isSending}
            className="rounded-full px-4 py-3 font-bold text-white disabled:opacity-60"
            style={{ backgroundColor: brandColor }}
          >
            {isSending ? "Sending..." : "Send from website"}
          </button>
        </div>
      </form>
    </div>
  );
}
