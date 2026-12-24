"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validations";
import { services } from "@/data/services";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const serviceGroups = [
  { label: "Websites & CRO", categories: ["websites-cro"] },
  { label: "SEO & Content", categories: ["seo-content"] },
  { label: "Paid Media", categories: ["paid-media"] },
  { label: "Social & Creative", categories: ["social-creative"] },
  { label: "Strategy & Analytics", categories: ["strategy-analytics"] },
] as const;

const budgetOptions = [
  { value: "<1k", label: "Under $1K" },
  { value: "1k-5k", label: "$1K – $5K" },
  { value: "5k-10k", label: "$5K – $10K" },
  { value: "10k+", label: "$10K+" },
] as const;

const planToService: Record<string, { service: string; label: string }> = {
  basic: { service: "media-buying", label: "Paid Media — Basic (20%)" },
  pro: { service: "media-buying", label: "Paid Media — Pro (15%)" },
  premium: { service: "media-buying", label: "Paid Media — Premium (10%)" },
  "seo-essential": { service: "seo", label: "SEO — Essential (৳25,000/mo)" },
  "seo-growth": { service: "seo", label: "SEO — Growth (৳45,000/mo)" },
  "seo-advanced": { service: "seo", label: "SEO — Ecommerce / Advanced (৳75,000/mo)" },
  "web-business": { service: "website-development", label: "Website — Business Website (৳45,000)" },
  "web-ecommerce": { service: "website-development", label: "Website — Ecommerce / Custom Store (৳85,000)" },
  "web-nextjs": { service: "website-development", label: "Website — Custom Next.js Site (৳120,000)" },
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [prefilledPlanLabel, setPrefilledPlanLabel] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  // Pre-select service/plan when arriving from /services cards or pricing packages
  useEffect(() => {
    const planParam = searchParams.get("plan")?.toLowerCase();
    const serviceParam = searchParams.get("service")?.toLowerCase();

    if (planParam && planToService[planParam]) {
      const mapped = planToService[planParam];
      setValue("service", mapped.service);
      setPrefilledPlanLabel(mapped.label);
    } else if (serviceParam && services.some((s) => s.slug === serviceParam)) {
      setValue("service", serviceParam);
      setPrefilledPlanLabel(null);
    }
  }, [searchParams, setValue]);

  async function onSubmit(data: ContactFormSchema) {
    setStatus("submitting");
    try {
      const payload: ContactFormSchema = {
        ...data,
        budget: selectedBudget || data.budget || undefined,
        message: prefilledPlanLabel
          ? `[Selected package: ${prefilledPlanLabel}]\n\n${data.message}`
          : data.message,
      };
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setSelectedBudget("");
      setPrefilledPlanLabel(null);
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-emerald-500/30 bg-[#101119]/90 p-8 sm:p-12 text-center backdrop-blur-md shadow-2xl">
        <div className="flex size-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="size-7" />
        </div>
        <h3 className="mt-5 text-xl sm:text-2xl font-display font-bold text-white">
          Message received
        </h3>
        <p className="mt-2 max-w-md text-sm sm:text-base text-muted-foreground">
          Thanks for reaching out. Expect a direct reply with practical next steps shortly.
        </p>
        <Button
          variant="outline"
          className="mt-7 rounded-full"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101119]/90 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
      {/* Subtle top indigo accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Project brief
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-display font-bold tracking-tight text-white">
            Tell me about your project
          </h2>
        </div>

        {prefilledPlanLabel && (
          <span className="inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">
            {prefilledPlanLabel}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Name
            </label>
            <Input
              id="name"
              className="mt-2 h-11 rounded-xl border-white/10 bg-background/70 transition-colors focus:border-primary/60"
              placeholder="Your name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-error">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Email
            </label>
            <Input
              id="email"
              type="email"
              className="mt-2 h-11 rounded-xl border-white/10 bg-background/70 transition-colors focus:border-primary/60"
              placeholder="you@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-error">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="company"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Company / Website <span className="normal-case font-sans font-normal opacity-75">(optional)</span>
            </label>
            <Input
              id="company"
              className="mt-2 h-11 rounded-xl border-white/10 bg-background/70 transition-colors focus:border-primary/60"
              placeholder="Company or URL"
              {...register("company")}
            />
          </div>

          <div>
            <label
              htmlFor="service"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Service needed
            </label>
            <Select
              id="service"
              className="mt-2 h-11 rounded-xl border-white/10 bg-background/70 transition-colors focus:border-primary/60"
              defaultValue=""
              {...register("service")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {services
                    .filter((service) =>
                      (group.categories as readonly string[]).includes(service.category)
                    )
                    .map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.shortTitle}
                      </option>
                    ))}
                </optgroup>
              ))}
              <option value="other">Something else</option>
            </Select>
          </div>
        </div>

        {/* Modern Pill Budget Selector */}
        <div>
          <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Estimated budget <span className="normal-case font-sans font-normal opacity-75">(optional)</span>
          </span>
          <div
            role="group"
            aria-label="Estimated budget"
            className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {budgetOptions.map((opt) => {
              const active = selectedBudget === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedBudget((prev) => (prev === opt.value ? "" : opt.value))
                  }
                  className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
                    active
                      ? "border-white bg-white text-black font-semibold shadow-sm"
                      : "border-white/10 bg-background/60 text-muted-foreground hover:border-white/30 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Project details
          </label>
          <Textarea
            id="message"
            className="mt-2 min-h-[140px] rounded-xl border-white/10 bg-background/70 transition-colors focus:border-primary/60"
            placeholder="Share your website, current traffic or ad setup, and what outcome you're aiming for..."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-error">
              {errors.message.message}
            </p>
          )}
        </div>

        {status === "error" && (
          <div className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error">
            Something went wrong sending your message. Please try again or email directly.
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative overflow-hidden inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/95 active:scale-[0.98] disabled:opacity-60 shadow-[0_8px_25px_rgba(255,255,255,0.2)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          {status === "submitting" ? (
            <>
              <Loader2 className="relative z-10 size-4 animate-spin" />
              <span className="relative z-10">Sending brief...</span>
            </>
          ) : (
            <>
              <span className="relative z-10">Send Message</span>
              <ArrowUpRight className="relative z-10 size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
