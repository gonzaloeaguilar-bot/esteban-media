import * as React from "react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { PortfolioWatchPage } from "@/components/portfolio-watch-page";
import {
  getPortfolioWatchCopy,
  getPortfolioWatchItem,
  getPortfolioWatchItems,
  type PortfolioWatchLocale,
} from "@/lib/portfolio-watch";

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

function extractJsonLdGraph(node: React.ReactNode): Record<string, unknown>[] {
  const stack: React.ReactNode[] = [node];
  while (stack.length > 0) {
    const current = stack.pop();
    if (Array.isArray(current)) {
      stack.push(...current);
      continue;
    }
    if (!React.isValidElement(current)) continue;
    const props = current.props as {
      type?: string;
      dangerouslySetInnerHTML?: { __html?: string };
      children?: React.ReactNode;
    };
    if (
      current.type === "script" &&
      props.type === "application/ld+json" &&
      props.dangerouslySetInnerHTML?.__html
    ) {
      const parsed = JSON.parse(props.dangerouslySetInnerHTML.__html) as {
        "@graph"?: Record<string, unknown>[];
      };
      return parsed["@graph"] ?? [];
    }
    if (props.children !== undefined) {
      stack.push(props.children);
    }
  }
  return [];
}

describe("portfolio watch FAQPage JSON-LD parity", () => {
  const locales: readonly PortfolioWatchLocale[] = ["en", "es"];

  it("emits FAQPage JSON-LD matching visible FAQs on gains-from-geebs-shorts in EN and ES", () => {
    const item = getPortfolioWatchItem("gains-from-geebs-shorts");
    expect(item).toBeDefined();

    for (const locale of locales) {
      const copy = getPortfolioWatchCopy(item!, locale);
      expect(copy.depth?.faqs.length).toBeGreaterThan(0);

      const graph = extractJsonLdGraph(
        PortfolioWatchPage({ item: item!, locale }),
      );
      const faqNode = graph.find((entry) => entry["@type"] === "FAQPage");
      expect(faqNode).toBeDefined();
      expect(faqNode?.["inLanguage"]).toBe(locale === "es" ? "es-US" : "en-US");

      const mainEntity = faqNode?.["mainEntity"] as Array<{
        "@type": string;
        name: string;
        acceptedAnswer: { "@type": string; text: string };
      }>;
      expect(mainEntity).toHaveLength(copy.depth!.faqs.length);
      for (let i = 0; i < copy.depth!.faqs.length; i += 1) {
        expect(mainEntity[i]).toEqual({
          "@type": "Question",
          name: copy.depth!.faqs[i].question,
          acceptedAnswer: {
            "@type": "Answer",
            text: copy.depth!.faqs[i].answer,
          },
        });
      }
    }
  });

  it("emits FAQPage JSON-LD if and only if copy.depth.faqs is non-empty across all portfolio watch items", () => {
    for (const item of getPortfolioWatchItems()) {
      for (const locale of locales) {
        const copy = getPortfolioWatchCopy(item, locale);
        const graph = extractJsonLdGraph(
          PortfolioWatchPage({ item, locale }),
        );
        const faqNode = graph.find((entry) => entry["@type"] === "FAQPage");
        if (copy.depth?.faqs && copy.depth.faqs.length > 0) {
          expect(faqNode).toBeDefined();
        } else {
          expect(faqNode).toBeUndefined();
        }
      }
    }
  });
});
