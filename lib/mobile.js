/**
 * Mobile numbers in the shape the Unite EMR gateway expects.
 *
 * Unite records every mobile as `<country code>-<national number>` —
 * "971-551484235", "44-7911234567" — and rejects anything else with
 * `Message: "Invalid Mobile Number"` and no appointment id. The booking form
 * used to send the bare national number ("551484235"), which is why no
 * booking could complete. Confirmed against the clinic's own appointment
 * history: all of it uses the hyphenated form.
 */

/** Unite's clinic is in the UAE, so an unqualified number is assumed local. */
export const DEFAULT_COUNTRY_CODE = "971";

/**
 * The subscriber part of a number, with any country code or trunk zero taken
 * off. Accepts what `parsePhoneNumber` produces as well as whatever a
 * returning patient types into the plain phone field ("0551484235",
 * "+971 55 148 4235", "971-551484235").
 */
export function nationalDigits(value, countryCode = DEFAULT_COUNTRY_CODE) {
  let digits = String(value ?? "").replace(/\D/g, "");
  const cc = String(countryCode ?? "").replace(/\D/g, "");

  // Only strip the country code when what is left still looks like a number,
  // so a local number that happens to start with those digits survives.
  if (cc && digits.startsWith(cc) && digits.length - cc.length >= 7) {
    digits = digits.slice(cc.length);
  }

  return digits.replace(/^0+/, "");
}

/**
 * `"971-551484235"` — the only spelling Unite accepts for `mobileno`, and the
 * same key `guest_appointments.phone` is looked up by in /otp_verify.
 *
 * @returns {string} empty when there are no digits to send.
 */
export function uniteMobile(value, countryCode = DEFAULT_COUNTRY_CODE) {
  const national = nationalDigits(value, countryCode);
  if (!national) return "";
  const cc = String(countryCode ?? "").replace(/\D/g, "");
  return cc ? `${cc}-${national}` : national;
}

/** `"+971 551484235"` — for showing the patient the number being booked. */
export function displayPhone(value, countryCode = DEFAULT_COUNTRY_CODE) {
  const national = nationalDigits(value, countryCode);
  if (!national) return "";
  const cc = String(countryCode ?? "").replace(/\D/g, "");
  return cc ? `+${cc} ${national}` : national;
}
