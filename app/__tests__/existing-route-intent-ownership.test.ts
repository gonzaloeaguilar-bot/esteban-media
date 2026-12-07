import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import MiamiReelsPage from "../(english)/services/reels-editor-miami/page";
import ShortFormMiamiPage from "../(english)/services/short-form-video-editor-miami/page";
import YoutubeEditingPage from "../(english)/services/youtube-video-editing-service-miami/page";
import RestaurantPromoPage from "../(english)/services/restaurant-promo-video-editing-miami/page";

describe("existing-route intent ownership", () => {
  it("keeps the Miami Reels and multi-platform short-form paths distinct and reciprocal", () => {
    const reels = renderToStaticMarkup(React.createElement(MiamiReelsPage));
    const shortForm = renderToStaticMarkup(React.createElement(ShortFormMiamiPage));

    expect(reels).toContain("This page owns the direct Miami Reels question.");
    expect(reels).toContain('href="/services/short-form-video-editor-miami"');
    expect(shortForm).toContain("reel editor in Miami");
    expect(shortForm).toContain('href="/es/editor-de-reels-fort-lauderdale"');
    expect(shortForm).toContain('href="/services/reels-editor-miami"');
    expect(shortForm).toContain('href="/es/editor-de-reels-miami"');
    expect(shortForm).toContain('href="/services/reels-editor-fort-lauderdale"');
    expect(shortForm).toContain('href="/services/youtube-long-form-video-editing"');
    // 2026-11-29: Miami YouTube searches landed on this short-form page, so its
    // YouTube choice now routes to the dedicated Miami YouTube pair.
    expect(shortForm).toContain('href="/services/youtube-video-editing-service-miami"');
    expect(shortForm).toContain('href="/es/servicio-de-edicion-de-video-para-youtube-miami"');
    expect(shortForm).toContain("Can your phone clips be edited remotely, or should you book a local shoot first?");
    expect(shortForm).toContain("no discovery call required");
  });

  it("sends long-form YouTube and food-creator intent to their existing owners", () => {
    const youtube = renderToStaticMarkup(React.createElement(YoutubeEditingPage));
    const restaurant = renderToStaticMarkup(React.createElement(RestaurantPromoPage));

    expect(youtube).toContain("This page is for a full YouTube episode, not vertical social cuts.");
    expect(youtube).toContain('href="/services/short-form-video-editor-miami"');
    expect(restaurant).toContain("This page is for a restaurant");
    expect(restaurant).toContain("own promotion.");
    expect(restaurant).toContain('href="/services/food-and-places-creator-video-editing-miami"');
  });
});
