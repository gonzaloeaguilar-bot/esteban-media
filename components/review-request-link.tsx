"use client";

/**
 * A small, secondary text link for people who have already worked with Esteban.
 * It is a text link on purpose: the reviews surface is read mostly by
 * prospects, so the ask must never compete with the quote request.
 *
 * Measurement goes through the one analytics writer (`window.__estebanTrack`),
 * with the contract's `outbound_click` event and its required parameters
 * (`destination_domain`, `link_context`); the shared block is injected there.
 */
const WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJz5tunn0FmqERd6F9Q9Irxao";

const label = {
  en: "Worked with us? Leave a Google review",
  es: "¿Trabajaste con nosotros? Deja una reseña en Google",
} as const;

export function ReviewRequestLink({ locale = "en" }: { locale?: "en" | "es" }) {
  return (
    <a
      href={WRITE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-section="review-request"
      data-cta="review_request_google"
      onClick={() => {
        const track = (window as unknown as { __estebanTrack?: (name: string, params: Record<string, string>) => void }).__estebanTrack;
        track?.("outbound_click", {
          destination_domain: "search.google.com",
          link_context: "review_request",
        });
      }}
      className="inline-flex min-h-11 items-center text-sm font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[#7f2f20]"
    >
      {label[locale]}
    </a>
  );
}
