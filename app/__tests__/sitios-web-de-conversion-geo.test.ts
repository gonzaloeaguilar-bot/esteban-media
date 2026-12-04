import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

import { generateMetadata as generateEsMetadata } from "@/app/(spanish)/es/[growthSystem]/page";
import { generateMetadata as generateEnMetadata } from "@/app/(english)/services/[growthSystem]/page";
import { GrowthSystemPage } from "@/components/growth-system-page";
import { getGrowthSystem } from "@/lib/growth-systems";
import { LANDING_PAGE_PRICE, usd } from "@/lib/pricing";

describe("es-abogado-video-miami: /es/sitios-web-de-conversion and EN twin", () => {
  const expectedPrice = usd(LANDING_PAGE_PRICE.from);

  it("includes the brand and published starting price in Spanish metadata", async () => {
    const meta = await generateEsMetadata({
      params: Promise.resolve({ growthSystem: "sitios-web-de-conversion" }),
    });
    expect(meta.openGraph?.title).toContain("Esteban Moreno Media");
    expect(meta.description).toContain(expectedPrice);
  });

  it("maintains EN parity for /services/conversion-websites metadata", async () => {
    const meta = await generateEnMetadata({
      params: Promise.resolve({ growthSystem: "conversion-websites" }),
    });
    expect(meta.openGraph?.title).toContain("Esteban Moreno Media");
    expect(meta.description).toContain(expectedPrice);
  });

  it("server-renders native <details> depth and verified Google reviews on /es/sitios-web-de-conversion", () => {
    const system = getGrowthSystem("sitios-web-de-conversion", "es");
    expect(system).toBeDefined();
    const html = renderToStaticMarkup(
      React.createElement(GrowthSystemPage, { system: system!, locale: "es" }),
    );
    expect(html).toContain("<details");
    expect(html).toContain(expectedPrice);
    expect(html).toContain("Reseñas de clientes");
    expect(html).toContain("Google");
  });
});
