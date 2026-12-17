const FREE_OR_PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.in",
  "yahoo.co.uk",
  "yahoo.ca",
  "yahoo.com.au",
  "ymail.com",
  "rocketmail.com",
  "hotmail.com",
  "hotmail.co.uk",
  "hotmail.in",
  "outlook.com",
  "outlook.in",
  "live.com",
  "live.in",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "zoho.com",
  "zohomail.com",
  "zohomail.in",
  "gmx.com",
  "gmx.net",
  "mail.com",
  "yandex.com",
  "yandex.ru",
  "rediffmail.com",
  "rediff.com",
  "tutanota.com",
  "tuta.io",
  "hey.com",
  "inbox.com",
  "fastmail.com",
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "yopmail.com",
]);

const BASIC_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateWorkEmail(rawEmail: string): {
  valid: boolean;
  error?: string;
} {
  const email = rawEmail.trim().toLowerCase();

  if (!email) {
    return { valid: false, error: "Work email is required." };
  }

  if (!BASIC_EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Please enter a valid work email address." };
  }

  const domain = email.split("@")[1] ?? "";
  for (const blocked of FREE_OR_PERSONAL_EMAIL_DOMAINS) {
    if (domain === blocked || domain.endsWith(`.${blocked}`)) {
      return {
        valid: false,
        error:
          "Please use a valid work email address (personal emails like Gmail, Yahoo, or Outlook are not accepted).",
      };
    }
  }

  return { valid: true };
}
