import Link from "next/link";
import { ArrowRight, Images, Mail, MessageCircle, MessageSquareText, Share2, Trophy } from "lucide-react";

import "@/app/ai-content-course.css";
import { CourseLoopVideo } from "@/components/course-loop-video";
import { PageUpdated } from "@/components/page-updated";
import { buildServiceFaqSchema } from "@/components/service-depth";
import { Container } from "@/components/ui/container";
import RailBenefits from "@/vendor/rail-kit/RailBenefits";
import RailFaq from "@/vendor/rail-kit/RailFaq";
import { COURSE_PATHS, courseContent, type CourseLocale } from "@/lib/ai-content-course";
import { whatsappHref } from "@/lib/packages";
import { absoluteUrl, site } from "@/lib/site";

/**
 * AI content course / Curso de contenido con IA: a WAITLIST page (2026-12-13).
 *
 * The course does not exist yet (COURSE_AI_CONTENT.status === "waitlist"), so
 * there is no checkout and no Offer in the schema: the only actions are
 * "notify me" on WhatsApp (prefilled message, the message is the lead) and an
 * optional email. Every CTA carries data-cta for the shared cta_click layer.
 *
 * Pictures are Esteban's own AI work already on the site, captioned as his
 * work: the DuPont AI commercial (hero loop) and his "before opening CapCut"
 * Reel. No generated stand-ins, no student results. Copy rules and the demand
 * note live in lib/ai-content-course.ts; styles in app/ai-content-course.css.
 */

const BENEFIT_ICONS = [Images, Trophy, MessageSquareText, Share2];

export function aiContentCourseJsonLd(locale: CourseLocale) {
  const c = courseContent(locale);
  const pageUrl = absoluteUrl(COURSE_PATHS[locale]);
  const home = locale === "es" ? "/es" : "/";
  const inLanguage = locale === "es" ? "es-US" : "en-US";
  // A Course node WITHOUT offers: the course is not on sale, so no price,
  // availability or Offer is claimed in structured data. No ratings either.
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${pageUrl}#course`,
        name: c.courseName,
        description: c.coverAnswer,
        provider: { "@id": absoluteUrl("/#business") },
        url: pageUrl,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage,
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#course` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.crumbHome, item: absoluteUrl(home) },
          { "@type": "ListItem", position: 2, name: c.crumb, item: pageUrl },
        ],
      },
      buildServiceFaqSchema(pageUrl, c.faqs),
    ],
  };
}

function NotifyActions({ locale, place }: { locale: CourseLocale; place: "hero" | "price" | "project" }) {
  const c = courseContent(locale);
  return (
    <div className="emc-actions">
      <a
        className="emc-button"
        href={whatsappHref(site.phone.e164, c.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta={`ai_course_${place}_whatsapp`}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {c.whatsappLabel}
      </a>
      <a
        className="emc-link"
        href={`mailto:${site.email}?subject=${encodeURIComponent(c.emailSubject)}`}
        data-cta={`ai_course_${place}_email`}
      >
        <Mail className="size-4" aria-hidden="true" />
        {c.emailLabel}
      </a>
    </div>
  );
}

export function AiContentCoursePage({ locale }: { locale: CourseLocale }) {
  const c = courseContent(locale);
  const path = COURSE_PATHS[locale];
  const home = locale === "es" ? "/es" : "/";

  return (
    <main className="emc">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiContentCourseJsonLd(locale)) }}
      />

      {/* Hero: the real AI commercial is the first thing seen; headline, one line and the action beside it. */}
      <section className="emc-hero" aria-labelledby="emc-hero-heading" data-section="ai-course-hero">
        <Container size="xl">
          <nav aria-label={locale === "es" ? "Migas de pan" : "Breadcrumbs"} className="emc-crumbs">
            <Link href={home}>{c.crumbHome}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.crumb}</span>
          </nav>
          <div className="emc-hero__grid">
            <figure className="emc-hero__media">
              <CourseLoopVideo
                src="/case-studies/dupont-ai-commercial.mp4"
                poster="/case-studies/dupont-ai-commercial.jpg"
                label={c.heroAlt}
                soundOn={c.soundOn}
                soundOff={c.soundOff}
              />
              <figcaption className="emc-caption">{c.heroCaption}</figcaption>
            </figure>
            <div className="emc-hero__text">
              <h1 id="emc-hero-heading" className="emc-display">
                {c.h1}
              </h1>
              <p className="emc-lead">{c.lead}</p>
              <p className="emc-status" data-section="ai-course-status">
                {c.status}
              </p>
              <NotifyActions locale={locale} place="hero" />
              <p className="emc-price-line">{c.priceLine}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* What it will cover, in the note's own general terms, beside Esteban's Reel about using AI. */}
      <section className="emc-cover" aria-labelledby="emc-cover-heading" data-section="ai-course-cover">
        <Container size="xl">
          <div className="emc-cover__grid">
            <div>
              <h2 id="emc-cover-heading" className="emc-h2">
                {c.coverHeading}
              </h2>
              <p className="emc-answer">{c.coverAnswer}</p>
              <RailBenefits
                className="emc-benefits"
                label={c.coverHeading}
                source="ai_course_cover"
                benefits={c.cover.map((item, i) => {
                  const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
                  return { ...item, glyph: <Icon className="size-5" strokeWidth={1.5} /> };
                })}
              />
              <p className="emc-note">{c.coverNote}</p>
            </div>
            <figure className="emc-reel">
              <video
                className="emc-reel__video"
                controls
                playsInline
                preload="none"
                poster="/case-studies/ai-edit-prep-reel.jpg"
                aria-label={c.reelAlt}
              >
                <source src="/case-studies/ai-edit-prep-reel.mp4" type="video/mp4" />
              </video>
              <figcaption className="emc-caption">{c.reelCaption}</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Operación 5 Marcas (Esteban's email, 2026-12-20): the live project the course teaches.
          Day 1 links are the published posts; the Drive project videos are not publicly
          embeddable, so they are not embedded here. */}
      <section className="emc-project" aria-labelledby="emc-project-heading" data-section="ai-course-project">
        <Container size="xl">
          <h2 id="emc-project-heading" className="emc-h2">
            {c.projectHeading}
          </h2>
          <p className="emc-answer">{c.projectAnswer}</p>
          <p className="emc-body">{c.projectBody}</p>
          <div className="emc-actions">
            {c.projectLinks.map((link) => (
              <a
                key={link.cta}
                className="emc-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={link.cta}
              >
                {link.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
          <NotifyActions locale={locale} place="project" />
        </Container>
      </section>

      {/* Price and status: the figure leads, the words sit under it. */}
      <section className="emc-price" aria-labelledby="emc-price-heading" data-section="ai-course-price">
        <Container size="xl">
          <div className="emc-price__grid">
            <p className="emc-figure" aria-hidden="true">
              <span className="emc-figure__amount">{c.priceFigure}</span>
              <span className="emc-figure__unit">{c.priceUnit}</span>
            </p>
            <div>
              <h2 id="emc-price-heading" className="emc-h2">
                {c.priceHeading}
              </h2>
              <p className="emc-answer">{c.priceAnswer}</p>
              <p className="emc-body">{c.priceDetail}</p>
              <p className="emc-body">{c.launchLine}</p>
              <NotifyActions locale={locale} place="price" />
            </div>
          </div>
        </Container>
      </section>

      <section className="emc-faq" aria-labelledby="emc-faq-heading" data-section="ai-course-faq">
        <Container size="xl">
          <h2 id="emc-faq-heading" className="emc-h2">
            {c.faqHeading}
          </h2>
          <RailFaq
            className="emc-faq__list"
            source="ai_course_faq"
            items={c.faqs.map((faq, i) => ({ id: `faq-${i + 1}`, question: faq.question, answer: faq.answer, defaultOpen: i === 0 }))}
          />
        </Container>
      </section>

      <section className="emc-related" aria-labelledby="emc-related-heading" data-section="ai-course-related">
        <Container size="xl">
          <h2 id="emc-related-heading" className="emc-h3">
            {c.relatedHeading}
          </h2>
          <p className="emc-body">{c.relatedBody}</p>
          <div className="emc-actions">
            <Link className="emc-link" href={c.relatedHref} data-cta="ai_course_related_ai_commercial">
              {c.relatedLink}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link className="emc-link" href={c.servicesHref} data-cta="ai_course_related_services">
              {c.servicesLink}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <PageUpdated path={path} locale={locale} className="emc-updated" />
        </Container>
      </section>
    </main>
  );
}

/** Small band linking the AI commercial service pages to the course waitlist. */
export function CourseTeaser({ locale, teaser }: { locale: CourseLocale; teaser: { heading: string; body: string; link: string } }) {
  return (
    <section className="emc-teaser" aria-labelledby="emc-teaser-heading" data-section="ai-course-teaser">
      <Container size="xl">
        <div className="emc-teaser__inner">
          <div>
            <h2 id="emc-teaser-heading" className="emc-h3">
              {teaser.heading}
            </h2>
            <p className="emc-body">{teaser.body}</p>
          </div>
          <Link className="emc-link" href={COURSE_PATHS[locale]} data-cta="ai_commercial_course_teaser">
            {teaser.link}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
