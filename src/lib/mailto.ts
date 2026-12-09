import { siteConfig } from "@/data/site";
import type { ContactFormValues } from "@/lib/schemas";

function encode(value: string) {
  return encodeURIComponent(value);
}

/**
 * The static GitHub Pages build has no server to receive form posts, so the
 * enquiry is handed to the visitor's mail client with every answer intact.
 */
export function contactMailto(values: ContactFormValues) {
  const subject = `Project enquiry — ${values.projectType}`;
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.company ? `Company: ${values.company}` : null,
    `Project type: ${values.projectType}`,
    `Budget: ${values.budget}`,
    values.timeline ? `Timeline: ${values.timeline}` : null,
    "",
    values.message,
    "",
    "—",
    "Sent from eliascaelum.com",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${siteConfig.email}?subject=${encode(subject)}&body=${encode(body)}`;
}

export function newsletterMailto(email: string) {
  const subject = "Newsletter subscription";
  const body = [
    `Please add ${email} to the Caelum Studio letter.`,
    "",
    "—",
    "Sent from eliascaelum.com",
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encode(subject)}&body=${encode(body)}`;
}
