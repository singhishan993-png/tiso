import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { createEnquiry } from "@/lib/server-fns";
import { useEnquiry } from "./EnquiryContext";
import { packageOptions, websiteTypes, budgetOptions } from "./data";
import { cn } from "@/lib/utils";

const empty = {
  full_name: "",
  business_name: "",
  email: "",
  phone: "",
  website_type: "",
  package: "",
  budget: "",
  requirements: "",
};

const fieldClass =
  "w-full rounded-sm border border-border bg-[#0d0b09] px-3.5 py-3 text-[0.88rem] text-foreground placeholder:text-muted-foreground/60 transition focus:border-primary/60 focus:outline-none";
const labelClass = "mb-2 block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

function validate(values) {
  const errors = {};
  if (values.full_name.trim().length < 2) errors.full_name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a reachable phone or WhatsApp number.";
  if (!values.website_type) errors.website_type = "Please choose a website type.";
  if (!values.package) errors.package = "Please choose a preferred package.";
  if (values.requirements.trim().length < 10)
    errors.requirements = "Please tell us a little more about the project.";
  return errors;
}

export default function EnquiryForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { selection } = useEnquiry();
  const sendEnquiry = useServerFn(createEnquiry);

  useEffect(() => {
    if (!selection.nonce) return;
    setValues((prev) => ({
      ...prev,
      package: selection.package || prev.package,
      website_type: selection.websiteType || prev.website_type,
    }));
    setSubmitted(false);
  }, [selection.nonce, selection.package, selection.websiteType]);

  const update = (key) => (event) => {
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await sendEnquiry({ data: values });
      setSubmitted(true);
      setValues(empty);
    } catch (error) {
      setSubmitError(
        error?.message?.includes("validation")
          ? "Some details look incomplete. Please check the form and try again."
          : "We could not send your enquiry just now. Please try again, or email us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/30 bg-card p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary" aria-hidden />
        <h3 className="mt-5 font-heading text-2xl text-foreground">Enquiry received</h3>
        <p className="mx-auto mt-3 max-w-sm text-[0.88rem] leading-relaxed text-muted-foreground">
          Thank you — your project details are with our team. We will get back to you within one
          business day with next steps.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 inline-flex items-center gap-2 rounded-sm border border-primary/40 px-6 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-primary transition hover:bg-primary/10"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-primary/20 bg-card p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Project enquiry</p>
          <h3 className="mt-2 font-heading text-2xl text-foreground">Start your project</h3>
        </div>
        <span className="hidden text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground sm:block">
          Takes 2 minutes
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="full_name">Full name *</label>
          <input id="full_name" name="full_name" value={values.full_name} onChange={update("full_name")} className={cn(fieldClass, errors.full_name && "border-destructive")} placeholder="Your name" autoComplete="name" />
          {errors.full_name ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.full_name}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="business_name">Business name</label>
          <input id="business_name" name="business_name" value={values.business_name} onChange={update("business_name")} className={fieldClass} placeholder="Company or brand" autoComplete="organization" />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" value={values.email} onChange={update("email")} className={cn(fieldClass, errors.email && "border-destructive")} placeholder="you@company.com" autoComplete="email" />
          {errors.email ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.email}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Phone / WhatsApp *</label>
          <input id="phone" name="phone" value={values.phone} onChange={update("phone")} className={cn(fieldClass, errors.phone && "border-destructive")} placeholder="+91 98765 43210" autoComplete="tel" />
          {errors.phone ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.phone}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="website_type">Website type *</label>
          <select id="website_type" name="website_type" value={values.website_type} onChange={update("website_type")} className={cn(fieldClass, errors.website_type && "border-destructive")}>
            <option value="">Select a type</option>
            {websiteTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.website_type ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.website_type}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="package">Preferred package *</label>
          <select id="package" name="package" value={values.package} onChange={update("package")} className={cn(fieldClass, errors.package && "border-destructive")}>
            <option value="">Select a package</option>
            {packageOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.package ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.package}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="budget">Budget</label>
          <select id="budget" name="budget" value={values.budget} onChange={update("budget")} className={fieldClass}>
            <option value="">Select a budget range</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="requirements">Project requirements *</label>
          <textarea id="requirements" name="requirements" rows={4} value={values.requirements} onChange={update("requirements")} className={cn(fieldClass, "resize-y", errors.requirements && "border-destructive")} placeholder="What does the website need to do for your business? Pages, features, examples you like…" />
          {errors.requirements ? <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.requirements}</p> : null}
        </div>
      </div>

      {submitError ? (
        <p role="alert" className="mt-5 rounded-sm border border-destructive/40 bg-destructive/10 px-4 py-3 text-[0.78rem] text-destructive-foreground">
          {submitError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-[#e7cda3] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send enquiry <ArrowUpRight className="h-4 w-4" aria-hidden />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-[0.68rem] text-muted-foreground">
        Your details are only used to respond to this enquiry.
      </p>
    </form>
  );
}