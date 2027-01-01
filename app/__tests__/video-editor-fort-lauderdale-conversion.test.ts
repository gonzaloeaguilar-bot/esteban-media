import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { validateLeadPayload } from "@/lib/lead-responder";

const read = (rel: string) => readFileSync(path.join(process.cwd(), rel), "utf8");

describe("video-editor-fort-lauderdale local GBP conversion", () => {
  it("surfaces public Google reviews localProof on /video-editor-fort-lauderdale", () => {
    const page = read("app/(english)/video-editor-fort-lauderdale/page.tsx");
    expect(page).toContain('import { reviewSourceUrl } from "@/lib/client-reviews"');
    expect(page).toContain("localProof:");
    expect(page).toContain("href: reviewSourceUrl");
  });

  it("accepts video-editor-fort-lauderdale as a valid lead source", () => {
    const result = validateLeadPayload({
      source: "video-editor-fort-lauderdale",
      locale: "en",
      name: "Test Client",
      email: "client@example.com",
    });
    expect(result.valid).toBe(true);
  });
});
