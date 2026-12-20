import type { StoredInquiry } from "./types";
import { BUDGETS, CONTACT_METHODS, INDUSTRIES, PARTNER_TYPES, TIMELINES } from "@/lib/validation/inquiry";
import { applications } from "@/content/core";

/** The reference shown to the submitter on screen and in email. */
export const leadRef = (l: StoredInquiry) => l.id.slice(0, 8).toUpperCase();

/** Human-readable title and labelled fields for an inquiry, shared by every adapter. */
export function summarizeLead(l: StoredInquiry): { title: string; lines: [string, string][] } {
  const lines: [string, string][] = [["Reference", leadRef(l)], ["Record ID", l.id], ["Inquiry type", l.kind], ["Received", l.receivedAt]];
  let title = "Website inquiry";
  if (l.kind === "project") {
    const app = applications.find((a) => a.key === l.application)?.name ?? (l.applicationOther || "Other");
    title = `Project: ${app} · ${l.companyName}`;
    lines.push(["Company", l.companyName], ["Contact", l.contactName], ["Job title", l.jobTitle || "not provided"], ["Email", l.email],
      ["Phone", l.phone || "not provided"], ["Industry", INDUSTRIES[l.industry]], ["Application", app], ["Budget", BUDGETS[l.budget]],
      ["Timeline", TIMELINES[l.timeline]], ["Preferred contact", CONTACT_METHODS[l.preferredContact]], ["Challenge", l.challenge]);
  } else if (l.kind === "partnership") {
    title = `Partnership: ${PARTNER_TYPES[l.partnerType]} · ${l.companyName}`;
    lines.push(["Company", l.companyName], ["Contact", l.contactName], ["Email", l.email], ["Organization type", PARTNER_TYPES[l.partnerType]],
      ["Website", l.companyUrl || "not provided"], ["Focus", l.focus]);
  } else {
    title = `General inquiry, ${l.companyName || l.contactName}`;
    lines.push(["Contact", l.contactName], ["Email", l.email], ["Company", l.companyName || "not provided"], ["Message", l.message]);
  }
  lines.push(["Consent", `${l.consent.text} (${l.consent.at})`]);
  return { title, lines };
}

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
