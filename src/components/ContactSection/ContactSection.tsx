"use client";

import {
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Container } from "../Container/Container";
import { scheduleCooperationScroll } from "../CooperationLink/CooperationLink";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import { CONTACTS } from "../../lib/contacts";
import styles from "./ContactSection.module.css";

const interestOptions = [
  { value: "dealer", label: "Дистрибьюторство" },
  { value: "contract", label: "Контрактное производство" },
  { value: "products", label: "Продукция BALFOR" },
] as const;

const isContactFormEnabled =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED !== "false";

type InterestValue = (typeof interestOptions)[number]["value"];
type FieldName = "name" | "phone" | "interest" | "consentData" | "consentPrivacy";
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmissionState = "idle" | "success" | "error";

type ContactSectionProps = Readonly<{
  description?: string;
  defaultInterest?: InterestValue;
  sectionNumber?: string;
  title?: string;
  variant?: "default" | "contacts";
}>;

type InterestDropdownProps = Readonly<{
  error?: string;
  value: InterestValue | "";
  onChange: (value: InterestValue) => void;
}>;

type InterestParamSyncProps = Readonly<{
  defaultInterest?: InterestValue;
  onChange: (value: InterestValue | "") => void;
}>;

function InterestParamSync({ defaultInterest, onChange }: InterestParamSyncProps) {
  const searchParams = useSearchParams();
  const interestParam = searchParams.get("interest");
  const cooperationScrollIntent = searchParams.get("cooperation");

  useEffect(() => {
    onChange(
      interestParam === "dealer" || interestParam === "contract" || interestParam === "products"
        ? interestParam
        : (defaultInterest ?? ""),
    );

    let cancelScroll: (() => void) | undefined;

    if (cooperationScrollIntent === "true") {
      const finalUrl = new URL(window.location.href);

      finalUrl.searchParams.delete("cooperation");
      cancelScroll = scheduleCooperationScroll({
        url: `${finalUrl.pathname}${finalUrl.search}`,
      });
    }

    return () => {
      cancelScroll?.();
    };
  }, [cooperationScrollIntent, defaultInterest, interestParam, onChange]);

  return null;
}

function normalizeName(value: string) {
  return value
    .replace(/[^\p{L}\p{M}\s'-]/gu, "")
    .replace(/\s+/gu, " ")
    .replace(/^\s+/u, "")
    .slice(0, 100);
}

function isValidName(name: string) {
  const trimmedName = name.trim();

  return (
    trimmedName.length >= 2 &&
    trimmedName.length <= 100 &&
    /^[\p{L}\p{M} '-]+$/u.test(trimmedName)
  );
}

function getPhoneParts(value: string) {
  const plusIndex = value.indexOf("+");
  const hasLeadingPlus =
    plusIndex >= 0 && !/\d/u.test(value.slice(0, plusIndex));

  return {
    digits: value.replace(/\D/g, "").slice(0, 15),
    hasLeadingPlus,
  };
}

function isRussianPhoneInput(value: string, digits: string, hasLeadingPlus: boolean) {
  return (
    (hasLeadingPlus && digits.startsWith("7")) ||
    (!hasLeadingPlus && (digits.startsWith("7") || digits.startsWith("8")))
  );
}

function formatRussianPhone(nationalDigits: string) {
  if (!nationalDigits) {
    return "+7";
  }

  const areaCode = nationalDigits.slice(0, 3);
  const firstPart = nationalDigits.slice(3, 6);
  const secondPart = nationalDigits.slice(6, 8);
  const thirdPart = nationalDigits.slice(8, 10);
  let formatted = `+7 (${areaCode}`;

  if (areaCode.length === 3) {
    formatted += ")";
  }

  if (firstPart) {
    formatted += ` ${firstPart}`;
  }

  if (secondPart) {
    formatted += `-${secondPart}`;
  }

  if (thirdPart) {
    formatted += `-${thirdPart}`;
  }

  return formatted;
}

function formatPhone(value: string) {
  const { digits, hasLeadingPlus } = getPhoneParts(value);

  if (!digits) {
    return "";
  }

  if (isRussianPhoneInput(value, digits, hasLeadingPlus)) {
    return formatRussianPhone(digits.slice(1, 11));
  }

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

function normalizePhone(value: string) {
  const { digits, hasLeadingPlus } = getPhoneParts(value);

  if (!digits) {
    return "";
  }

  if (isRussianPhoneInput(value, digits, hasLeadingPlus)) {
    return `+7${digits.slice(1, 11)}`;
  }

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

function isValidPhone(phone: string) {
  const normalizedPhone = normalizePhone(phone);
  const digits = normalizedPhone.replace(/\D/g, "");

  return (
    digits.length >= 7 &&
    digits.length <= 15 &&
    new Set(digits).size > 1
  );
}

function getPhoneCaretPosition(value: string, digitCount: number) {
  if (digitCount === 0) {
    return 0;
  }

  let seenDigits = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (/\d/u.test(value[index])) {
      seenDigits += 1;
    }

    if (seenDigits === digitCount) {
      return index + 1;
    }
  }

  return value.length;
}

function validateForm(data: FormData, interest: InterestValue | ""): FieldErrors {
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const errors: FieldErrors = {};

  if (!isValidName(name)) {
    errors.name = "Введите корректное имя";
  }

  if (!isValidPhone(phone)) {
    errors.phone = "Введите корректный номер телефона";
  }

  if (!interest) {
    errors.interest = "Выберите вариант";
  }

  if (data.get("consentData") !== "on") {
    errors.consentData = "Необходимо согласие";
  }

  if (data.get("consentPrivacy") !== "on") {
    errors.consentPrivacy = "Необходимо согласие";
  }

  return errors;
}

function InterestDropdown({ error, value, onChange }: InterestDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const labelId = `${listboxId}-label`;
  const selectedIndex = interestOptions.findIndex((option) => option.value === value);
  const selectedOption = interestOptions[selectedIndex];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    listboxRef.current?.focus();

    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  function openMenu(direction: 1 | -1 = 1) {
    const fallbackIndex = direction === 1 ? 0 : interestOptions.length - 1;
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : fallbackIndex);
    setIsOpen(true);
  }

  function selectOption(index: number) {
    onChange(interestOptions[index].value);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(1);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(-1);
    }

    if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  function handleListboxKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % interestOptions.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + interestOptions.length) % interestOptions.length,
      );
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectOption(activeIndex);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  }

  return (
    <div className={styles.dropdown} ref={rootRef}>
      <label id={labelId} htmlFor={`${listboxId}-trigger`}>
        Что вас интересует?
      </label>
      <button
        aria-controls={listboxId}
        aria-describedby={error ? "contact-interest-error" : undefined}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-invalid={Boolean(error)}
        aria-labelledby={`${labelId} ${listboxId}-value`}
        className={styles.selectTrigger}
        id={`${listboxId}-trigger`}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        ref={triggerRef}
        role="combobox"
        type="button"
      >
        <span id={`${listboxId}-value`}>
          {selectedOption?.label ?? "Выберите вариант"}
        </span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          aria-activedescendant={`${listboxId}-option-${activeIndex}`}
          aria-labelledby={labelId}
          className={styles.options}
          id={listboxId}
          onKeyDown={handleListboxKeyDown}
          ref={listboxRef}
          role="listbox"
          tabIndex={-1}
        >
          {interestOptions.map((option, index) => (
            <div
              aria-selected={value === option.value}
              className={styles.option}
              id={`${listboxId}-option-${index}`}
              key={option.value}
              onClick={() => selectOption(index)}
              role="option"
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ContactSection({
  description =
    "Оставьте контакты — свяжемся с вами и обсудим дистрибьюторство, контрактное производство или интересующие группы продукции.",
  defaultInterest,
  sectionNumber = "06",
  title = "Обсудим сотрудничество",
  variant = "default",
}: ContactSectionProps = {}) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [interest, setInterest] = useState<InterestValue | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const phoneCaretRef = useRef<number | null>(null);

  const handleInterestChange = useCallback((value: InterestValue | "") => {
    setInterest(value);
    setErrors((currentErrors) => {
      if (!currentErrors.interest) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };

      delete nextErrors.interest;
      return nextErrors;
    });
  }, []);

  useEffect(() => {
    if (phoneCaretRef.current === null || !phoneInputRef.current) {
      return;
    }

    const caretPosition = Math.min(phoneCaretRef.current, phone.length);

    phoneInputRef.current.setSelectionRange(caretPosition, caretPosition);
    phoneCaretRef.current = null;
  }, [phone]);

  function updateFieldError(
    field: "name" | "phone",
    value: string,
    forceValidation = false,
  ) {
    setErrors((currentErrors) => {
      if (!forceValidation && !currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      const error =
        field === "name"
          ? isValidName(value)
            ? undefined
            : "Введите корректное имя"
          : isValidPhone(value)
            ? undefined
            : "Введите корректный номер телефона";

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    const nextName = normalizeName(event.target.value);

    setName(nextName);
    updateFieldError("name", nextName);
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value;
    const selectionStart = event.target.selectionStart ?? inputValue.length;
    const digitsBeforeCaret = inputValue
      .slice(0, selectionStart)
      .replace(/\D/g, "").length;
    const nextPhone = formatPhone(inputValue);

    phoneCaretRef.current = getPhoneCaretPosition(nextPhone, digitsBeforeCaret);
    setPhone(nextPhone);
    updateFieldError("phone", nextPhone);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validateForm(data, interest);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmissionState("idle");
      return;
    }

    if (!isContactFormEnabled) {
      return;
    }

    setErrors({});
    setSubmissionState("idle");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: normalizePhone(phone),
          interest,
          consentData: data.get("consentData") === "on",
          consentPrivacy: data.get("consentPrivacy") === "on",
          website: String(data.get("website") ?? ""),
        }),
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      form.reset();
      setInterest("");
      setName("");
      setPhone("");
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className={`${styles.section} ${
        variant === "contacts" ? styles.contactsPage : ""
      }`}
      id="cooperation"
      aria-labelledby="contact-section-title"
    >
      <Suspense fallback={null}>
        <InterestParamSync defaultInterest={defaultInterest} onChange={handleInterestChange} />
      </Suspense>
      <Container>
        <ProductGroupsReveal>
          <div className={styles.panel}>
            <div className={styles.info}>
              <p className={styles.sectionIndex}>
                <span>{sectionNumber}</span>
                <span aria-hidden="true">/</span>
                <span>Сотрудничество</span>
              </p>
              <h2 className={styles.title} id="contact-section-title">
                {title}
              </h2>
              <p className={styles.intro}>{description}</p>
              <address className={styles.contacts}>
                <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                <a href={CONTACTS.emailHref}>{CONTACTS.email}</a>
              </address>
            </div>

            <div className={styles.formPanel} data-cooperation-form-panel>
              {submissionState === "success" ? (
                <div className={styles.success} aria-live="polite">
                  <p className={styles.successIndex}>Заявка принята</p>
                  <h3>Спасибо! Заявка отправлена.</h3>
                  <p>
                    Мы получили ваши контакты и свяжемся с вами по указанному
                    телефону.
                  </p>
                  <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
                </div>
              ) : (
                <form className={styles.form} noValidate onSubmit={handleSubmit}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name">Имя</label>
                    <input
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      aria-invalid={Boolean(errors.name)}
                      autoComplete="name"
                      id="contact-name"
                      maxLength={100}
                      name="name"
                      onBlur={() => updateFieldError("name", name, true)}
                      onChange={handleNameChange}
                      type="text"
                      value={name}
                    />
                    {errors.name && (
                      <p className={styles.fieldError} id="contact-name-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-phone">Телефон</label>
                    <input
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      aria-invalid={Boolean(errors.phone)}
                      autoComplete="tel"
                      id="contact-phone"
                      inputMode="tel"
                      onBlur={() => updateFieldError("phone", phone, true)}
                      onChange={handlePhoneChange}
                      name="phone"
                      ref={phoneInputRef}
                      type="tel"
                      value={phone}
                    />
                    {errors.phone && (
                      <p className={styles.fieldError} id="contact-phone-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <InterestDropdown
                      error={errors.interest}
                      onChange={handleInterestChange}
                      value={interest}
                    />
                    {errors.interest && (
                      <p className={styles.fieldError} id="contact-interest-error">
                        {errors.interest}
                      </p>
                    )}
                  </div>

                  <div className={styles.honeypot} aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      autoComplete="off"
                      id="contact-website"
                      name="website"
                      tabIndex={-1}
                      type="text"
                    />
                  </div>

                  <div className={styles.consents}>
                    <div className={styles.consent}>
                      <input
                        aria-describedby={
                          errors.consentData ? "contact-consent-data-error" : undefined
                        }
                        aria-invalid={Boolean(errors.consentData)}
                        id="contact-consent-data"
                        name="consentData"
                        type="checkbox"
                      />
                      <label htmlFor="contact-consent-data">
                        Я даю{" "}
                        <Link href="/personal-data-consent">
                          согласие на обработку персональных данных
                        </Link>
                      </label>
                      {errors.consentData && (
                        <p
                          className={styles.consentError}
                          id="contact-consent-data-error"
                        >
                          {errors.consentData}
                        </p>
                      )}
                    </div>

                    <div className={styles.consent}>
                      <input
                        aria-describedby={
                          errors.consentPrivacy
                            ? "contact-consent-privacy-error"
                            : undefined
                        }
                        aria-invalid={Boolean(errors.consentPrivacy)}
                        id="contact-consent-privacy"
                        name="consentPrivacy"
                        type="checkbox"
                      />
                      <label htmlFor="contact-consent-privacy">
                        Я ознакомлен с <Link href="/privacy">Политикой конфиденциальности</Link>
                      </label>
                      {errors.consentPrivacy && (
                        <p
                          className={styles.consentError}
                          id="contact-consent-privacy-error"
                        >
                          {errors.consentPrivacy}
                        </p>
                      )}
                    </div>
                  </div>

                  {submissionState === "error" && (
                    <p className={styles.formError} aria-live="polite">
                      Не удалось отправить заявку. Попробуйте ещё раз или
                      свяжитесь с нами по телефону {CONTACTS.phone}.
                    </p>
                  )}

                  {!isContactFormEnabled && (
                    <p className={styles.formNotice} role="status">
                      Отправка формы временно недоступна. Свяжитесь с нами по
                      телефону или почте, указанным рядом.
                    </p>
                  )}

                  <button
                    className={styles.submitButton}
                    disabled={!isContactFormEnabled || isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? "Отправляем…" : "Отправить заявку"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
