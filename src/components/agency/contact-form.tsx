import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { agencyConfig, buildWhatsAppUrl } from "@/lib/agency-config";

const SERVICE_OPTIONS = [
  "Branding & creative design",
  "Video & motion",
  "Publishing & digital design",
  "Digital marketing & SEO",
  "Website & app development",
  "Software, CRM & technology",
] as const;

const BUDGET_OPTIONS = [
  "Under ₹50,000 / Starter",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+ / Enterprise",
  "Not sure yet — help me scope",
] as const;

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number looks too long.")
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces, parentheses, hyphens or + only."),
  company: z.string().trim().max(100, "Company name is too long."),
  service: z.string().trim().min(1, "Please select a service."),
  budget: z.string().trim().min(1, "Please select an estimated budget."),
  details: z
    .string()
    .trim()
    .min(15, "Please share a brief overview of your project (at least 15 characters).")
    .max(2000, "Project details must be 2000 characters or fewer."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const LEADS_STORAGE_KEY = "northstar-frontend-leads";

function saveLeadLocally(values: ContactFormValues) {
  if (typeof window === "undefined") return;
  const existingRaw = window.localStorage.getItem(LEADS_STORAGE_KEY);
  const parsed = existingRaw ? (JSON.parse(existingRaw) as Array<Record<string, unknown>>) : [];
  const next = [
    {
      id: `lead-${Date.now()}`,
      ...values,
      submittedAt: new Date().toISOString(),
    },
    ...(Array.isArray(parsed) ? parsed : []),
  ].slice(0, 50);
  window.localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(next));
}

function mapHintToService(hint?: string): string {
  if (!hint) return "";
  const lower = hint.toLowerCase();
  if (lower.includes("brand") || lower.includes("ui/ux")) return "Branding & creative design";
  if (lower.includes("video") || lower.includes("motion")) return "Video & motion";
  if (lower.includes("publish") || lower.includes("editorial")) return "Publishing & digital design";
  if (lower.includes("marketing") || lower.includes("seo")) return "Digital marketing & SEO";
  if (lower.includes("web") || lower.includes("app")) return "Website & app development";
  if (lower.includes("software") || lower.includes("crm")) return "Software, CRM & technology";
  return "";
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [lastSubmitted, setLastSubmitted] = useState<ContactFormValues | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      budget: "",
      details: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = form;

  const selectedService = watch("service");
  const selectedBudget = watch("budget");

  useEffect(() => {
    const handleContactTrigger = (event: Event) => {
      const customEvent = event as CustomEvent<{ service?: string; budget?: string } | undefined>;
      const mappedService = mapHintToService(customEvent.detail?.service);
      if (mappedService) {
        setValue("service", mappedService, { shouldValidate: true });
      }
      if (customEvent.detail?.budget) {
        setValue("budget", customEvent.detail.budget, { shouldValidate: true });
      }
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    };

    window.addEventListener("northstar:contact", handleContactTrigger);
    return () => window.removeEventListener("northstar:contact", handleContactTrigger);
  }, [setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("submitting");
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 550));
      saveLeadLocally(values);
      setLastSubmitted(values);
      setSubmitState("success");
      toast.success("Project inquiry received", {
        description: "Your brief is saved. You can also continue directly on WhatsApp.",
      });
      reset();
    } catch {
      setSubmitState("error");
      toast.error("Could not save inquiry", {
        description: "Please review your inputs or reach out via WhatsApp.",
      });
    }
  };

  const nameRegister = register("name");

  return (
    <section className="contact-band" id="contact" ref={sectionRef}>
      <div className="section-inner contact-layout">
        <div data-reveal>
          <span className="section-kicker">A good place to begin</span>
          <h2 className="section-heading">
            Have an idea? <em>Let’s make it happen.</em>
          </h2>
          <p className="section-intro">
            Tell us what you are planning. Share your goals, timeline and scope—let’s build something
            meaningful together.
          </p>

          <div className="contact-meta-list">
            <div className="contact-meta-item">
              <Mail aria-hidden="true" size={16} />
              <a href={`mailto:${agencyConfig.contactEmail}`} className="hover:text-primary">
                {agencyConfig.contactEmail}
              </a>
            </div>
            <div className="contact-meta-item">
              <MapPin aria-hidden="true" size={16} />
              <span>Delhi · Noida · Gurugram · Ghaziabad · Greater Noida</span>
            </div>
            <div className="contact-meta-item">
              <MessageCircle aria-hidden="true" size={16} />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                Chat directly on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-panel" data-reveal>
          {submitState === "success" && lastSubmitted ? (
            <div className="space-y-5 py-4" role="status" aria-live="polite">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-primary/15 text-primary">
                <CheckCircle2 aria-hidden="true" size={22} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium">
                  Thanks, {lastSubmitted.name}. Your brief is ready.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  We have captured your inquiry for <strong>{lastSubmitted.service}</strong> (
                  {lastSubmitted.budget}). You can send this summary directly via WhatsApp or submit
                  another project brief.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild className="button-primary">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Northstar Digital, I am ${lastSubmitted.name}${
                        lastSubmitted.company ? ` from ${lastSubmitted.company}` : ""
                      }. Interested in ${lastSubmitted.service} (${lastSubmitted.budget}). Brief: ${
                        lastSubmitted.details
                      }`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden="true" size={16} />
                    Send on WhatsApp
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="button-secondary"
                  onClick={() => setSubmitState("idle")}
                >
                  Send another inquiry
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="contact-form-grid">
                <div>
                  <Label htmlFor="contact-name">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    placeholder="Your full name"
                    className="mt-2"
                    aria-invalid={Boolean(errors.name)}
                    {...nameRegister}
                    ref={(el) => {
                      nameRegister.ref(el);
                      nameInputRef.current = el;
                    }}
                  />
                  {errors.name ? (
                    <p className="contact-field-error">{errors.name.message}</p>
                  ) : null}
                </div>

                <div>
                  <Label htmlFor="contact-email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    className="mt-2"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p className="contact-field-error">{errors.email.message}</p>
                  ) : null}
                </div>

                <div>
                  <Label htmlFor="contact-phone">
                    Phone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2"
                    aria-invalid={Boolean(errors.phone)}
                    {...register("phone")}
                  />
                  {errors.phone ? (
                    <p className="contact-field-error">{errors.phone.message}</p>
                  ) : null}
                </div>

                <div>
                  <Label htmlFor="contact-company">Company</Label>
                  <Input
                    id="contact-company"
                    placeholder="Company or organization (optional)"
                    className="mt-2"
                    aria-invalid={Boolean(errors.company)}
                    {...register("company")}
                  />
                  {errors.company ? (
                    <p className="contact-field-error">{errors.company.message}</p>
                  ) : null}
                </div>

                <div>
                  <Label htmlFor="contact-service">
                    Service <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={selectedService}
                    onValueChange={(value) => setValue("service", value, { shouldValidate: true })}
                  >
                    <SelectTrigger
                      id="contact-service"
                      className="mt-2"
                      aria-invalid={Boolean(errors.service)}
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_OPTIONS.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service ? (
                    <p className="contact-field-error">{errors.service.message}</p>
                  ) : null}
                </div>

                <div>
                  <Label htmlFor="contact-budget">
                    Estimated budget <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={selectedBudget}
                    onValueChange={(value) => setValue("budget", value, { shouldValidate: true })}
                  >
                    <SelectTrigger
                      id="contact-budget"
                      className="mt-2"
                      aria-invalid={Boolean(errors.budget)}
                    >
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      {BUDGET_OPTIONS.map((budget) => (
                        <SelectItem key={budget} value={budget}>
                          {budget}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.budget ? (
                    <p className="contact-field-error">{errors.budget.message}</p>
                  ) : null}
                </div>

                <div className="contact-form-full">
                  <Label htmlFor="contact-details">
                    Project details <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-details"
                    rows={4}
                    placeholder="Tell us about your goals, timeline and what you want to build..."
                    className="mt-2"
                    aria-invalid={Boolean(errors.details)}
                    {...register("details")}
                  />
                  {errors.details ? (
                    <p className="contact-field-error">{errors.details.message}</p>
                  ) : null}
                </div>
              </div>

              {submitState === "error" ? (
                <div
                  role="alert"
                  className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  Something went wrong while saving your brief. Please try again or reach out via
                  WhatsApp.
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-muted-foreground">
                  Clear scope &amp; transparent estimate before anything begins.
                </span>
                <Button
                  type="submit"
                  size="lg"
                  className="button-primary"
                  disabled={submitState === "submitting"}
                >
                  {submitState === "submitting" ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden="true" size={16} />
                      Sending brief...
                    </>
                  ) : (
                    <>
                      Start your project <Send aria-hidden="true" size={15} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
