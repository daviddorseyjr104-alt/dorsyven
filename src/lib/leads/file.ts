import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { LeadAdapter } from "./types";

/** Appends one JSON line per inquiry. Development / single-server only:
 *  serverless file systems are ephemeral. The directory is git-ignored. */
export function fileAdapter(dir = process.env.LEADS_FILE_DIR || ".data"): LeadAdapter {
  const target = path.resolve(/* turbopackIgnore: true */ process.cwd(), dir);
  return {
    name: "file",
    async deliver(lead) {
      await mkdir(target, { recursive: true, mode: 0o700 });
      await appendFile(path.join(target, "inquiries.ndjson"), JSON.stringify(lead) + "\n", { encoding: "utf8", mode: 0o600 });
    },
  };
}
