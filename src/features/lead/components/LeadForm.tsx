"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { clsx } from "clsx";
import { CircleCheck, Lock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useEffect, useId, useRef, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { textLinkStyles } from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { type SubmitLeadResult, submitLead } from "../actions";
import {
  CONTACT_METHODS,
  COUNTRIES,
  type Lead,
  type LeadField,
  type LeadInput,
  PROPERTY_FIELDS,
  PROPERTY_TYPES,
  TENANCY_STATUSES,
  isLeadErrorCode,
  leadSchema,
} from "../schema";
import { CheckboxField, SegmentedField, SelectField, TextAreaField, TextField } from "./fields";

const STEPS = ["property", "contact"] as const;
type Step = 0 | 1;

function defaultValues(locale: Locale): Partial<LeadInput> {
  return {
    country: locale === "nl" ? "NL" : "DE",
    postcode: "",
    houseNumber: "",
    propertyType: undefined,
    units: 1,
    tenancy: "full",
    name: "",
    email: "",
    phone: "",
    preferredContact: "phone",
    message: "",
    consent: false,
    website: "",
  };
}

type LeadFormProps = {
  /** `hero`: compact, with its own heading. `page`: full form under a page title. */
  variant?: "hero" | "page";
};

export function LeadForm({ variant = "page" }: LeadFormProps) {
  const t = useTranslations("leadForm");
  const locale = useLocale();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [step, setStep] = useState<Step>(0);
  const [result, setResult] = useState<SubmitLeadResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const focusAfterStepChange = useRef<LeadField | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setError,
    setFocus,
    reset,
    getValues,
    formState: { errors },
  } = useForm<LeadInput, unknown, Lead>({
    resolver: zodResolver(leadSchema),
    defaultValues: defaultValues(locale),
    mode: "onTouched",
  });

  // Move focus once the new step is visible (hidden inputs cannot take focus).
  useEffect(() => {
    if (focusAfterStepChange.current) {
      setFocus(focusAfterStepChange.current);
      focusAfterStepChange.current = null;
    }
  }, [step, setFocus]);

  useEffect(() => {
    if (result?.ok) successRef.current?.focus();
  }, [result]);

  const goToStep = (next: Step, focus: LeadField) => {
    focusAfterStepChange.current = focus;
    setStep(next);
  };

  const handleContinue = async () => {
    const valid = await trigger(PROPERTY_FIELDS, { shouldFocus: true });
    if (valid) goToStep(1, "name");
  };

  const sendLead = (values: Lead) => {
    setResult(null);
    startTransition(async () => {
      const response = await submitLead(values, locale).catch((): SubmitLeadResult => ({
        ok: false,
        error: "server",
      }));

      if (!response.ok && response.error === "validation") {
        const fields = Object.entries(response.fieldErrors) as [LeadField, string][];
        for (const [field, code] of fields) setError(field, { type: "server", message: code });
        const firstPropertyError = fields.find(([field]) => (PROPERTY_FIELDS as string[]).includes(field));
        if (firstPropertyError) goToStep(0, firstPropertyError[0]);
        else if (fields[0]) setFocus(fields[0][0]);
      }
      setResult(response);
    });
  };

  // Enter in a step 1 field continues to step 2 instead of submitting.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (step === 0) {
      event.preventDefault();
      void handleContinue();
      return;
    }
    void handleSubmit(sendLead)(event);
  };

  const errorText = (field: LeadField) => {
    const code = errors[field]?.message;
    if (!code) return undefined;
    return t(`errors.${isLeadErrorCode(code) ? code : "required"}`);
  };

  if (result?.ok) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <CircleCheck aria-hidden className="size-9 text-success" strokeWidth={1.75} />
        <h2 className="mt-4 text-display-sm">{t("success.title", { name: getValues("name") })}</h2>
        <p className="mt-3 text-slate">
          {t.rich("success.body", {
            reference: result.reference,
            ref: (chunks) => <strong className="whitespace-nowrap text-ink">{chunks}</strong>,
          })}
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => {
            reset(defaultValues(locale));
            setResult(null);
            setStep(0);
          }}
        >
          {t("success.again")}
        </Button>
      </div>
    );
  }

  const formError = result && !result.ok ? result.error : null;
  const headingId = id("heading");
  const isHero = variant === "hero";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={isHero ? headingId : undefined}
      aria-label={isHero ? undefined : t("title")}
    >
      {isHero ? (
        <div className="mb-5">
          <h2 id={headingId} className="text-display-sm">
            {t("title")}
          </h2>
          <p className="mt-1.5 text-[0.9375rem] text-slate">{t("intro")}</p>
        </div>
      ) : null}

      <div className="mb-6">
        <p aria-live="polite" className="text-sm font-semibold text-slate">
          {t("stepLabel", { current: step + 1, total: STEPS.length, name: t(`steps.${STEPS[step]}`) })}
        </p>
        <div aria-hidden className="mt-2 grid grid-cols-2 gap-1.5">
          {STEPS.map((name, index) => (
            <span
              key={name}
              className={clsx("h-1 rounded-full transition-colors", index <= step ? "bg-beacon" : "bg-line")}
            />
          ))}
        </div>
      </div>

      {/* Step 1: the property */}
      <div hidden={step !== 0} className="grid grid-cols-6 gap-x-3 gap-y-5">
        <SegmentedField
          id={id("country")}
          legend={t("fields.country.label")}
          error={errorText("country")}
          options={COUNTRIES.map((value) => ({ value, label: t(`countries.${value}`) }))}
          inputProps={register("country")}
          className="col-span-6"
        />
        <TextField
          id={id("postcode")}
          label={t("fields.postcode.label")}
          error={errorText("postcode")}
          autoComplete="postal-code"
          autoCapitalize="characters"
          className="col-span-4"
          {...register("postcode")}
        />
        <TextField
          id={id("houseNumber")}
          label={t("fields.houseNumber.label")}
          error={errorText("houseNumber")}
          autoComplete="off"
          className="col-span-2"
          {...register("houseNumber")}
        />
        <SelectField
          id={id("propertyType")}
          label={t("fields.propertyType.label")}
          placeholder={t("fields.propertyType.placeholder")}
          error={errorText("propertyType")}
          options={PROPERTY_TYPES.map((value) => ({
            value,
            label: t(`fields.propertyType.options.${value}`),
          }))}
          defaultValue=""
          className="col-span-6"
          {...register("propertyType")}
        />
        <TextField
          id={id("units")}
          type="number"
          inputMode="numeric"
          min={1}
          max={1000}
          label={t("fields.units.label")}
          hint={isHero ? undefined : t("fields.units.hint")}
          error={errorText("units")}
          className="col-span-6 sm:col-span-3"
          {...register("units", { valueAsNumber: true })}
        />
        <SelectField
          id={id("tenancy")}
          label={t("fields.tenancy.label")}
          error={errorText("tenancy")}
          options={TENANCY_STATUSES.map((value) => ({ value, label: t(`fields.tenancy.options.${value}`) }))}
          className="col-span-6 sm:col-span-3"
          {...register("tenancy")}
        />
      </div>

      {/* Step 2: the owner */}
      <div hidden={step !== 1} className="grid grid-cols-6 gap-x-3 gap-y-5">
        <TextField
          id={id("name")}
          label={t("fields.name.label")}
          error={errorText("name")}
          autoComplete="name"
          className="col-span-6"
          {...register("name")}
        />
        <TextField
          id={id("email")}
          type="email"
          label={t("fields.email.label")}
          error={errorText("email")}
          autoComplete="email"
          className="col-span-6 sm:col-span-3"
          {...register("email")}
        />
        <TextField
          id={id("phone")}
          type="tel"
          label={t("fields.phone.label")}
          hint={isHero ? undefined : t("fields.phone.hint")}
          error={errorText("phone")}
          autoComplete="tel"
          className="col-span-6 sm:col-span-3"
          {...register("phone")}
        />
        <SegmentedField
          id={id("preferredContact")}
          legend={t("fields.preferredContact.label")}
          error={errorText("preferredContact")}
          options={CONTACT_METHODS.map((value) => ({
            value,
            label: t(`fields.preferredContact.options.${value}`),
          }))}
          inputProps={register("preferredContact")}
          className="col-span-6"
        />
        {isHero ? null : (
          <TextAreaField
            id={id("message")}
            label={t("fields.message.label")}
            placeholder={t("fields.message.placeholder")}
            error={errorText("message")}
            rows={4}
            className="col-span-6"
            {...register("message")}
          />
        )}
        <CheckboxField
          id={id("consent")}
          error={errorText("consent")}
          className="col-span-6"
          label={t.rich("fields.consent.label", {
            link: (chunks) => (
              <Link href="/privacy" target="_blank" className={textLinkStyles}>
                {chunks}
              </Link>
            ),
          })}
          {...register("consent")}
        />
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {formError ? (
        <p
          role="alert"
          className="mt-5 rounded-control border border-danger/30 bg-danger/5 px-4 py-3 text-[0.9375rem] text-danger"
        >
          {t(`formErrors.${formError}`, { phone: siteConfig.contact.phone.display })}
        </p>
      ) : null}

      <div className="mt-6 flex gap-3">
        {step === 0 ? (
          <Button type="submit" size="lg" className="w-full">
            {t("actions.next")}
          </Button>
        ) : (
          <>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => goToStep(0, "postcode")}
              disabled={isPending}
            >
              {t("actions.back")}
            </Button>
            <Button type="submit" size="lg" className="flex-1" disabled={isPending} aria-disabled={isPending}>
              {isPending ? t("actions.submitting") : t("actions.submit")}
            </Button>
          </>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm text-slate">
        <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        {t("privacyNote")}
      </p>
    </form>
  );
}
