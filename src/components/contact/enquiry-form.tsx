"use client";

import { useState, type FormEvent } from "react";

import {
  projectCategories,
  type ProjectListingItem,
} from "@/lib/site";

type FieldName =
  | "fullName"
  | "email"
  | "phone"
  | "enquiryType"
  | "project"
  | "message";

type FieldErrors = Partial<Record<FieldName, string>>;
type FeedbackState = "invalid" | "demo" | null;

const fieldOrder: FieldName[] = [
  "fullName",
  "email",
  "phone",
  "enquiryType",
  "project",
  "message",
];

const fieldLabels: Record<FieldName, string> = {
  fullName: "Full name",
  email: "Email",
  phone: "Phone number",
  enquiryType: "Enquiry type",
  project: "Interested project",
  message: "Message",
};

const fieldIds: Record<FieldName, string> = {
  fullName: "full-name",
  email: "email",
  phone: "phone",
  enquiryType: "enquiry-type",
  project: "interested-project",
  message: "message",
};

const enquiryTypes = [
  { value: "project", label: "Project information" },
  { value: "nri", label: "NRI enquiry" },
  { value: "general", label: "General enquiry" },
] as const;

function validateForm(
  formData: FormData,
  projects: readonly ProjectListingItem[],
): FieldErrors {
  const errors: FieldErrors = {};
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const enquiryType = String(formData.get("enquiryType") ?? "");
  const project = String(formData.get("project") ?? "");
  const message = String(formData.get("message") ?? "").trim();

  if (fullName.length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const normalizedPhone = phone.replace(/[\s().-]/g, "");
  const phoneDigitCount = normalizedPhone.replace(/\D/g, "").length;

  if (!/^\+?\d+$/.test(normalizedPhone) || phoneDigitCount < 7 || phoneDigitCount > 15) {
    errors.phone =
      "Enter a phone number with 7–15 digits, including your country code.";
  }

  if (!enquiryTypes.some((type) => type.value === enquiryType)) {
    errors.enquiryType = "Choose an enquiry type.";
  }

  const projectIsKnown =
    project === "not-sure" || projects.some((item) => item.id === project);

  if (!projectIsKnown) {
    errors.project = "Choose a project or select “Not sure yet”.";
  }

  if (!message) {
    errors.message = "Add a short message.";
  } else if (message.length > 1500) {
    errors.message = "Keep your message to 1,500 characters or fewer.";
  }

  return errors;
}

function RequiredLabel({ children }: { children: string }) {
  return (
    <>
      {children} <span aria-hidden="true" className="text-bronze">*</span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  return children ? (
    <p className="mt-2 text-sm leading-6 text-red-800" id={id}>
      {children}
    </p>
  ) : null;
}

export function EnquiryForm({
  projects,
}: {
  projects: readonly ProjectListingItem[];
}) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<FeedbackState>(null);

  function clearFieldFeedback(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
    setFeedback(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(new FormData(event.currentTarget), projects);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback("invalid");
      const firstInvalidField = fieldOrder.find(
        (field) => nextErrors[field],
      );

      if (firstInvalidField) {
        document.getElementById(fieldIds[firstInvalidField])?.focus();
      }

      return;
    }

    setFeedback("demo");
  }

  const inputClassName =
    "mt-2 min-h-12 w-full border border-navy/20 bg-ivory px-4 py-3 text-base leading-6 text-navy outline-none transition-colors placeholder:text-charcoal/40 focus:border-gold";

  return (
    <form
      className="border border-navy/10 bg-white p-5 shadow-[0_24px_70px_-48px_rgba(23,38,56,0.5)] sm:p-8 lg:p-10"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="mb-6 border-b border-navy/10 pb-5">
        <p className="text-sm leading-7 text-charcoal/70">
          All fields marked <span className="text-bronze">*</span> are required.
          Entries are validated in this browser only.
        </p>
        <p className="mt-2 text-xs leading-6 text-charcoal/55">
          This is a frontend demonstration. Nothing is sent to a server or
          stored by this page.
        </p>
      </div>

      {feedback === "invalid" ? (
        <div
          aria-live="assertive"
          className="mb-6 border border-red-800/25 bg-red-50 p-4 text-sm text-red-900"
          role="alert"
        >
          <p className="font-medium">
            Please review the highlighted fields. No enquiry has been sent.
          </p>
          <ul className="mt-2 list-inside list-disc">
            {fieldOrder.map((field) =>
              errors[field] ? (
                <li key={field}>
                  {fieldLabels[field]}: {errors[field]}
                </li>
              ) : null,
            )}
          </ul>
        </div>
      ) : null}

      {feedback === "demo" ? (
        <div
          aria-live="polite"
          className="mb-6 border border-gold/70 bg-ivory p-4 text-sm leading-7 text-navy"
          role="status"
        >
          <p className="font-medium">Form validation complete.</p>
          <p>
            This was a frontend-only demonstration. Your enquiry was not
            transmitted or saved.
          </p>
        </div>
      ) : null}

      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div>
          <label
            className="text-sm font-medium text-navy"
            htmlFor="full-name"
          >
            <RequiredLabel>Full name</RequiredLabel>
          </label>
          <input
            aria-describedby={errors.fullName ? "full-name-error" : undefined}
            aria-invalid={Boolean(errors.fullName)}
            autoComplete="name"
            className={inputClassName}
            id="full-name"
            maxLength={100}
            name="fullName"
            onChange={() => clearFieldFeedback("fullName")}
            required
            type="text"
          />
          <FieldError id="full-name-error">{errors.fullName}</FieldError>
        </div>

        <div>
          <label className="text-sm font-medium text-navy" htmlFor="email">
            <RequiredLabel>Email</RequiredLabel>
          </label>
          <input
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className={inputClassName}
            id="email"
            maxLength={254}
            name="email"
            onChange={() => clearFieldFeedback("email")}
            required
            type="email"
          />
          <FieldError id="email-error">{errors.email}</FieldError>
        </div>

        <div>
          <label className="text-sm font-medium text-navy" htmlFor="phone">
            <RequiredLabel>Phone number</RequiredLabel>
          </label>
          <input
            aria-describedby={
              errors.phone ? "phone-hint phone-error" : "phone-hint"
            }
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
            className={inputClassName}
            id="phone"
            inputMode="tel"
            maxLength={32}
            name="phone"
            onChange={() => clearFieldFeedback("phone")}
            placeholder="+country code and number"
            required
            type="tel"
          />
          <p className="mt-2 text-xs leading-5 text-charcoal/55" id="phone-hint">
            Include a country code. Spaces, parentheses, hyphens and a leading
            plus are accepted.
          </p>
          <FieldError id="phone-error">{errors.phone}</FieldError>
        </div>

        <div>
          <label
            className="text-sm font-medium text-navy"
            htmlFor="enquiry-type"
          >
            <RequiredLabel>Enquiry type</RequiredLabel>
          </label>
          <select
            aria-describedby={
              errors.enquiryType ? "enquiry-type-error" : undefined
            }
            aria-invalid={Boolean(errors.enquiryType)}
            className={inputClassName}
            defaultValue=""
            id="enquiry-type"
            name="enquiryType"
            onChange={() => clearFieldFeedback("enquiryType")}
            required
          >
            <option disabled value="">
              Choose an enquiry type
            </option>
            {enquiryTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <FieldError id="enquiry-type-error">
            {errors.enquiryType}
          </FieldError>
        </div>

        <div className="sm:col-span-2">
          <label
            className="text-sm font-medium text-navy"
            htmlFor="interested-project"
          >
            <RequiredLabel>Interested project</RequiredLabel>
          </label>
          <select
            aria-describedby={
              errors.project ? "project-hint project-error" : "project-hint"
            }
            aria-invalid={Boolean(errors.project)}
            className={inputClassName}
            defaultValue=""
            id="interested-project"
            name="project"
            onChange={() => clearFieldFeedback("project")}
            required
          >
            <option disabled value="">
              Choose a project
            </option>
            <option value="not-sure">Not sure yet</option>
            {projectCategories.map((category) => (
              <optgroup key={category.slug} label={category.title}>
                {projects
                  .filter(
                    (project) => project.category === category.slug,
                  )
                  .map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                      {project.location ? ` — ${project.location}` : ""}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <p className="mt-2 text-xs leading-5 text-charcoal/55" id="project-hint">
            Select “Not sure yet” if you are still exploring.
          </p>
          <FieldError id="project-error">{errors.project}</FieldError>
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-navy" htmlFor="message">
            <RequiredLabel>Message</RequiredLabel>
          </label>
          <textarea
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={Boolean(errors.message)}
            className={`${inputClassName} min-h-36 resize-y`}
            id="message"
            maxLength={1500}
            name="message"
            onChange={() => clearFieldFeedback("message")}
            required
            rows={5}
          />
          <FieldError id="message-error">{errors.message}</FieldError>
        </div>
      </div>

      <button
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center border border-navy bg-navy px-6 text-[0.64rem] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy sm:w-auto"
        type="submit"
      >
        Submit enquiry (demo only)
      </button>
    </form>
  );
}
