/** Normalize a phone number for exact-match verification without trusting formatting. */
export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/** Require at least eight actual digits; punctuation alone is never a valid contact. */
export function hasValidPhoneDigits(phone: string): boolean {
  return normalizePhoneDigits(phone).length >= 8;
}
