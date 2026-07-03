// Kenyan phone number validation + normalization to 254XXXXXXXXX
// Accepts: 07XXXXXXXX, 01XXXXXXXX, 7XXXXXXXX, 1XXXXXXXX, +2547..., 2547..., with spaces/dashes
export function normalizeKenyanPhone(input: string): string | null {
  const digits = input.replace(/[\s\-()+]/g, "");
  if (!/^\d+$/.test(digits)) return null;
  let msisdn = digits;
  if (msisdn.startsWith("254")) {
    // already international
  } else if (msisdn.startsWith("0")) {
    msisdn = "254" + msisdn.slice(1);
  } else if (msisdn.startsWith("7") || msisdn.startsWith("1")) {
    msisdn = "254" + msisdn;
  } else {
    return null;
  }
  // 254 + 9 digits, mobile prefixes 7xx or 1xx
  if (!/^254[71]\d{8}$/.test(msisdn)) return null;
  return msisdn;
}

export function displayKenyanPhone(msisdn: string): string {
  // 254712345678 -> 0712 345 678
  const local = "0" + msisdn.slice(3);
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
}
