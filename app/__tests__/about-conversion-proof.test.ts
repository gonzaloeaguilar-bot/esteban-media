import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("About page conversion proof and Google profile connection", () => {
  it("renders verified Google client reviews on /about", () => {
    const text = source("app/(english)/about/page.tsx");
    expect(text).toContain('import { ClientReviews } from "@/components/client-reviews";');
    // 2026-12-07: /about is the one reviews surface read by past clients, so it
    // also carries the small "leave a Google review" text link (askForReview).
    expect(text).toContain('<ClientReviews locale="en" askForReview />');
  });
});
