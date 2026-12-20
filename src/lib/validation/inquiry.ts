/**
 * Inquiry schemas — shared by the browser (step validation) and the server
 * (authoritative validation). Deliberately collects only business contact
 * details and a general description; no sensitive laboratory, patient,
 * sequence or confidential engineering data is requested.
 */
import { z } from "zod";
import { applications } from "@/content/core";

// Avoid Zod's eval-based JIT probe, which a strict CSP (no unsafe-eval) reports as a violation.
z.config({ jitless: true });

const clean = (max: number, min = 0, msg?: string) =>
  z.string()
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().min(min, msg ?? (min ? `Please enter at least ${min} characters.` : undefined)).max(max, `Please keep this under ${max} characters.`));

export const INDUSTRIES = { industrial: "Industrial robotics / manufacturing", "life-sciences": "Life sciences / laboratory", both: "Both / not sure yet" } as const;
export const BUDGETS = { "lt-50k": "Under $50,000", "50-150k": "$50,000 to $150,000", "150-500k": "$150,000 to $500,000", "500k-1m": "$500,000 to $1M", "gt-1m": "Over $1M", unknown: "Not yet defined" } as const;
export const TIMELINES = { "0-3": "Within 3 months", "3-6": "3 to 6 months", "6-12": "6 to 12 months", "12+": "12 months or more", exploring: "Exploring options" } as const;
export const CONTACT_METHODS = { email: "Email", phone: "Phone call", video: "Video call" } as const;
export const PARTNER_TYPES = {
  "robot-manufacturer": "Robotics manufacturer",
  integrator: "Automation / systems integrator",
  "instrument-manufacturer": "Scientific instrument manufacturer",
  "lab-automation": "Laboratory automation company",
  engineer: "Engineering specialist / independent engineer",
  distributor: "Equipment distributor",
  technology: "Technology provider",
  other: "Other",
} as const;

const keys = <T extends Record<string, string>>(o: T) => Object.keys(o) as unknown as [keyof T & string, ...(keyof T & string)[]];
const APP_KEYS = ["other", ...applications.map((a) => a.key)] as [string, ...string[]];

const antiSpam = {
  website: z.string().max(0, "Invalid submission.").optional().default(""), // honeypot
  startedAt: z.number().int().positive(),
};

const contact = {
  companyName: clean(160, 2, "Please enter your company name."),
  contactName: clean(120, 2, "Please enter your name."),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid business email address.").max(200)),
  jobTitle: clean(120, 2, "Please enter your job title."),
  consent: z.literal(true, "Please confirm we may contact you about this inquiry."),
};

export const projectContactStep = z.object({
  ...contact,
  preferredContact: z.enum(keys(CONTACT_METHODS), "Choose a contact method."),
  phone: clean(40).optional().default(""),
}).refine((v) => v.preferredContact !== "phone" || /^[+()\d\s.-]{7,40}$/.test(v.phone ?? ""), { path: ["phone"], message: "Please enter a phone number we can call." });

export const projectSteps = {
  industry: z.object({ industry: z.enum(keys(INDUSTRIES), "Select an industry.") }),
  application: z.object({ application: z.enum(APP_KEYS, "Select an application, or choose Other."), applicationOther: clean(160).optional().default("") }),
  challenge: z.object({ challenge: clean(4000, 30, "Please describe the challenge in at least 30 characters.") }),
  budget: z.object({ budget: z.enum(keys(BUDGETS), "Select a budget range."), timeline: z.enum(keys(TIMELINES), "Select a timeline.") }),
  contact: projectContactStep,
};

export const projectSchema = z.object({
  kind: z.literal("project"),
  ...projectSteps.industry.shape,
  ...projectSteps.application.shape,
  ...projectSteps.challenge.shape,
  ...projectSteps.budget.shape,
  ...contact,
  preferredContact: z.enum(keys(CONTACT_METHODS), "Choose a contact method."),
  phone: clean(40).optional().default(""),
  ...antiSpam,
}).refine((v) => v.preferredContact !== "phone" || /^[+()\d\s.-]{7,40}$/.test(v.phone ?? ""), { path: ["phone"], message: "Please enter a phone number we can call." });

export const partnershipSchema = z.object({
  kind: z.literal("partnership"),
  partnerType: z.enum(keys(PARTNER_TYPES), "Select your organization type."),
  companyName: contact.companyName,
  companyUrl: z.string().trim().max(200).optional().default("").refine((s) => s === "" || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(s), "Enter a full URL starting with https://, or leave blank."),
  contactName: contact.contactName,
  email: contact.email,
  jobTitle: contact.jobTitle,
  focus: clean(3000, 30, "Please describe the collaboration you have in mind (at least 30 characters)."),
  consent: contact.consent,
  ...antiSpam,
});

export const generalSchema = z.object({
  kind: z.literal("general"),
  contactName: contact.contactName,
  email: contact.email,
  companyName: clean(160).optional().default(""),
  message: clean(3000, 20, "Please enter a message of at least 20 characters."),
  consent: contact.consent,
  ...antiSpam,
});

export const inquirySchema = z.discriminatedUnion("kind", [projectSchema, partnershipSchema, generalSchema]);
export type Inquiry = z.infer<typeof inquirySchema>;

/** Flatten Zod issues into { field: message } for forms. */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of err.issues) { const k = String(i.path[0] ?? "form"); if (!out[k]) out[k] = i.message; }
  return out;
}
