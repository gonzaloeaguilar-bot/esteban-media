import Link from "next/link";
import { CalendarClock, Mail, MessageCircle } from "lucide-react";
import { ClientReviews } from "@/components/client-reviews";
import { CaptionGuideBriefDisclosure } from "@/components/caption-guide-brief-disclosure";
import { Container } from "@/components/ui/container";
import { VideoBriefBuilder } from "@/components/video-brief-builder";
import { CENTRAL_FLORIDA_CAPTURE_SOURCES } from "@/lib/lead-responder";
import { whatsappHref } from "@/lib/packages";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";

const CAPTURE_SOURCES = ["caption-safe-zone", "footage-handoff", "executive-interview", "reels-editor-fort-lauderdale", "short-form-editor-miami", "event-attendee-interview", "caption-guide", "large-files-guide", "real-estate-monthly-plan", "real-estate-video-miami", "mastermind-filming-price", "town-hall-filming-price", "keys-retreat-filming-price", "case-study", ...CENTRAL_FLORIDA_CAPTURE_SOURCES] as const;

// 2026-12-13 (gap #9, vault esteban-50-gaps-2026-12-13): GSC 90 days, 188 impr at
// pos 27, mostly brand searches. The title now names the brand and the city a
// brand searcher expects, and the snippet carries the published prices.
const contactDescription =
  `Contact Esteban Moreno Media in Fort Lauderdale: Reels editing from ${usd(SHORT_FORM.perVideoFrom)} a video, filming from ${usd(FILMING_RATES.halfDay)} a half day. Bilingual EN/ES. Send footage, goal, deadline.`;

export const metadata = buildPageMetadata({
  title: "Contact Esteban Moreno Media | Fort Lauderdale Video Editor",
  description: contactDescription,
  path: "/contact",
  locale: "en",
});

const faqs = [
  {
    question: "What information should I include in my initial project brief?",
    answer:
      "Share what you need to publish, your target deadline, where the finished video will appear (e.g. Instagram Reels, TikTok, YouTube, or website), and whether you are supplying existing footage or requesting selective on-location filming in South Florida.",
  },
  {
    question: "How does remote video post-production work with client-supplied footage?",
    answer:
      "You upload your recorded raw footage and brand assets to a shared cloud folder (Google Drive, Dropbox, MASV, or Frame.io). Esteban organizes the timeline, applies pacing cuts, color correction, sound balancing, and captions, then shares a review draft for consolidated feedback.",
  },
  {
    question: "In which languages can we communicate during the project?",
    answer:
      "Direct project communication is Spanish-first, with fluent English communication available for briefs, creative scoping, and revision rounds.",
  },
  {
    question: "Is on-location videography available in Miami, Broward, and Palm Beach?",
    answer:
      "For selected projects, yes. Esteban films in Broward and Miami-Dade when the scope fits, and Palm Beach is considered case by case. Send the city, the date, and what you need filmed on WhatsApp, and he will confirm whether it fits before sending a written quote.",
  },
  {
    question: "How are project quotes and pricing estimates determined?",
    answer:
      "Every project gets its own written quote, based on how much footage you have, the formats you need, and how fast you need it. For a starting range before you write, try the project budget calculator.",
  },
  {
    question: "What are the starting prices for video editing and South Florida filming?",
    answer:
      `Published starting rates are ${usd(SHORT_FORM.perVideoFrom)} per edited Reels video from client-supplied footage, ${usd(FILMING_RATES.halfDay)} for half-day filming, and ${usd(FILMING_RATES.fullDay)} for full-day filming in South Florida. Combined content, website, and local visibility scopes are quoted per project through the All-In package.`,
  },
] as const;

export default function ContactPage() {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "ContactPage", "@id": absoluteUrl("/contact#webpage"), url: absoluteUrl("/contact"), name: "Contact Esteban Moreno Media", description: contactDescription, inLanguage: "en-US" },
    { "@type": "FAQPage", "@id": absoluteUrl("/contact#faq"), inLanguage: "en-US", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ] };
  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="py-8 sm:py-14">
        <Container size="xl">
          <CaptionGuideBriefDisclosure />
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">Contact</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Start your video editing project or South Florida shoot.</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#3f4548]">For video editing, send the footage you have, your goal, deadline, and the formats you need to publish. For a selected Broward or Miami-Dade shoot, send the city, date, and what you need filmed; Esteban will confirm whether the scope fits before sending a written quote.</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5a6066]">Spanish-first: write in Spanish whenever you like, Esteban answers in Spanish. English works too. Prefer the Spanish page? Use <Link href="/es/contacto" className="underline underline-offset-4 hover:text-[#9f3c27]">contacto en español</Link> to send your project details.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={whatsappHref(site.phone.e164, "Hi Esteban, I saw your site and want to discuss a video project.")} target="_blank" rel="noopener noreferrer" data-cta="contact_whatsapp" data-section="contact" className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#c84a2c] px-5 text-sm font-medium text-white hover:bg-[#a93e29]"><MessageCircle className="size-5" aria-hidden="true" /> Message on WhatsApp</a>
            <a href={`mailto:${site.email}`} data-cta="contact_email" data-section="contact" className="flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#b9aa9a] px-5 text-sm font-medium text-[#252a2d] hover:border-[#c84a2c]"><Mail className="size-5" aria-hidden="true" /> Email Esteban</a>
          </div>
          <div className="mt-4 flex flex-col items-start gap-1 text-sm text-[#5a6066]">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" data-cta="contact_booking" data-section="contact" className="inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f21]">
              <CalendarClock className="size-4" aria-hidden="true" /> See available times
            </a>
            <p>Choose a time that works for you. Google Meet details arrive after you book.</p>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#3f4548]" data-section="contact_what_to_send">
            <span className="font-medium">What to send:</span> a link to your footage (a shared Google Drive, Dropbox, MASV or Frame.io folder), where the video will run, your goal and deadline, and any wording that must appear. Text the link on WhatsApp or email it.
          </p>
          <p className="mt-3 text-sm text-[#5a6066]">Or call <a href={site.phone.href} className="inline-flex min-h-11 items-center underline underline-offset-4">{site.phone.display}</a>.</p>
          <section className="mt-6 max-w-2xl border-l-2 border-[#c84a2c] pl-4" aria-labelledby="local-project-heading">
            <h2 id="local-project-heading" className="font-serif text-xl">Need filming in South Florida?</h2>
            <p className="mt-2 text-sm leading-6 text-[#3f4548]">Esteban is based in Fort Lauderdale and reviews on-location requests in Broward and Miami-Dade project by project. In your WhatsApp message, include the city, preferred date, and what you need filmed; he will confirm whether the scope fits before sending a written quote.</p>
            <Link href="/areas" data-cta="contact_service_areas" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-[#9f3c27] underline underline-offset-4">See service areas and what needs confirmation</Link>
          </section>
          <details id="video-brief" data-section="contact_video_brief" className="mt-8 border-t border-[#d6ccc0] pt-5">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-[#9f3c27] underline underline-offset-4">Build a more detailed video brief</summary>
            <div className="mt-5 max-w-2xl"><VideoBriefBuilder locale="en" querySources={CAPTURE_SOURCES} /></div>
          </details>
          <details className="mt-5 border-t border-[#d6ccc0] pt-5">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-[#9f3c27] underline underline-offset-4">Want help writing your message?</summary>
            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-6 text-[#3f4548]">
              <p>Include your project type, location if filming is needed, desired date, and where the finished video will be used. If you already have footage, say what you have. If you are still deciding what the content needs, Spanish-first visitors can begin with the <Link href="/es/evaluacion" className="underline">Diagnóstico de Estrategia de Video</Link> before writing the message.</p>
              <p>Esteban Moreno Media works remotely on editing and considers South Florida filming project by project. There is no public studio.</p>
            </div>
          </details>
          <details className="mt-5 border-t border-[#d6ccc0] pt-5" data-section="contact_exhibitor_brief">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-[#9f3c27] underline underline-offset-4">Copy an exhibitor or event brief</summary>
            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-6 text-[#3f4548]">
              <p>Hi Esteban, I am exhibiting at [event] in [city] on [date]. I need [original footage / edited social videos / both]. The priority moments are [booth, product demo, customer conversations, talk or interview]. Our contact for files is [name]. Can you confirm what fits and send a written quote?</p>
              <p>Si prefieres escribir en español: Hola Esteban, voy a exponer en [evento] en [ciudad] el [fecha]. Necesito [material original / videos editados para redes / ambos]. Los momentos prioritarios son [stand, demostración, conversaciones, charla o entrevista]. La persona de contacto para los archivos es [nombre]. ¿Puedes confirmar qué encaja y enviarme una cotización por escrito?</p>
            </div>
          </details>
          <details className="mt-5 border-t border-[#d6ccc0] pt-5">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-[#9f3c27] underline underline-offset-4">Planning a project? Read these guides</summary>
            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-6 text-[#3f4548]">
              <p>Start with the <Link href="/guides/write-a-useful-video-brief" className="underline">video brief guide</Link> if you need help describing the audience, platform, timing, and finished format. The <Link href="/guides/prepare-footage-for-video-editing" className="underline">footage preparation guide</Link> helps you gather raw clips before editing starts.</p>
              <p>For a remote project, read the <Link href="/guides/remote-video-editing-handoff" className="underline">handoff guide</Link> for organizing files and feedback. You can also explore <Link href="/pricing" className="underline">published pricing</Link>, the <Link href="/pricing/all-in" className="underline">All-In package</Link>, the <Link href="/calculator" className="underline">project budget calculator</Link>, and the <Link href="/areas" className="underline">service areas</Link> before you write.</p>
            </div>
          </details>
          <details className="mt-5 border-t border-[#d6ccc0] pt-5">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-[#9f3c27] underline underline-offset-4">Common questions</summary>
            <div className="mt-5 max-w-3xl space-y-5">
              {faqs.map((item) => (
                <section key={item.question}>
                  <h2 className="font-serif text-xl">{item.question}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#3f4548]">{item.answer}</p>
                </section>
              ))}
            </div>
          </details>
        </Container>
      </section>
      <ClientReviews locale="en" />
    </main>
  );
}
