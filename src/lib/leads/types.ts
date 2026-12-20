import type { Inquiry } from "@/lib/validation/inquiry";
type DistOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type StoredInquiry = DistOmit<Inquiry, "website" | "startedAt" | "consent"> & {
  id: string;
  receivedAt: string;
  consent: { given: true; at: string; text: string };
  meta: { userAgent?: string; ipHash?: string };
};
export interface LeadAdapter {
  name: string;
  deliver(lead: StoredInquiry): Promise<void>;
}
