"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { branches } from "@/data/branches";
import { roomTypes } from "@/data/rooms";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(16, "Enter a valid phone number")
    .regex(/^[\d\s+()-]+$/, "Invalid phone format")
    .refine((v) => v.replace(/\D/g, "").length >= 10, {
      message: "Enter at least 10 digits",
    }),
  branchSlug: z.string().min(1, "Select a branch"),
  roomType: z.string().min(1, "Select a room type"),
  moveInDate: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().max(1000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please accept the privacy notice",
  }),
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

const inputClass =
  "w-full rounded-xl border border-primary/15 bg-white px-4 py-2.5 text-charcoal placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export function EnquiryForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      branchSlug: branches[0]?.slug ?? "",
      roomType: roomTypes[0]?.id ?? "",
      website: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    if (data.website) return;

    if (siteConfig.features.enquiryBackendEnabled) {
      try {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          setError("root", {
            message:
              (body as { error?: string }).error ??
              "Unable to submit. Please try WhatsApp.",
          });
          return;
        }
        router.push("/enquiry?submitted=1");
        return;
      } catch {
        setError("root", { message: "Network error. Please use WhatsApp." });
        return;
      }
    }

    const branch = branches.find((b) => b.slug === data.branchSlug);
    const room = roomTypes.find((r) => r.id === data.roomType);
    const lines = [
      "Hello Sara Girls PG, I would like to enquire about accommodation.",
      "",
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Branch: ${branch?.name ?? data.branchSlug}`,
      `Room type: ${room?.title ?? data.roomType}`,
      data.moveInDate ? `Move-in date: ${data.moveInDate}` : null,
      data.budget ? `Budget: ${data.budget}` : null,
      data.message ? `Message: ${data.message}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      {!siteConfig.features.enquiryBackendEnabled && (
        <p className="rounded-xl bg-cream px-4 py-3 text-sm text-muted">
          Submitting opens WhatsApp with your details prefilled — nothing is sent
          automatically until you send the message in WhatsApp.
        </p>
      )}

      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" autoComplete="off" {...register("website")} />
      </div>

      <Field
        label="Full name"
        htmlFor="fullName"
        error={errors.fullName?.message}
        required
      >
        <input
          id="fullName"
          className={inputClass}
          autoComplete="name"
          {...register("fullName")}
        />
      </Field>

      <Field
        label="Phone number"
        htmlFor="phone"
        error={errors.phone?.message}
        required
      >
        <input
          id="phone"
          type="tel"
          className={inputClass}
          autoComplete="tel"
          {...register("phone")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Preferred branch"
          htmlFor="branchSlug"
          error={errors.branchSlug?.message}
          required
        >
          <select id="branchSlug" className={inputClass} {...register("branchSlug")}>
            {branches.map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Room-sharing preference"
          htmlFor="roomType"
          error={errors.roomType?.message}
          required
        >
          <select id="roomType" className={inputClass} {...register("roomType")}>
            {roomTypes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Expected move-in date"
          htmlFor="moveInDate"
          error={errors.moveInDate?.message}
        >
          <input
            id="moveInDate"
            type="date"
            className={inputClass}
            {...register("moveInDate")}
          />
        </Field>
        <Field
          label="Approximate monthly budget"
          htmlFor="budget"
          error={errors.budget?.message}
        >
          <input
            id="budget"
            className={inputClass}
            placeholder="e.g. ₹8,000 – ₹10,000"
            {...register("budget")}
          />
        </Field>
      </div>

      <Field
        label="Additional message"
        htmlFor="message"
        error={errors.message?.message}
      >
        <textarea
          id="message"
          rows={4}
          className={cn(inputClass, "resize-y")}
          {...register("message")}
        />
      </Field>

      <div>
        <label htmlFor="consent" className="flex gap-3 text-sm text-muted">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-primary/30 text-primary focus:ring-primary"
            {...register("consent")}
          />
          <span>
            I agree to be contacted regarding my enquiry. See our{" "}
            <a href="/privacy-policy" className="text-primary underline">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent?.message && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      {errors.root?.message && (
        <p className="text-sm text-red-600" role="alert">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
        {siteConfig.features.enquiryBackendEnabled
          ? "Submit enquiry"
          : "Continue on WhatsApp"}
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-charcoal"
      >
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}