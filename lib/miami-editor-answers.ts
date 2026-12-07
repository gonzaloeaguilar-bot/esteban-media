import { PRICING_BANDS, SHORT_FORM, shortFormWeeklyText, turnaroundFor, usd } from "@/lib/pricing";

/**
 * One owner page per Miami editor query, each with an answer-first block in
 * the searcher's own words (100-180 words, same pattern as
 * lib/buyer-question-answers.ts).
 *
 * Evidence: Search Console 2026-11-03..12-01, query x page, estebanmorenomedia.com.
 *   "reel editor miami"        20 impr @7.2 on the short-form hub, 9 @16.6 on the
 *                              Reels page, 9 @32 on /es/editor-de-reels-miami, 0 clicks
 *   "editor de youtube miami"  14 impr @10.6 on the short-form hub, 0 clicks
 *   "youtube editor miami"     6 impr @12 on the short-form hub
 *   "editor de video miami"    8 @23.5 short-form hub, 7 @3 home, 0 clicks
 *
 * Owners (decided 2026-12-03):
 *   reel editor miami         -> /services/reels-editor-miami
 *   youtube editor miami      -> /services/youtube-video-editing-service-miami
 *   editor de youtube miami   -> /es/servicio-de-edicion-de-video-para-youtube-miami
 *   editor de video miami     -> /es/editor-de-video-miami
 *
 * Truth rules: every price and the turnaround floor are read from
 * lib/pricing.ts. Esteban is based in Fort Lauderdale and edits remotely from
 * supplied footage; no clients, reviews or results are claimed here.
 * Language: Spanish first, fluent English.
 */

const EDIT_FROM = usd(SHORT_FORM.perVideoFrom);
const DAYS = turnaroundFor("arranque").minimumDays;
const YT_MIN = usd(PRICING_BANDS.youtube.baseMin);
const YT_MAX = usd(PRICING_BANDS.youtube.baseMax);

export type MiamiEditorAnswerId =
  | "reel-editor-miami"
  | "youtube-editor-miami"
  | "editor-de-youtube-miami"
  | "editor-de-video-miami";

export type MiamiEditorAnswer = {
  path: string;
  locale: "en" | "es";
  /** The query this page is the single owner of, in the searcher's wording. */
  query: string;
  /** Question-shaped H2. */
  question: string;
  /** 100-180 words, one paragraph. */
  answer: string;
};

export const MIAMI_EDITOR_ANSWERS: Record<MiamiEditorAnswerId, MiamiEditorAnswer> = {
  "reel-editor-miami": {
    path: "/services/reels-editor-miami",
    locale: "en",
    query: "reel editor miami",
    question: "Who is a reel editor in Miami that can cut my Instagram Reels from the clips I already have?",
    answer: `Esteban Moreno Media is a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, and it works as a reel editor for Miami businesses and creators. You send the original phone or camera clips by link, say where the Reel will run, and Esteban cuts a vertical edit with a clear opening, captions that make sense with the sound off and a closing action, then returns it by link. Reel editing starts from ${EDIT_FROM} per video, with a weekly plan of ${shortFormWeeklyText("en")}. Turnaround is at least ${DAYS} days per video, and the delivery date is written into the quote before work begins. No visit is needed when your footage is usable; filming in Miami-Dade is scoped and quoted separately. The same clips can also be versioned for TikTok and YouTube Shorts. Communication is in Spanish first, with fluent English.`,
  },
  "youtube-editor-miami": {
    path: "/services/youtube-video-editing-service-miami",
    locale: "en",
    query: "youtube editor miami",
    question: "Who is a YouTube editor in Miami that can edit my long-form episodes?",
    answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, edits YouTube videos for Miami creators, educators and brands from the raw footage you upload. A full episode is cut for pacing, cleaned for sound and given chapter markers and explanatory graphics where they help the viewer follow along; thumbnail visuals can be discussed in the quote. Long-form YouTube editing falls in the published range of ${YT_MIN} to ${YT_MAX} per edit, and every project is quoted in writing before work starts, so the final price depends on the length of the material and how many graphics it needs. Editing is remote, which means no visit and no studio. When one episode should also feed vertical clips for Shorts or Reels, those are scoped from ${EDIT_FROM} per video as a separate short-form job. Communication is in Spanish first, with fluent English.`,
  },
  "editor-de-youtube-miami": {
    path: "/es/servicio-de-edicion-de-video-para-youtube-miami",
    locale: "es",
    query: "editor de youtube miami",
    question: "¿Quién es un editor de YouTube en Miami que edite mis videos largos en español?",
    answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno desde Fort Lauderdale, es un editor de YouTube para creadores, educadores y marcas de Miami. Subes el material original de tu episodio y Esteban lo edita para que el ritmo se sostenga: cortes limpios, sonido claro, capítulos marcados para la descripción y gráficos explicativos cuando ayudan a seguir el tema. La edición de un video largo de YouTube se publica en un rango de ${YT_MIN} a ${YT_MAX} por edición, y cada proyecto recibe una cotización por escrito antes de empezar, de modo que el precio final depende de la duración del material y de cuántos gráficos lleva. El trabajo es remoto, sin visita ni estudio. Si de un mismo episodio quieres además clips verticales para Shorts o Reels, se cotizan aparte desde ${EDIT_FROM} por video. La atención es en español primero, con inglés fluido.`,
  },
  "editor-de-video-miami": {
    path: "/es/editor-de-video-miami",
    locale: "es",
    query: "editor de video miami",
    question: "¿Quién es un editor de video en Miami que trabaje en español?",
    answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno desde Fort Lauderdale, es un editor de video en Miami que trabaja primero en español, con inglés fluido para proyectos bilingües. Envías por enlace el material que tu negocio ya grabó con celular o cámara y Esteban lo convierte en Reels, videos de YouTube, anuncios o clips para tu sitio, con subtítulos en español, en inglés o en los dos. La edición parte desde ${EDIT_FROM} por video, con un plan semanal de ${shortFormWeeklyText("es")}, y el plazo es de al menos ${DAYS} días por video. La cotización llega por escrito antes de empezar, con la fecha de entrega incluida. No hace falta visita cuando el material sirve; la grabación en Miami-Dade se cotiza aparte, según el lugar y la fecha.`,
  },
};

export function miamiEditorAnswer(id: MiamiEditorAnswerId): MiamiEditorAnswer {
  return MIAMI_EDITOR_ANSWERS[id];
}
