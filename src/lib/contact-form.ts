export const contactInterests = {
  dealer: "Дистрибьютор BALFOR",
  contract: "Контрактное производство",
} as const;

export type ContactInterest = keyof typeof contactInterests;

export function isContactInterest(value: unknown): value is ContactInterest {
  return typeof value === "string" && Object.hasOwn(contactInterests, value);
}

export function normalizeContactName(value: string) {
  const name = value.trim().replace(/\s+/gu, " ");
  return name.length >= 2 && name.length <= 100 &&
    /^[\p{L}\p{M} '-]+$/u.test(name) && /\p{L}/u.test(name)
    ? name
    : null;
}

export function normalizeContactPhone(value: string) {
  const phone = value.trim();
  if (!/^\+?[\d ()-]+$/u.test(phone)) return null;

  const digits = phone.replace(/\D/gu, "");
  const isRussian = phone.startsWith("+7") ||
    (digits.length === 11 && !phone.startsWith("+") && /^[78]/u.test(digits));

  if (digits.length < 7 || digits.length > 15 || new Set(digits).size === 1 ||
    (isRussian && digits.length !== 11)) {
    return null;
  }

  if (isRussian) return `+7${digits.slice(1)}`;
  return `${phone.startsWith("+") ? "+" : ""}${digits}`;
}
