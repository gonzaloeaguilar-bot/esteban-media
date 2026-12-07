/**
 * Tool-answer pages (2026-12-07): four free calculators / templates, each an
 * answer-first page with the working tool on it, EN + ES.
 *
 * Demand evidence (vault client-esteban-media wiki/esteban-gaps-and-hot-lanes-2026-12-07.md,
 * Google autocomplete read 2026-12-07 plus Search Console live API 28 days to
 * 2026-12-05): 'how many words is a 10 minute video', 'words per minute
 * voiceover', 'instagram / tiktok safe zone template / overlay / png',
 * 'thumbnail size youtube', 'video file size calculator', 'how long does it take
 * to upload a 45 minute video on youtube', ES 'tamano de miniatura de youtube',
 * 'zona segura tiktok e instagram'. Recorded per URL in
 * config/indexable-inventory-freeze.json.
 *
 * Claim discipline.
 *   - Arithmetic only, computed below from the same functions the client tools
 *     use, so the served sentence and the live calculator cannot disagree.
 *   - Words per minute is an INPUT. 130 / 150 / 170 are the presets of this
 *     site's script timer (components/daily-script-timer.tsx), labelled as
 *     presets, not as a measured average.
 *   - Bitrates and audio rates are YouTube Help "YouTube recommended upload
 *     encoding settings" (support.google.com/youtube/answer/1722171), SDR,
 *     standard frame rate, read 2026-12-07.
 *   - Thumbnail numbers are YouTube Help "Add custom thumbnails on YouTube"
 *     (support.google.com/youtube/answer/72431), read 2026-12-07.
 *   - Safe zones: no platform pixel figure was found on a readable official
 *     page on 2026-12-07 (YouTube Help has none; ads.tiktok.com answered 403 to
 *     a browser and a stealth fetcher returned an article-not-found shell;
 *     facebook.com/business ad-guide URLs returned 404). So the overlay margin
 *     is Esteban Moreno Media's OWN working margin, labelled as such, and no
 *     platform figure is drawn or claimed.
 *   - No price is shown on these pages; no result or client story is invented.
 */

export const TOOL_READ_DATE = "2026-12-07";

// ---- calculators (shared by the server copy and the client tools) ----------
export const WPM_PRESETS = [130, 150, 170] as const;
export const WORD_LENGTHS_MIN = [5, 10, 15, 20, 30, 60] as const;

export function wordsFor(minutes: number, wpm: number): number {
  return Math.round(minutes * wpm);
}

/** File size in megabytes (1 MB = 8 megabits): (video Mbps + audio kbps/1000) x seconds / 8. */
export function sizeMb(minutes: number, videoMbps: number, audioKbps: number): number {
  return ((videoMbps + audioKbps / 1000) * minutes * 60) / 8;
}

/** Seconds to send `mb` megabytes over `uploadMbps` megabits per second. */
export function uploadSeconds(mb: number, uploadMbps: number): number {
  return (mb * 8) / uploadMbps;
}

export function fmtNum(n: number): string {
  return n.toLocaleString("en-US");
}

export function fmtSize(mb: number): string {
  return mb >= 1000 ? `${(mb / 1000).toFixed(2)} GB` : `${Math.round(mb)} MB`;
}

export function fmtDuration(totalSeconds: number): string {
  const s = Math.round(totalSeconds);
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min ${s % 60} s`;
  const h = Math.floor(s / 3600);
  return `${h} h ${Math.floor((s % 3600) / 60)} min`;
}

/** YouTube Help, SDR, standard frame rate (24, 25, 30). 2160p is a range. */
export const YT_BITRATES = [
  { label: "720p", low: 5, high: 5 },
  { label: "1080p", low: 8, high: 8 },
  { label: "1440p", low: 16, high: 16 },
  { label: "2160p (4K)", low: 35, high: 45 },
] as const;
export const YT_AUDIO_KBPS = { mono: 128, stereo: 384, surround: 512 } as const;
export const UPLOAD_SPEEDS_MBPS = [5, 10, 20, 50, 100] as const;

// Defaults for the server-rendered answer (the client tool starts from these).
export const UPLOAD_DEFAULT = { minutes: 10, videoMbps: 8, audioKbps: 384, uploadMbps: 20 } as const;
const d = UPLOAD_DEFAULT;
const defaultMb = sizeMb(d.minutes, d.videoMbps, d.audioKbps);
const defaultSecs = uploadSeconds(defaultMb, d.uploadMbps);
const mb45 = sizeMb(45, d.videoMbps, d.audioKbps);
const secs45 = uploadSeconds(mb45, d.uploadMbps);

/** Our own working margin for the overlays. Keep in step with scripts/generate-safe-zone-overlays.py. */
export const SAFE_ZONE = { width: 1080, height: 1920, top: 250, bottom: 670, side: 120 } as const;
export const SAFE_ZONE_FILES = [
  { id: "instagram-reels", platform: "Instagram Reels", file: "/safe-zones/instagram-reels-safe-zone-overlay-1080x1920.png" },
  { id: "tiktok", platform: "TikTok", file: "/safe-zones/tiktok-safe-zone-overlay-1080x1920.png" },
  { id: "youtube-shorts", platform: "YouTube Shorts", file: "/safe-zones/youtube-shorts-safe-zone-overlay-1080x1920.png" },
] as const;
const szW = SAFE_ZONE.width - 2 * SAFE_ZONE.side;
const szH = SAFE_ZONE.height - SAFE_ZONE.top - SAFE_ZONE.bottom;

export const THUMB = {
  videoRec: "3840 x 2160",
  shortsRec: "2160 x 3840",
  videoMinWidth: 640,
  shortsMinHeight: 640,
  mobileVideoMb: 50,
  mobilePodcastMb: 10,
  desktopMb: 50,
} as const;

// ---- types -----------------------------------------------------------------
export type ToolKind = "words" | "safezone" | "upload" | "thumbnail";

export type ToolSection = {
  heading: string;
  paragraphs: readonly string[];
  table?: {
    caption: string;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
};

export type ToolSource = { label: string; url: string };

export type ToolCopy = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  breadcrumb: string;
  answer: string;
  toolHeading: string;
  sections: readonly ToolSection[];
  fold: { summary: string; paragraphs: readonly string[] };
  faqs: readonly { question: string; answer: string }[];
  sources: readonly ToolSource[];
  sourcesHeading: string;
  readLabel: string;
  related: readonly { href: string; label: string }[];
  relatedHeading: string;
  faqHeading: string;
};

export type ToolPage = { id: string; kind: ToolKind; en: ToolCopy; es: ToolCopy };

const YT_UPLOAD = "https://support.google.com/youtube/answer/1722171";
const YT_THUMB = "https://support.google.com/youtube/answer/72431";
const YT_CTR = "https://support.google.com/youtube/answer/7628154";
const YT_SHORTS3 = "https://support.google.com/youtube/answer/15424877";
const YT_SHORTS = "https://support.google.com/youtube/answer/10059070";

// ---- tables built from the calculators ------------------------------------
const wordsRows = WORD_LENGTHS_MIN.map((m) => [`${m} min`, ...WPM_PRESETS.map((w) => fmtNum(wordsFor(m, w)))]);

const sizeRows = YT_BITRATES.map((b) => {
  const lo = sizeMb(10, b.low, YT_AUDIO_KBPS.stereo);
  const hi = sizeMb(10, b.high, YT_AUDIO_KBPS.stereo);
  return [
    b.label,
    b.low === b.high ? `${b.low} Mbps` : `${b.low} to ${b.high} Mbps`,
    b.low === b.high ? fmtSize(lo) : `${fmtSize(lo)} to ${fmtSize(hi)}`,
  ];
});
const speedRows = UPLOAD_SPEEDS_MBPS.map((s) => [`${s} Mbps`, fmtDuration(uploadSeconds(defaultMb, s)), fmtDuration(uploadSeconds(mb45, s))]);

const thumbRowsEn = [
  ["Video (16:9)", THUMB.videoRec, `${THUMB.videoMinWidth} px wide`, `${THUMB.mobileVideoMb} MB on mobile and desktop`],
  ["Short (9:16)", THUMB.shortsRec, `${THUMB.shortsMinHeight} px tall`, `${THUMB.desktopMb} MB on desktop`],
  ["Podcast playlist (1:1)", "No pixel size stated", "Aspect ratio 1:1", `${THUMB.mobilePodcastMb} MB on mobile, ${THUMB.desktopMb} MB on desktop`],
];
const thumbRowsEs = [
  ["Video (16:9)", THUMB.videoRec, `${THUMB.videoMinWidth} px de ancho`, `${THUMB.mobileVideoMb} MB en celular y en computadora`],
  ["Short (9:16)", THUMB.shortsRec, `${THUMB.shortsMinHeight} px de alto`, `${THUMB.desktopMb} MB en computadora`],
  ["Lista de podcast (1:1)", "No indica tamaño en píxeles", "Proporción 1:1", `${THUMB.mobilePodcastMb} MB en celular, ${THUMB.desktopMb} MB en computadora`],
];

// ---- the four pages --------------------------------------------------------
export const toolPages: readonly ToolPage[] = [
  // ------------------------------------------------------------------ words
  {
    id: "words-in-a-video",
    kind: "words",
    en: {
      path: "/how-many-words-is-a-10-minute-video",
      metaTitle: "How Many Words Is a 10-Minute Video? Calculator",
      metaDescription:
        "A 10-minute video is about 1,500 words at 150 words per minute (1,300 slow, 1,700 fast). Set your own pace and length in the free calculator.",
      h1: "How many words is a 10-minute video?",
      eyebrow: "Free tool / Script length",
      breadcrumb: "Words in a 10-minute video",
      answer:
        "A 10-minute video holds about 1,500 spoken words at 150 words per minute. A calm 130 words per minute gives 1,300 words and an upbeat 170 gives 1,700. Set your own pace and length in the calculator, and read the table for other lengths.",
      toolHeading: "Words-per-minute calculator",
      sections: [
        {
          heading: "How many words is a 10-minute video at different speaking speeds?",
          paragraphs: [
            "Multiply the minutes by the words you speak per minute. Ten minutes at 130 words per minute is 1,300 words, at 150 it is 1,500 and at 170 it is 1,700. Those three paces are the presets in our free script timer. They are round working figures, not a measured average of every speaker, so treat them as a starting point and replace them with your own pace. The table gives the same arithmetic for other lengths, from a 5-minute explainer to a 60-minute talk. A script written for 1,500 words will not fill 10 minutes if you add long pauses or silent demonstrations, and it will run over if you speak faster than you planned. That is why the pace is an input here and not a fixed number.",
          ],
          table: {
            caption: "Spoken words by video length and speaking pace",
            headers: ["Video length", "130 words per minute", "150 words per minute", "170 words per minute"],
            rows: wordsRows,
          },
        },
        {
          heading: "How do you measure your own speaking pace?",
          paragraphs: [
            "Read a finished paragraph out loud at the speed you would use on camera, with a timer running, and stop after exactly 60 seconds. Count the words you read. That number is your pace in words per minute for this kind of delivery. Do it twice, because the second read is usually closer to how you will sound once you are comfortable. Teaching an idea, telling a story and reading a list feel different, so measure the style you plan to record. Type your number into the pace box of the calculator above and the page does the rest. If you would rather not read aloud, paste the draft into the [script timer](/daily-script-timer), which counts the words and estimates the speaking time from the pace you choose.",
          ],
        },
        {
          heading: "Does a 10-minute video need 1,500 words if it has pauses and b-roll?",
          paragraphs: [
            "No, and this is where many scripts go wrong. The 1,500-word figure assumes you talk for the whole 10 minutes. Real videos breathe: a pause after a key sentence, a few seconds of b-roll with no voice, a title card, an intro. Add up the seconds of silence you plan, subtract them from the total length, and multiply what is left by your pace. A 10-minute video with 90 seconds of planned silence has 8.5 minutes of speech, which is about 1,275 words at 150 words per minute. Write to that number, record it, then time the real take. Editing also removes breaths and mistakes, so a recording can finish shorter than the script suggested. For the editing side, see [how long it takes to edit a 10-minute video](/guides/how-long-does-it-take-to-edit-a-10-minute-video).",
          ],
        },
        {
          heading: "How many words fit in a 60-second Short or a 30-second Reel?",
          paragraphs: [
            "Divide the same way. Sixty seconds is one minute, so the word count equals your pace: about 150 words at 150 words per minute, and about 75 words for a 30-second Reel. Short scripts are where trimming matters most, because every extra sentence takes a larger share of the video and a rushed delivery is harder to follow with the sound off. The [script pacing calculator](/daily-script-pacing-calculator) is built for these lengths, and the [script timer](/daily-script-timer) lets you paste a draft and see the time. When the video is finished, [how to style captions for better readability on Instagram Reels](/guides/best-caption-styles-for-instagram-reels) covers the words on screen.",
          ],
        },
      ],
      fold: {
        summary: "The formula and a worked example",
        paragraphs: [
          "Words = minutes x words per minute. Minutes = words / words per minute. Every number on this page comes from those two lines and nothing else; there is no hidden adjustment.",
          "Worked example: a finished script of 1,800 words read at 150 words per minute takes 12 minutes (1,800 / 150). The same script at 170 words per minute takes 10 minutes 35 seconds (1,800 / 170 = 10.59 minutes), and at 130 it takes 13 minutes 51 seconds. Speaking about 13 percent faster (170 instead of 150 words per minute) shortens the finished video by about 12 percent, but it does not save that share of the time you spend recording, because retakes and breaths still happen, but it does move the finished length.",
        ],
      },
      faqs: [
        {
          question: "How many words is a 10-minute YouTube video?",
          answer:
            "About 1,500 words if you speak for the whole 10 minutes at 150 words per minute. At 130 it is 1,300 words and at 170 it is 1,700. Planned pauses and b-roll without voice lower the number.",
        },
        {
          question: "How many words is a 5-minute video?",
          answer: "About 750 words at 150 words per minute, 650 at 130 and 850 at 170.",
        },
        {
          question: "How many words is a 15-minute video?",
          answer: "About 2,250 words at 150 words per minute, 1,950 at 130 and 2,550 at 170.",
        },
        {
          question: "What is a normal speaking speed for video?",
          answer:
            "There is no single official figure. People speak at different speeds and the style of the video changes it. This page uses 130, 150 and 170 words per minute as presets and lets you type your own, measured by reading aloud for 60 seconds.",
        },
      ],
      sources: [],
      sourcesHeading: "Sources",
      readLabel: "read",
      related: [
        { href: "/daily-script-timer", label: "Video script timer" },
        { href: "/daily-script-pacing-calculator", label: "Script pacing calculator" },
        { href: "/guides/how-long-does-it-take-to-edit-a-10-minute-video", label: "How long does it take to edit a 10-minute video?" },
        { href: "/services/how-much-does-a-youtube-editor-cost", label: "How much does a YouTube editor cost?" },
      ],
      relatedHeading: "Related tools and guides",
      faqHeading: "Questions about video length and word count",
    },
    es: {
      path: "/es/cuantas-palabras-son-10-minutos-de-video",
      metaTitle: "¿Cuántas palabras son 10 minutos de video? Calculadora",
      metaDescription:
        "Un video de 10 minutos tiene unas 1,500 palabras a 150 por minuto (1,300 lento, 1,700 rápido). Calcula con tu propio ritmo y duración, gratis.",
      h1: "¿Cuántas palabras son 10 minutos de video?",
      eyebrow: "Herramienta gratis / Largo del guion",
      breadcrumb: "Palabras en 10 minutos de video",
      answer:
        "Un video de 10 minutos tiene unas 1,500 palabras habladas a 150 palabras por minuto. A un ritmo calmado de 130 son 1,300 palabras y a uno dinámico de 170 son 1,700. Pon tu propio ritmo y duración en la calculadora y mira la tabla para otras duraciones.",
      toolHeading: "Calculadora de palabras por minuto",
      sections: [
        {
          heading: "¿Cuántas palabras son 10 minutos de video a distintas velocidades?",
          paragraphs: [
            "Multiplica los minutos por las palabras que dices por minuto. Diez minutos a 130 palabras por minuto son 1,300 palabras, a 150 son 1,500 y a 170 son 1,700. Esos tres ritmos son los preajustes de nuestro temporizador de guiones gratis. Son cifras de trabajo redondas, no el promedio medido de todas las personas, así que úsalas como punto de partida y cámbialas por tu propio ritmo. La tabla muestra la misma cuenta para otras duraciones, desde una explicación de 5 minutos hasta una charla de 60. Un guion de 1,500 palabras no llena 10 minutos si añades pausas largas o demostraciones sin hablar, y se pasa si hablas más rápido de lo planeado. Por eso el ritmo es un dato que tú escribes y no un número fijo.",
          ],
          table: {
            caption: "Palabras habladas según la duración del video y el ritmo",
            headers: ["Duración del video", "130 palabras por minuto", "150 palabras por minuto", "170 palabras por minuto"],
            rows: wordsRows,
          },
        },
        {
          heading: "¿Cómo medir tu propio ritmo al hablar?",
          paragraphs: [
            "Lee en voz alta un párrafo ya escrito a la velocidad que usarías frente a la cámara, con un cronómetro, y para exactamente a los 60 segundos. Cuenta las palabras que leíste. Ese número es tu ritmo en palabras por minuto para este tipo de entrega. Hazlo dos veces, porque la segunda lectura suele parecerse más a cómo sonarás cuando estés cómodo. Explicar una idea, contar una historia y leer una lista se sienten distinto, así que mide el estilo que piensas grabar. Escribe tu número en la casilla de ritmo de la calculadora y la página hace el resto. Si prefieres no leer en voz alta, pega el borrador en el [temporizador de guiones](/es/temporizador-de-guiones-de-video), que cuenta las palabras y estima el tiempo de habla con el ritmo que elijas.",
          ],
        },
        {
          heading: "¿Un video de 10 minutos necesita 1,500 palabras si tiene pausas y material de apoyo?",
          paragraphs: [
            "No, y aquí se equivocan muchos guiones. La cifra de 1,500 palabras supone que hablas durante los 10 minutos completos. Un video real respira: una pausa después de una frase clave, unos segundos de material de apoyo sin voz, una tarjeta de título, una introducción. Suma los segundos de silencio que planeas, réstalos de la duración total y multiplica lo que queda por tu ritmo. Un video de 10 minutos con 90 segundos de silencio planeado tiene 8.5 minutos de habla, unas 1,275 palabras a 150 por minuto. Escribe para ese número, grábalo y luego cronometra la toma real. La edición también quita respiraciones y errores, así que la grabación puede quedar más corta de lo que sugería el guion. Para la parte de edición, mira [cuánto tarda editar un video de 10 minutos](/es/guias/cuanto-tarda-editar-un-video-de-10-minutos).",
          ],
        },
        {
          heading: "¿Cuántas palabras caben en un Short de 60 segundos o un Reel de 30?",
          paragraphs: [
            "Se divide igual. Sesenta segundos son un minuto, así que las palabras son iguales a tu ritmo: unas 150 palabras a 150 por minuto y unas 75 para un Reel de 30 segundos. En los guiones cortos recortar importa más, porque cada frase de más ocupa una parte mayor del video y una lectura apurada se entiende peor sin sonido. La [calculadora de ritmo de guion](/es/calculadora-de-ritmo-de-video) está pensada para esas duraciones y el [temporizador de guiones](/es/temporizador-de-guiones-de-video) te deja pegar un borrador y ver el tiempo. Cuando el video esté listo, [qué estilo de subtítulos usar en Reels](/es/guias/mejores-estilos-de-subtitulos-para-reels) cubre las palabras en pantalla.",
          ],
        },
      ],
      fold: {
        summary: "La fórmula y un ejemplo resuelto",
        paragraphs: [
          "Palabras = minutos x palabras por minuto. Minutos = palabras / palabras por minuto. Todos los números de esta página salen de esas dos líneas y de nada más; no hay ningún ajuste oculto.",
          "Ejemplo: un guion terminado de 1,800 palabras leído a 150 por minuto dura 12 minutos (1,800 / 150). El mismo guion a 170 por minuto dura 10 minutos 35 segundos (1,800 / 170 = 10.59 minutos) y a 130 dura 13 minutos 51 segundos. Hablar un 13 por ciento más rápido (170 en lugar de 150 palabras por minuto) acorta el video terminado cerca de un 12 por ciento, pero no ahorra ese porcentaje del tiempo que pasas grabando, porque las repeticiones y las respiraciones siguen ocurriendo, pero sí cambia la duración final.",
        ],
      },
      faqs: [
        {
          question: "¿Cuántas palabras son 10 minutos de video en YouTube?",
          answer:
            "Unas 1,500 palabras si hablas los 10 minutos completos a 150 palabras por minuto. A 130 son 1,300 y a 170 son 1,700. Las pausas planeadas y el material de apoyo sin voz bajan el número.",
        },
        {
          question: "¿Cuántas palabras son 5 minutos de video?",
          answer: "Unas 750 palabras a 150 por minuto, 650 a 130 y 850 a 170.",
        },
        {
          question: "¿Cuántas palabras son 15 minutos de video?",
          answer: "Unas 2,250 palabras a 150 por minuto, 1,950 a 130 y 2,550 a 170.",
        },
        {
          question: "¿Cuál es una velocidad normal al hablar en un video?",
          answer:
            "No hay una cifra oficial única. Cada persona habla a distinta velocidad y el estilo del video la cambia. Esta página usa 130, 150 y 170 palabras por minuto como preajustes y te deja escribir la tuya, medida leyendo en voz alta durante 60 segundos.",
        },
      ],
      sources: [],
      sourcesHeading: "Fuentes",
      readLabel: "leído",
      related: [
        { href: "/es/temporizador-de-guiones-de-video", label: "Temporizador de guiones de video" },
        { href: "/es/calculadora-de-ritmo-de-video", label: "Calculadora de ritmo de guion" },
        { href: "/es/guias/cuanto-tarda-editar-un-video-de-10-minutos", label: "¿Cuánto tarda editar un video de 10 minutos?" },
        { href: "/es/cuanto-cuesta-un-editor-de-youtube", label: "¿Cuánto cuesta un editor de YouTube?" },
      ],
      relatedHeading: "Herramientas y guías relacionadas",
      faqHeading: "Preguntas sobre duración y número de palabras",
    },
  },

  // -------------------------------------------------------------- safe zone
  {
    id: "safe-zone-template",
    kind: "safezone",
    en: {
      path: "/instagram-tiktok-youtube-shorts-safe-zone-template",
      metaTitle: "Free Safe Zone Overlay PNG: Reels, TikTok, Shorts",
      metaDescription:
        "Download free 1080 x 1920 safe-zone overlay PNGs for Instagram Reels, TikTok and YouTube Shorts, with the margin explained and how to use it in your editor.",
      h1: "Safe zone template for Instagram Reels, TikTok and YouTube Shorts",
      eyebrow: "Free download / Vertical video",
      breadcrumb: "Safe zone template",
      answer: `Download the free 1080 x 1920 overlay for your platform, lay it over your edit, keep captions and faces inside the marked centre and delete it before you export. The margin is Esteban Moreno Media's own working margin, not a platform measurement: ${SAFE_ZONE.top} px clear at the top, ${SAFE_ZONE.bottom} px at the bottom and ${SAFE_ZONE.side} px on each side. Preview in the app before you publish.`,
      toolHeading: "Download the overlay PNGs",
      sections: [
        {
          heading: "What is a safe zone for vertical video?",
          paragraphs: [
            "A safe zone is the part of a vertical frame that app buttons, account names and the caption bar are least likely to cover. Reels, TikTok and Shorts each draw their own interface over your video, so text placed too low, too high or too close to the right edge can be hidden. The apps change their layouts from time to time, which is why the only dependable check is to preview the finished edit inside the app. An overlay does not replace that check; it makes it faster, because you design with the margin in view and confirm once at the end. This page gives you one PNG per platform at 1080 x 1920, a common 9:16 export size, with a see-through middle so you can lay it over your timeline.",
          ],
        },
        {
          heading: "What do the platforms publish about safe areas?",
          paragraphs: [
            `YouTube Help describes Shorts as videos with a square or vertical aspect ratio up to three minutes long (read ${TOOL_READ_DATE}), and recommends a 9:16 thumbnail for them. We did not find a pixel measurement for the in-app buttons on the YouTube Help pages we read that day. The TikTok for Business help centre did not return a readable article to us, and the Meta ad-guide addresses we tried returned a page-not-found message. So we do not present any pixel figure as a platform rule. If a platform publishes one that we could not read, use it instead of ours and check the date on it.`,
          ],
        },
        {
          heading: "What margin does the overlay use?",
          paragraphs: [
            `The overlay keeps ${SAFE_ZONE.top} px clear at the top, ${SAFE_ZONE.bottom} px at the bottom and ${SAFE_ZONE.side} px on the left and right of a ${SAFE_ZONE.width} x ${SAFE_ZONE.height} frame, which leaves a working area of ${szW} x ${szH} px in the middle. These are our own working numbers, chosen to be generous on purpose: giving up some of the frame costs less than a caption hidden behind a button. If your preview in the app shows more free space, use it. The three files share one shape so that a single edit can pass on all three apps. The platform name printed in each file is a label only; it does not mean that app measured or approved the margin.`,
          ],
        },
        {
          heading: "How do you use the overlay in Premiere Pro, CapCut or DaVinci Resolve?",
          paragraphs: [
            "Set the project to 1080 x 1920, import the PNG and place it on the top video track above every clip, stretched over the whole frame. Place captions, titles, faces and logos inside the clear middle while you edit. Before you export, turn the overlay track off or delete it, because the PNG is for you and must not appear in the published video. Export, then check the result in the app itself: use the app's draft or private option if it has one, and look at it on a real phone with the interface showing. If a caption sits near an edge of the clear area, move it inward. The [caption styles guide](/guides/best-caption-styles-for-instagram-reels) explains how to style the words once they are in position.",
          ],
        },
      ],
      fold: {
        summary: "What we checked and what we could not confirm",
        paragraphs: [
          `Read ${TOOL_READ_DATE}: YouTube Help, "Understand three-minute YouTube Shorts" and "Get started creating YouTube Shorts" (square or vertical videos up to three minutes count as Shorts; neither page states a pixel measurement for the in-app buttons). TikTok's help centre could not be read when we checked, so the margins on this page are our own working margins, and Meta's ad-guide pages could not be found.`,
          "Nothing on this page claims a measurement belongs to Instagram, TikTok or YouTube. The numbers are ours, they are labelled that way inside each PNG.",
        ],
      },
      faqs: [
        {
          question: "Is there an official safe zone template from Instagram, TikTok or YouTube?",
          answer: `We did not find a pixel-level template on the official help pages we could read on ${TOOL_READ_DATE}. The overlays here use Esteban Moreno Media's own working margin and say so on the image.`,
        },
        {
          question: "What size should a Reel, TikTok or Short be?",
          answer: `The overlays are 1080 x 1920 pixels, which is 9:16. YouTube Help says a square or vertical video up to three minutes long is categorized as a Short (read ${TOOL_READ_DATE}).`,
        },
        {
          question: "Should I export my video with the overlay on?",
          answer: "No. The overlay is a guide for editing. Hide or delete it before you export, then preview the file in the app.",
        },
        {
          question: "Can I use the PNG files for free?",
          answer: "Yes. Download them, use them in your own edits and share the page with other creators.",
        },
      ],
      sources: [
        { label: "YouTube Help: Understand three-minute YouTube Shorts", url: YT_SHORTS3 },
        { label: "YouTube Help: Get started creating YouTube Shorts", url: YT_SHORTS },
        { label: "YouTube Help: Add custom thumbnails on YouTube (recommends a 9:16 thumbnail for Shorts)", url: YT_THUMB },
      ],
      sourcesHeading: "Sources",
      readLabel: "read",
      related: [
        { href: "/guides/vertical-horizontal-video-exports-and-safe-zones", label: "Vertical and horizontal video exports: a safe-zone guide" },
        { href: "/guides/best-caption-styles-for-instagram-reels", label: "How to style captions for better readability on Instagram Reels" },
        { href: "/guides/how-to-add-captions-to-a-video-for-instagram", label: "How to add captions to a video for Instagram" },
        { href: "/services/small-edits-for-creators", label: "Small edits for creators" },
      ],
      relatedHeading: "Related guides and services",
      faqHeading: "Questions about safe zones",
    },
    es: {
      path: "/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts",
      metaTitle: "Plantilla de zona segura gratis: Reels, TikTok, Shorts",
      metaDescription:
        "Descarga gratis plantillas PNG de zona segura de 1080 x 1920 para Instagram Reels, TikTok y YouTube Shorts, con el margen explicado y cómo usarlas al editar.",
      h1: "Plantilla de zona segura para Instagram Reels, TikTok y YouTube Shorts",
      eyebrow: "Descarga gratis / Video vertical",
      breadcrumb: "Plantilla de zona segura",
      answer: `Descarga la plantilla de 1080 x 1920 de tu plataforma, ponla sobre tu edición, deja los subtítulos y las caras dentro del centro marcado y bórrala antes de exportar. El margen es el margen de trabajo propio de Esteban Moreno Media, no una medida de la plataforma: ${SAFE_ZONE.top} px libres arriba, ${SAFE_ZONE.bottom} px abajo y ${SAFE_ZONE.side} px a cada lado. Antes de publicar, revísalo en la app.`,
      toolHeading: "Descarga las plantillas PNG",
      sections: [
        {
          heading: "¿Qué es una zona segura en video vertical?",
          paragraphs: [
            "Una zona segura es la parte del cuadro vertical que los botones de la app, los nombres de cuenta y la barra de texto tienen menos probabilidad de tapar. Reels, TikTok y Shorts dibujan cada uno su propia interfaz sobre tu video, así que un texto muy abajo, muy arriba o pegado al borde derecho puede quedar escondido. Las apps cambian sus diseños de vez en cuando, y por eso la única comprobación confiable es ver el video terminado dentro de la app. La plantilla no reemplaza esa revisión; la hace más rápida, porque diseñas con el margen a la vista y confirmas una sola vez al final. Esta página te da un PNG por plataforma de 1080 x 1920, un tamaño 9:16 habitual, con el centro transparente para ponerlo sobre tu línea de tiempo.",
          ],
        },
        {
          heading: "¿Qué publican las plataformas sobre las zonas seguras?",
          paragraphs: [
            `La Ayuda de YouTube describe los Shorts como videos de proporción cuadrada o vertical de hasta tres minutos (leído ${TOOL_READ_DATE}) y recomienda una miniatura 9:16 para ellos. No encontramos una medida en píxeles para los botones de la app en las páginas de Ayuda de YouTube que leímos ese día. El centro de ayuda de TikTok for Business no nos devolvió un artículo legible y las direcciones de la guía de anuncios de Meta que probamos mostraron un mensaje de página no encontrada. Por eso no presentamos ninguna cifra en píxeles como regla de una plataforma. Si una plataforma publica una que no pudimos leer, úsala en lugar de la nuestra y revisa su fecha.`,
          ],
        },
        {
          heading: "¿Qué margen usa la plantilla?",
          paragraphs: [
            `La plantilla deja libres ${SAFE_ZONE.top} px arriba, ${SAFE_ZONE.bottom} px abajo y ${SAFE_ZONE.side} px a la izquierda y a la derecha de un cuadro de ${SAFE_ZONE.width} x ${SAFE_ZONE.height}, lo que deja un área de trabajo de ${szW} x ${szH} px en el centro. Son números de trabajo nuestros, elegidos generosos a propósito: perder algo de cuadro cuesta menos que un subtítulo escondido tras un botón. Si tu prueba en la app muestra más espacio libre, úsalo. Los tres archivos tienen la misma forma para que una sola edición sirva en las tres apps. El nombre de la plataforma impreso en cada archivo es solo una etiqueta; no significa que esa app haya medido o aprobado el margen.`,
          ],
        },
        {
          heading: "¿Cómo usar la plantilla en Premiere Pro, CapCut o DaVinci Resolve?",
          paragraphs: [
            "Configura el proyecto a 1080 x 1920, importa el PNG y colócalo en la pista de video superior, encima de todos los clips y estirado sobre todo el cuadro. Mientras editas, pon subtítulos, títulos, caras y logos dentro del centro libre. Antes de exportar, apaga o borra la pista de la plantilla, porque el PNG es para ti y no debe aparecer en el video publicado. Exporta y revisa el resultado en la app misma: usa la opción de borrador o privado si la tiene y míralo en un celular real con la interfaz visible. Si un subtítulo queda cerca del borde del área libre, muévelo hacia adentro. La [guía de estilos de subtítulos](/es/guias/mejores-estilos-de-subtitulos-para-reels) explica cómo darle estilo al texto una vez colocado.",
          ],
        },
      ],
      fold: {
        summary: "Qué revisamos y qué no pudimos confirmar",
        paragraphs: [
          `Leído ${TOOL_READ_DATE}: Ayuda de YouTube, "Understand three-minute YouTube Shorts" y "Get started creating YouTube Shorts" (los videos cuadrados o verticales de hasta tres minutos cuentan como Shorts; ninguna de las dos páginas indica una medida en píxeles para los botones de la app). El centro de ayuda de TikTok no se pudo leer cuando lo revisamos, así que los márgenes de esta página son nuestros márgenes de trabajo, y las páginas de la guía de anuncios de Meta no se encontraron.`,
          "Nada en esta página afirma que una medida pertenezca a Instagram, TikTok o YouTube. Los números son nuestros, así se indica dentro de cada PNG.",
        ],
      },
      faqs: [
        {
          question: "¿Existe una plantilla oficial de zona segura de Instagram, TikTok o YouTube?",
          answer: `No encontramos una plantilla con medidas en píxeles en las páginas de ayuda oficiales que pudimos leer el ${TOOL_READ_DATE}. Estas plantillas usan el margen de trabajo propio de Esteban Moreno Media y lo dicen en la imagen.`,
        },
        {
          question: "¿Qué tamaño debe tener un Reel, un TikTok o un Short?",
          answer: `Las plantillas miden 1080 x 1920 píxeles, es decir, 9:16. La Ayuda de YouTube dice que un video cuadrado o vertical de hasta tres minutos se categoriza como Short (leído ${TOOL_READ_DATE}).`,
        },
        {
          question: "¿Debo exportar el video con la plantilla puesta?",
          answer: "No. La plantilla es una guía para editar. Ocúltala o bórrala antes de exportar y luego prueba el archivo en la app.",
        },
        {
          question: "¿Puedo usar los archivos PNG gratis?",
          answer: "Sí. Descárgalos, úsalos en tus propias ediciones y comparte la página con otros creadores.",
        },
      ],
      sources: [
        { label: "Ayuda de YouTube: Understand three-minute YouTube Shorts", url: YT_SHORTS3 },
        { label: "Ayuda de YouTube: Get started creating YouTube Shorts", url: YT_SHORTS },
        { label: "Ayuda de YouTube: Add custom thumbnails on YouTube (recomienda una miniatura 9:16 para Shorts)", url: YT_THUMB },
      ],
      sourcesHeading: "Fuentes",
      readLabel: "leído",
      related: [
        { href: "/es/guias/video-vertical-horizontal-y-zonas-seguras", label: "Video vertical y horizontal: guía de zonas seguras" },
        { href: "/es/guias/mejores-estilos-de-subtitulos-para-reels", label: "Qué estilo de subtítulos usar en Reels" },
        { href: "/es/guias/como-poner-subtitulos-a-un-video-de-instagram", label: "Cómo poner subtítulos a un video de Instagram" },
        { href: "/es/servicios", label: "Servicios de edición de video" },
      ],
      relatedHeading: "Guías y servicios relacionados",
      faqHeading: "Preguntas sobre zonas seguras",
    },
  },

  // ---------------------------------------------------------------- upload
  {
    id: "upload-time-and-file-size",
    kind: "upload",
    en: {
      path: "/video-file-size-and-upload-time-calculator",
      metaTitle: "Video File Size and Upload Time Calculator",
      metaDescription: `File size = (video + audio bitrate) x seconds / 8. A 10-minute 1080p video is about ${fmtSize(defaultMb)} and uploads in about ${fmtDuration(defaultSecs)} at ${d.uploadMbps} Mbps. Free calculator.`,
      h1: "Video file size and upload time calculator",
      eyebrow: "Free tool / Upload planning",
      breadcrumb: "File size and upload time",
      answer: `File size in megabytes = (video bitrate in Mbps + audio bitrate in Mbps) x length in seconds / 8. Upload time in seconds = file size in megabytes x 8 / your upload speed in Mbps. A 10-minute 1080p video at YouTube's recommended ${d.videoMbps} Mbps with ${d.audioKbps} kbps stereo audio is about ${fmtSize(defaultMb)}, and at ${d.uploadMbps} Mbps it uploads in about ${fmtDuration(defaultSecs)}.`,
      toolHeading: "File size and upload time calculator",
      sections: [
        {
          heading: "How big is a video file?",
          paragraphs: [
            "A video file is the data rate multiplied by the running time. The data rate, called the bitrate, is measured in megabits per second, and there are 8 megabits in a megabyte, so size in megabytes is the bitrate times the seconds divided by 8. Add the audio bitrate to the video bitrate first. The table uses the SDR bitrates YouTube Help recommends for uploads at standard frame rates (24, 25 or 30 frames per second) and stereo audio at 384 kbps, for a 10-minute video. They are upload recommendations, not what your camera records, and camera files are usually larger, so read the real bitrate from your file's properties when you have it.",
          ],
          table: {
            caption: "Size of a 10-minute video at YouTube's recommended upload bitrates (stereo audio)",
            headers: ["Resolution", "Recommended video bitrate", "File size for 10 minutes"],
            rows: sizeRows,
          },
        },
        {
          heading: "How long will my video take to upload?",
          paragraphs: [
            `Divide the file size in megabits by your upload speed in megabits per second. A ${fmtSize(defaultMb)} file is ${fmtNum(Math.round(defaultMb * 8))} megabits, so at ${d.uploadMbps} Mbps it takes ${fmtDuration(defaultSecs)}. Use your upload speed, not your download speed: home connections are often much slower at sending than at receiving, and your internet provider's plan page or a speed test shows both numbers. The table repeats the calculation for the 10-minute file and a 45-minute file at common upload speeds. It measures the sending only. Anything the platform does after the upload finishes is a separate wait that this formula does not cover.`,
          ],
          table: {
            caption: `Upload time at common speeds (${d.videoMbps} Mbps video, ${d.audioKbps} kbps stereo audio)`,
            headers: ["Upload speed", `10-minute file (${fmtSize(defaultMb)})`, `45-minute file (${fmtSize(mb45)})`],
            rows: speedRows,
          },
        },
        {
          heading: "How long does it take to upload a 45-minute video to YouTube?",
          paragraphs: [
            `A 45-minute 1080p video at ${d.videoMbps} Mbps video and ${d.audioKbps} kbps stereo audio is about ${fmtSize(mb45)}: (${d.videoMbps} + ${d.audioKbps / 1000}) x 2,700 seconds / 8. At ${d.uploadMbps} Mbps that file takes ${fmtDuration(secs45)} to send. At 5 Mbps the same file takes ${fmtDuration(uploadSeconds(mb45, 5))}, and at 100 Mbps ${fmtDuration(uploadSeconds(mb45, 100))}. A file straight from the camera at a higher bitrate takes proportionally longer, so a file twice as big takes twice as long. If the upload has to finish before an editor can start, plan the hours, or follow the [fastest way to send large video files to an editor](/guides/fastest-way-to-send-large-video-files-to-editor).`,
          ],
        },
        {
          heading: "Why is my file bigger than the calculator says?",
          paragraphs: [
            "Usually because the file was recorded at a higher bitrate than YouTube recommends for upload. Phones and cameras often record a lot of data per second so the footage can be edited, and an export from an editing program can be set to a bitrate you chose. The calculator is only as accurate as the bitrate you give it, so find the real number in the file's properties, or divide the file size in megabytes by the seconds and multiply by 8 to get megabits per second. The numbers also ignore small amounts of container overhead and any network slowdown during the upload. Treat the result as a planning estimate. For why quality can still look soft after upload, see [why your video looks bad on YouTube](/guides/why-does-my-video-look-bad-on-youtube).",
          ],
        },
      ],
      fold: {
        summary: "Units, formulas and a worked example",
        paragraphs: [
          "Size (MB) = (video Mbps + audio kbps / 1,000) x seconds / 8. Upload time (seconds) = size (MB) x 8 / upload Mbps. These use decimal megabytes, where 1 MB is 8 megabits. Operating systems that show mebibytes will display a slightly smaller number for the same file.",
          `Worked example, defaults of this page: (${d.videoMbps} + ${d.audioKbps / 1000}) x 600 / 8 = ${defaultMb.toFixed(1)} MB. Upload: ${defaultMb.toFixed(1)} x 8 / ${d.uploadMbps} = ${defaultSecs.toFixed(0)} seconds, which is ${fmtDuration(defaultSecs)}. Bitrates and audio rates (128 kbps mono, 384 kbps stereo, 512 kbps 5.1) are from YouTube Help, read ${TOOL_READ_DATE}.`,
        ],
      },
      faqs: [
        {
          question: "How do I calculate video file size from bitrate?",
          answer: "Add the video and audio bitrates in megabits per second, multiply by the length in seconds, and divide by 8 to get megabytes.",
        },
        {
          question: "How long does it take to upload a 45-minute video on YouTube?",
          answer: `A 1080p file at ${d.videoMbps} Mbps video and stereo audio is about ${fmtSize(mb45)} and uploads in about ${fmtDuration(secs45)} at ${d.uploadMbps} Mbps. Slower connections take longer and bigger files take proportionally longer.`,
        },
        {
          question: "What bitrate does YouTube recommend for 1080p?",
          answer: `YouTube Help recommends ${d.videoMbps} Mbps for 1080p SDR uploads at 24, 25 or 30 frames per second (12 Mbps at 48, 50 or 60), read ${TOOL_READ_DATE}.`,
        },
        {
          question: "Does the calculator include processing time on the platform?",
          answer: "No. It estimates only the time to send the file over your connection.",
        },
      ],
      sources: [{ label: "YouTube Help: YouTube recommended upload encoding settings", url: YT_UPLOAD }],
      sourcesHeading: "Sources",
      readLabel: "read",
      related: [
        { href: "/guides/why-does-my-video-look-bad-on-youtube", label: "Why does my video look bad on YouTube?" },
        { href: "/guides/fastest-way-to-send-large-video-files-to-editor", label: "Fastest way to send large video files to an editor" },
        { href: "/youtube-thumbnail-size", label: "YouTube thumbnail size" },
        { href: "/services/how-much-does-a-youtube-editor-cost", label: "How much does a YouTube editor cost?" },
      ],
      relatedHeading: "Related tools and guides",
      faqHeading: "Questions about file size and upload time",
    },
    es: {
      path: "/es/calculadora-de-tamano-y-tiempo-de-subida-de-video",
      metaTitle: "Calculadora de tamaño y tiempo de subida de video",
      metaDescription: `Tamaño = (bitrate de video + audio) x segundos / 8. Un video de 10 minutos en 1080p pesa unos ${fmtSize(defaultMb)} y sube en unos ${fmtDuration(defaultSecs)} a ${d.uploadMbps} Mbps. Gratis.`,
      h1: "Calculadora de tamaño de archivo y tiempo de subida de video",
      eyebrow: "Herramienta gratis / Planear la subida",
      breadcrumb: "Tamaño y tiempo de subida",
      answer: `Tamaño en megabytes = (bitrate de video en Mbps + bitrate de audio en Mbps) x duración en segundos / 8. Tiempo de subida en segundos = tamaño en megabytes x 8 / tu velocidad de subida en Mbps. Un video de 10 minutos en 1080p al ${d.videoMbps} Mbps recomendado por YouTube con audio estéreo de ${d.audioKbps} kbps pesa unos ${fmtSize(defaultMb)} y, a ${d.uploadMbps} Mbps, sube en unos ${fmtDuration(defaultSecs)}.`,
      toolHeading: "Calculadora de tamaño y tiempo de subida",
      sections: [
        {
          heading: "¿Cuánto pesa un archivo de video?",
          paragraphs: [
            "Un archivo de video es la tasa de datos multiplicada por la duración. La tasa de datos, llamada bitrate, se mide en megabits por segundo, y un megabyte tiene 8 megabits, así que el tamaño en megabytes es el bitrate por los segundos dividido entre 8. Suma primero el bitrate de audio al de video. La tabla usa los bitrates SDR que la Ayuda de YouTube recomienda para subir videos a velocidades de cuadro estándar (24, 25 o 30 cuadros por segundo) y audio estéreo de 384 kbps, para un video de 10 minutos. Son recomendaciones de subida, no lo que graba tu cámara, y los archivos de cámara suelen ser más grandes, así que lee el bitrate real en las propiedades de tu archivo cuando lo tengas.",
          ],
          table: {
            caption: "Peso de un video de 10 minutos con los bitrates de subida recomendados por YouTube (audio estéreo)",
            headers: ["Resolución", "Bitrate de video recomendado", "Peso para 10 minutos"],
            rows: sizeRows,
          },
        },
        {
          heading: "¿Cuánto tardará en subir mi video?",
          paragraphs: [
            `Divide el tamaño del archivo en megabits entre tu velocidad de subida en megabits por segundo. Un archivo de ${fmtSize(defaultMb)} son ${fmtNum(Math.round(defaultMb * 8))} megabits, así que a ${d.uploadMbps} Mbps tarda ${fmtDuration(defaultSecs)}. Usa tu velocidad de subida, no la de bajada: las conexiones de casa suelen enviar mucho más despacio de lo que reciben, y la página de tu plan de internet o una prueba de velocidad muestran los dos números. La tabla repite el cálculo para el archivo de 10 minutos y uno de 45 a velocidades de subida comunes. Mide solo el envío. Lo que haga la plataforma cuando termina la subida es otra espera que esta fórmula no cubre.`,
          ],
          table: {
            caption: `Tiempo de subida a velocidades comunes (video a ${d.videoMbps} Mbps, audio estéreo de ${d.audioKbps} kbps)`,
            headers: ["Velocidad de subida", `Archivo de 10 minutos (${fmtSize(defaultMb)})`, `Archivo de 45 minutos (${fmtSize(mb45)})`],
            rows: speedRows,
          },
        },
        {
          heading: "¿Cuánto tarda en subir un video de 45 minutos a YouTube?",
          paragraphs: [
            `Un video de 45 minutos en 1080p con video a ${d.videoMbps} Mbps y audio estéreo de ${d.audioKbps} kbps pesa unos ${fmtSize(mb45)}: (${d.videoMbps} + ${d.audioKbps / 1000}) x 2,700 segundos / 8. A ${d.uploadMbps} Mbps ese archivo tarda ${fmtDuration(secs45)} en enviarse. A 5 Mbps el mismo archivo tarda ${fmtDuration(uploadSeconds(mb45, 5))} y a 100 Mbps ${fmtDuration(uploadSeconds(mb45, 100))}. Un archivo recién salido de la cámara con un bitrate más alto tarda proporcionalmente más: uno del doble de tamaño tarda el doble. Si la subida tiene que terminar antes de que un editor pueda empezar, planea las horas, o sigue la guía de [la forma más rápida de enviar archivos pesados de video a un editor](/es/guias/como-enviar-archivos-pesados-de-video-para-edicion).`,
          ],
        },
        {
          heading: "¿Por qué mi archivo pesa más de lo que dice la calculadora?",
          paragraphs: [
            "Casi siempre porque el archivo se grabó con un bitrate más alto del que YouTube recomienda para subir. Los celulares y las cámaras suelen grabar muchos datos por segundo para poder editar el material, y una exportación de un programa de edición puede tener el bitrate que tú elegiste. La calculadora es tan exacta como el bitrate que le des, así que busca el número real en las propiedades del archivo, o divide el peso en megabytes entre los segundos y multiplica por 8 para obtener megabits por segundo. Los números también ignoran el pequeño peso extra del contenedor y cualquier baja de la red durante la subida. Toma el resultado como una estimación para planear. Para saber por qué la calidad puede verse blanda después de subir, mira [por qué tu video se ve mal en YouTube](/es/guias/por-que-mi-video-se-ve-mal-en-youtube).",
          ],
        },
      ],
      fold: {
        summary: "Unidades, fórmulas y un ejemplo resuelto",
        paragraphs: [
          "Tamaño (MB) = (Mbps de video + kbps de audio / 1,000) x segundos / 8. Tiempo de subida (segundos) = tamaño (MB) x 8 / Mbps de subida. Se usan megabytes decimales, donde 1 MB son 8 megabits. Los sistemas operativos que muestran mebibytes enseñarán un número algo menor para el mismo archivo.",
          `Ejemplo con los valores de esta página: (${d.videoMbps} + ${d.audioKbps / 1000}) x 600 / 8 = ${defaultMb.toFixed(1)} MB. Subida: ${defaultMb.toFixed(1)} x 8 / ${d.uploadMbps} = ${defaultSecs.toFixed(0)} segundos, es decir, ${fmtDuration(defaultSecs)}. Los bitrates y las tasas de audio (128 kbps mono, 384 kbps estéreo, 512 kbps 5.1) son de la Ayuda de YouTube, leída el ${TOOL_READ_DATE}.`,
        ],
      },
      faqs: [
        {
          question: "¿Cómo calculo el tamaño de un video a partir del bitrate?",
          answer: "Suma los bitrates de video y de audio en megabits por segundo, multiplica por la duración en segundos y divide entre 8 para obtener megabytes.",
        },
        {
          question: "¿Cuánto tarda en subir un video de 45 minutos a YouTube?",
          answer: `Un archivo en 1080p con video a ${d.videoMbps} Mbps y audio estéreo pesa unos ${fmtSize(mb45)} y sube en unos ${fmtDuration(secs45)} a ${d.uploadMbps} Mbps. Las conexiones más lentas tardan más y los archivos más grandes tardan proporcionalmente más.`,
        },
        {
          question: "¿Qué bitrate recomienda YouTube para 1080p?",
          answer: `La Ayuda de YouTube recomienda ${d.videoMbps} Mbps para subidas SDR en 1080p a 24, 25 o 30 cuadros por segundo (12 Mbps a 48, 50 o 60), leído el ${TOOL_READ_DATE}.`,
        },
        {
          question: "¿La calculadora incluye el tiempo de procesamiento de la plataforma?",
          answer: "No. Solo estima el tiempo de enviar el archivo por tu conexión.",
        },
      ],
      sources: [{ label: "Ayuda de YouTube: YouTube recommended upload encoding settings", url: YT_UPLOAD }],
      sourcesHeading: "Fuentes",
      readLabel: "leído",
      related: [
        { href: "/es/guias/por-que-mi-video-se-ve-mal-en-youtube", label: "¿Por qué mi video se ve mal en YouTube?" },
        { href: "/es/guias/como-enviar-archivos-pesados-de-video-para-edicion", label: "Cómo enviar archivos pesados de video a un editor" },
        { href: "/es/tamano-de-miniatura-de-youtube", label: "Tamaño de miniatura de YouTube" },
        { href: "/es/cuanto-cuesta-un-editor-de-youtube", label: "¿Cuánto cuesta un editor de YouTube?" },
      ],
      relatedHeading: "Herramientas y guías relacionadas",
      faqHeading: "Preguntas sobre tamaño de archivo y tiempo de subida",
    },
  },

  // ------------------------------------------------------------- thumbnail
  {
    id: "youtube-thumbnail-size",
    kind: "thumbnail",
    en: {
      path: "/youtube-thumbnail-size",
      metaTitle: "YouTube Thumbnail Size: 3840 x 2160 (Shorts 2160 x 3840)",
      metaDescription:
        "YouTube recommends 3840 x 2160 for video thumbnails (16:9) and 2160 x 3840 for Shorts (9:16), JPG or PNG, up to 50 MB. Source: YouTube Help, read 2026-12-07.",
      h1: "YouTube thumbnail size",
      eyebrow: "Quick answer / YouTube specs",
      breadcrumb: "YouTube thumbnail size",
      answer: `YouTube recommends custom thumbnails of ${THUMB.videoRec} pixels (16:9) for videos and ${THUMB.shortsRec} (9:16) for Shorts, as JPG or PNG, with a minimum width of ${THUMB.videoMinWidth} pixels for videos and a minimum height of ${THUMB.shortsMinHeight} for Shorts. The limit is ${THUMB.mobileVideoMb} MB for video thumbnails. Source: YouTube Help, read ${TOOL_READ_DATE}.`,
      toolHeading: "Check your thumbnail size",
      sections: [
        {
          heading: "What size should a YouTube thumbnail be?",
          paragraphs: [
            `YouTube Help says your custom thumbnail should be as large as possible because it is used as the preview image in the embedded player. The recommended resolution is ${THUMB.videoRec} pixels for videos and ${THUMB.shortsRec} for Shorts, with a minimum width of ${THUMB.videoMinWidth} pixels for videos and a minimum height of ${THUMB.shortsMinHeight} pixels for Shorts. Use JPG or PNG. For videos, YouTube suggests a 16:9 aspect ratio; for Shorts, 9:16; for podcast playlists, 1:1. Older articles often give a smaller size and a much lower file limit. The page we read on ${TOOL_READ_DATE} states the figures in the table, so check the source link if YouTube has updated them since.`,
          ],
          table: {
            caption: `YouTube custom thumbnail specifications (YouTube Help, read ${TOOL_READ_DATE})`,
            headers: ["Type", "Recommended resolution", "Minimum", "File limit"],
            rows: thumbRowsEn,
          },
        },
        {
          heading: "What is the maximum file size for a YouTube thumbnail?",
          paragraphs: [
            `The limit depends on the device you upload from. YouTube Help lists ${THUMB.mobileVideoMb} MB for video thumbnails and ${THUMB.mobilePodcastMb} MB for podcasts on mobile, and ${THUMB.desktopMb} MB for video, Shorts and podcast thumbnails on desktop. A ${THUMB.videoRec} JPG is usually far below those limits, so the practical problem is more often the pixel size than the weight. If a file is too heavy, save it as JPG at a lower quality setting rather than shrinking the dimensions, because the dimensions are what YouTube asks you to keep large. Name the file for yourself, for example with the video title, so it is easy to find in the uploader.`,
          ],
        },
        {
          heading: "What happens to a 16:9 thumbnail on a vertical video?",
          paragraphs: [
            "YouTube Help notes that vertical videos with 16:9 custom thumbnails will be replaced by an auto-generated 4:5 thumbnail on the home, explore and subscription pages on mobile. Your custom thumbnail still appears on the watch feed, watch history and non-mobile platforms. In practice that means a Short should get its own 9:16 thumbnail instead of reusing the 16:9 one made for a long video, and any words on it should sit away from the edges. If you publish both a long video and a Short from the same footage, make two thumbnails. For vertical framing and text placement, the [safe-zone overlays](/instagram-tiktok-youtube-shorts-safe-zone-template) show a margin you can reuse.",
          ],
        },
        {
          heading: "Does the thumbnail change how many people click?",
          paragraphs: [
            "YouTube Help says the click-through rate varies by content, audience and where the impression appears, and gives no number that counts as good. So treat the thumbnail as one part of a package with the title and the first seconds of the video, and judge a change by your own numbers in YouTube Studio over a fair period rather than by a rule from a stranger. If a video gets few views, the cause is rarely the editing alone; [my YouTube videos get no views, is it the editing?](/guides/my-youtube-videos-get-no-views-is-it-the-editing) walks through what to check first, and the same page links to what YouTube says about impressions and click-through rate.",
          ],
        },
      ],
      fold: {
        summary: "How to check a thumbnail before you upload it",
        paragraphs: [
          "Open the image's properties and read the width and height. A video thumbnail should be at least 640 pixels wide and close to 16:9, which means the width divided by the height is about 1.78. A Short thumbnail should be at least 640 pixels tall and close to 9:16, a ratio of about 0.56. The calculator above does the arithmetic for you.",
          "Then check the format (JPG or PNG) and the file size against the limit for the device you upload from. Look at the thumbnail at small size on a phone before you publish; if you cannot read the words at that size, make them larger.",
        ],
      },
      faqs: [
        {
          question: "What is the best size for a YouTube thumbnail?",
          answer: `YouTube Help recommends ${THUMB.videoRec} pixels for video thumbnails and ${THUMB.shortsRec} for Shorts, with the largest image you can make, in JPG or PNG (read ${TOOL_READ_DATE}).`,
        },
        {
          question: "What is the minimum YouTube thumbnail size?",
          answer: `A minimum width of ${THUMB.videoMinWidth} pixels for videos and a minimum height of ${THUMB.shortsMinHeight} pixels for Shorts, according to YouTube Help (read ${TOOL_READ_DATE}).`,
        },
        {
          question: "What aspect ratio should a YouTube thumbnail have?",
          answer: "16:9 for videos, 9:16 for Shorts and 1:1 for podcast playlists, per YouTube Help.",
        },
        {
          question: "What file types can I use for a YouTube thumbnail?",
          answer: "YouTube Help recommends image formats such as JPG or PNG.",
        },
      ],
      sources: [
        { label: "YouTube Help: Add custom thumbnails on YouTube", url: YT_THUMB },
        { label: "YouTube Help: Impressions and click-through rate FAQs", url: YT_CTR },
      ],
      sourcesHeading: "Sources",
      readLabel: "read",
      related: [
        { href: "/video-file-size-and-upload-time-calculator", label: "Video file size and upload time calculator" },
        { href: "/guides/why-does-my-video-look-bad-on-youtube", label: "Why does my video look bad on YouTube?" },
        { href: "/guides/my-youtube-videos-get-no-views-is-it-the-editing", label: "My YouTube videos get no views: is it the editing?" },
        { href: "/services/how-much-does-a-youtube-editor-cost", label: "How much does a YouTube editor cost?" },
      ],
      relatedHeading: "Related tools and guides",
      faqHeading: "Questions about thumbnail size",
    },
    es: {
      path: "/es/tamano-de-miniatura-de-youtube",
      metaTitle: "Tamaño de miniatura de YouTube: 3840 x 2160 (Shorts 2160 x 3840)",
      metaDescription:
        "YouTube recomienda 3840 x 2160 para miniaturas de video (16:9) y 2160 x 3840 para Shorts (9:16), JPG o PNG, hasta 50 MB. Fuente: Ayuda de YouTube, leída el 2026-12-07.",
      h1: "Tamaño de miniatura de YouTube",
      eyebrow: "Respuesta rápida / Medidas de YouTube",
      breadcrumb: "Tamaño de miniatura de YouTube",
      answer: `YouTube recomienda miniaturas personalizadas de ${THUMB.videoRec} píxeles (16:9) para videos y de ${THUMB.shortsRec} (9:16) para Shorts, en JPG o PNG, con un ancho mínimo de ${THUMB.videoMinWidth} píxeles para videos y un alto mínimo de ${THUMB.shortsMinHeight} para Shorts. El límite es de ${THUMB.mobileVideoMb} MB para miniaturas de video. Fuente: Ayuda de YouTube, leída el ${TOOL_READ_DATE}.`,
      toolHeading: "Comprueba el tamaño de tu miniatura",
      sections: [
        {
          heading: "¿Qué tamaño debe tener una miniatura de YouTube?",
          paragraphs: [
            `La Ayuda de YouTube dice que tu miniatura personalizada debe ser lo más grande posible porque se usa como imagen de vista previa en el reproductor incrustado. La resolución recomendada es de ${THUMB.videoRec} píxeles para videos y de ${THUMB.shortsRec} para Shorts, con un ancho mínimo de ${THUMB.videoMinWidth} píxeles para videos y un alto mínimo de ${THUMB.shortsMinHeight} píxeles para Shorts. Usa JPG o PNG. Para videos YouTube sugiere una proporción 16:9; para Shorts, 9:16; para listas de podcast, 1:1. Muchos artículos viejos dan un tamaño menor y un límite de peso mucho más bajo. La página que leímos el ${TOOL_READ_DATE} indica las cifras de la tabla, así que revisa el enlace a la fuente por si YouTube las actualizó desde entonces.`,
          ],
          table: {
            caption: `Especificaciones de miniaturas personalizadas de YouTube (Ayuda de YouTube, leída el ${TOOL_READ_DATE})`,
            headers: ["Tipo", "Resolución recomendada", "Mínimo", "Límite de archivo"],
            rows: thumbRowsEs,
          },
        },
        {
          heading: "¿Cuál es el peso máximo de una miniatura de YouTube?",
          paragraphs: [
            `El límite depende del dispositivo desde el que subes. La Ayuda de YouTube indica ${THUMB.mobileVideoMb} MB para miniaturas de video y ${THUMB.mobilePodcastMb} MB para podcasts en el celular, y ${THUMB.desktopMb} MB para miniaturas de video, Shorts y podcasts en computadora. Un JPG de ${THUMB.videoRec} suele quedar muy por debajo de esos límites, así que el problema práctico es más a menudo el tamaño en píxeles que el peso. Si un archivo pesa demasiado, guárdalo como JPG con menor calidad en lugar de reducir las dimensiones, porque las dimensiones son lo que YouTube pide mantener grande. Ponle al archivo un nombre para ti, por ejemplo el título del video, para encontrarlo fácil al subirlo.`,
          ],
        },
        {
          heading: "¿Qué pasa con una miniatura 16:9 en un video vertical?",
          paragraphs: [
            "La Ayuda de YouTube indica que los videos verticales con miniaturas personalizadas 16:9 se reemplazan por una miniatura 4:5 generada automáticamente en las páginas de inicio, explorar y suscripciones del celular. Tu miniatura personalizada sigue apareciendo en el feed de reproducción, el historial y las plataformas que no son móviles. En la práctica, un Short debe tener su propia miniatura 9:16 en lugar de reutilizar la 16:9 hecha para un video largo, y las palabras que lleve deben quedar lejos de los bordes. Si publicas un video largo y un Short con el mismo material, haz dos miniaturas. Para el encuadre vertical y la ubicación del texto, las [plantillas de zona segura](/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts) muestran un margen que puedes reutilizar.",
          ],
        },
        {
          heading: "¿La miniatura cambia cuánta gente hace clic?",
          paragraphs: [
            "La Ayuda de YouTube dice que la tasa de clics varía según el contenido, el público y el lugar donde aparece la impresión, y no da ningún número que cuente como bueno. Por eso toma la miniatura como una parte de un conjunto con el título y los primeros segundos del video, y juzga un cambio con tus propios números en YouTube Studio durante un tiempo razonable y no con una regla de un desconocido. Si un video tiene pocas vistas, la causa rara vez es solo la edición; [mis videos de YouTube no tienen vistas, ¿es la edición?](/es/guias/mis-videos-de-youtube-no-tienen-vistas-es-la-edicion) repasa qué revisar primero y enlaza lo que dice YouTube sobre impresiones y tasa de clics.",
          ],
        },
      ],
      fold: {
        summary: "Cómo revisar una miniatura antes de subirla",
        paragraphs: [
          "Abre las propiedades de la imagen y lee el ancho y el alto. Una miniatura de video debe tener al menos 640 píxeles de ancho y una proporción cercana a 16:9, es decir, ancho entre alto de alrededor de 1.78. Una miniatura de Short debe tener al menos 640 píxeles de alto y una proporción cercana a 9:16, de alrededor de 0.56. La calculadora de arriba hace la cuenta por ti.",
          "Después revisa el formato (JPG o PNG) y el peso contra el límite del dispositivo desde el que subes. Mira la miniatura en tamaño pequeño en un celular antes de publicar; si no puedes leer las palabras a ese tamaño, hazlas más grandes.",
        ],
      },
      faqs: [
        {
          question: "¿Cuál es el mejor tamaño para una miniatura de YouTube?",
          answer: `La Ayuda de YouTube recomienda ${THUMB.videoRec} píxeles para miniaturas de video y ${THUMB.shortsRec} para Shorts, con la imagen más grande que puedas hacer, en JPG o PNG (leído el ${TOOL_READ_DATE}).`,
        },
        {
          question: "¿Cuál es el tamaño mínimo de una miniatura de YouTube?",
          answer: `Un ancho mínimo de ${THUMB.videoMinWidth} píxeles para videos y un alto mínimo de ${THUMB.shortsMinHeight} píxeles para Shorts, según la Ayuda de YouTube (leído el ${TOOL_READ_DATE}).`,
        },
        {
          question: "¿Qué proporción debe tener una miniatura de YouTube?",
          answer: "16:9 para videos, 9:16 para Shorts y 1:1 para listas de podcast, según la Ayuda de YouTube.",
        },
        {
          question: "¿Qué tipos de archivo puedo usar para una miniatura de YouTube?",
          answer: "La Ayuda de YouTube recomienda formatos de imagen como JPG o PNG.",
        },
      ],
      sources: [
        { label: "Ayuda de YouTube: Add custom thumbnails on YouTube", url: YT_THUMB },
        { label: "Ayuda de YouTube: Impressions and click-through rate FAQs", url: YT_CTR },
      ],
      sourcesHeading: "Fuentes",
      readLabel: "leído",
      related: [
        { href: "/es/calculadora-de-tamano-y-tiempo-de-subida-de-video", label: "Calculadora de tamaño y tiempo de subida de video" },
        { href: "/es/guias/por-que-mi-video-se-ve-mal-en-youtube", label: "¿Por qué mi video se ve mal en YouTube?" },
        { href: "/es/guias/mis-videos-de-youtube-no-tienen-vistas-es-la-edicion", label: "Mis videos de YouTube no tienen vistas: ¿es la edición?" },
        { href: "/es/cuanto-cuesta-un-editor-de-youtube", label: "¿Cuánto cuesta un editor de YouTube?" },
      ],
      relatedHeading: "Herramientas y guías relacionadas",
      faqHeading: "Preguntas sobre el tamaño de la miniatura",
    },
  },
];

// ---- registry helpers ------------------------------------------------------
export const TOOL_PAGE_PAIRS: Record<string, string> = Object.fromEntries(toolPages.map((p) => [p.en.path, p.es.path]));
export const TOOL_EN_PATHS = toolPages.map((p) => p.en.path);
export const TOOL_ES_PATHS = toolPages.map((p) => p.es.path);

export function toolPageByPath(path: string): { page: ToolPage; locale: "en" | "es"; copy: ToolCopy } | undefined {
  for (const page of toolPages) {
    if (page.en.path === path) return { page, locale: "en", copy: page.en };
    if (page.es.path === path) return { page, locale: "es", copy: page.es };
  }
  return undefined;
}

// Inbound links: which tool pages to offer from guides and service pages.
// Keyed by guide id (lib/guides.ts) or by page path.
const L = (id: string) => {
  const p = toolPages.find((t) => t.id === id)!;
  return { en: { href: p.en.path, label: p.en.breadcrumb }, es: { href: p.es.path, label: p.es.breadcrumb } };
};
const words = L("words-in-a-video");
const safe = L("safe-zone-template");
const upload = L("upload-time-and-file-size");
const thumb = L("youtube-thumbnail-size");

export const TOOL_LINKS_BY_GUIDE_ID: Record<string, readonly ReturnType<typeof L>[]> = {
  "edit-time-ten-minute-video-guide": [words, upload],
  "youtube-no-views-is-it-editing-guide": [thumb, words],
  "video-looks-bad-on-youtube-guide": [upload, thumb],
  "captions-for-instagram-video-guide": [safe],
  "caption-styles-reels-guide": [safe, words],
  "formats-and-safe-zones": [safe, thumb],
  "transfer-large-video-files-guide": [upload],
  "pull-clips-from-long-video-guide": [words, safe],
  "camera-for-beginner-youtuber-guide": [upload, thumb],
};

export const TOOL_LINKS_BY_PATH: Record<string, readonly ReturnType<typeof L>[]> = {
  "/services/how-much-does-a-youtube-editor-cost": [words, thumb, upload],
  "/services/start-a-youtube-channel-help": [thumb, words],
  "/services/podcast-video-editing": [words, upload],
  "/services/small-edits-for-creators": [safe, words],
  "/es/cuanto-cuesta-un-editor-de-youtube": [words, thumb, upload],
  "/es/empezar-canal-youtube": [thumb, words],
  "/es/edicion-podcast-video": [words, upload],
};

export const toolLinksCopy = {
  en: { heading: "Free tools for this", lead: "Calculators and templates you can use without signing up:" },
  es: { heading: "Herramientas gratis para esto", lead: "Calculadoras y plantillas que puedes usar sin registrarte:" },
} as const;
