/** Утилиты для маски российского телефона: +7 (999) 123-45-67 */

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/** Приводит произвольный ввод к виду +7 (999) 123-45-67 */
export function formatPhone(value: string): string {
  let digits = phoneDigits(value);
  if (!digits) return "";

  // 8XXXXXXXXXX и 9XXXXXXXXX -> 7XXXXXXXXXX
  if (digits.startsWith("8")) {
    digits = "7" + digits.slice(1);
  } else if (!digits.startsWith("7")) {
    digits = "7" + digits;
  }
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let out = "+7";
  if (rest.length > 0) out += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) out += ")";
  if (rest.length > 3) out += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) out += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) out += `-${rest.slice(8, 10)}`;
  return out;
}

/**
 * Обновление значения при вводе с поддержкой Backspace:
 * если пользователь стирает только символ маски (скобку, пробел, дефис),
 * убираем ещё и последнюю цифру.
 */
export function updatePhoneMask(prev: string, raw: string): string {
  const formatted = formatPhone(raw);
  const sameDigits = phoneDigits(formatted) === phoneDigits(prev);
  if (raw.length < prev.length && sameDigits) {
    const digits = phoneDigits(prev).slice(0, -1);
    return formatPhone(digits === "7" ? "" : digits);
  }
  return formatted;
}

/** Полный российский номер: 11 цифр (7 + 10) */
export function isValidRussianPhone(value: string): boolean {
  return phoneDigits(value).length === 11;
}
