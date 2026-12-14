// Spanish twins of the platform reach hub (2026-12-07). Faithful translations of
// the four English guides in lib/platform-hub.ts, written for Latino creators in
// South Florida and Latin America.
//
// Intent gap (no Search Console rows are claimed): Spanish growth queries such as
// "como conseguir mas vistas en Instagram Reels / TikTok 2026" are answered by
// vendor blogs that mix official and unverified claims, and AI engines do not
// name this site for the Spanish creator prompts (checked 2026-12-07).
//
// Claim discipline: this file adds no fact, number, date, client claim or
// anecdote that is not on the English page. Status labels map one to one:
// Confirmed = Confirmado, Reported = Reportado, unverified = no confirmado.
// Every URL is an official page already recorded in
// docs/platform-hub-sources-2026-12-07.md. Quotes that are English on the source
// page are paraphrased in Spanish, not placed in quotation marks as if the
// platform had said them in Spanish. Esteban Moreno Media is a small AI-first
// studio; nothing here says solo or one-person. Prices come from lib/pricing.ts
// through F.

import type { Metadata } from "next";

import { F } from "@/lib/creator-lane-pages";
import {
  IG_AI_PROFILE,
  IG_ELIGIBILITY,
  IG_ORIGINAL,
  IG_ORIG_2024,
  IG_ORIG_2026,
  IG_RANKING,
  IG_REELS_AI,
  LI_AUTHENTIC,
  LI_AI,
  LI_FEED,
  META_AI_LABELS,
  PLATFORM_CHECKED,
  PLATFORM_GUIDE_ES_SLUGS,
  PLATFORM_GUIDE_SLUGS,
  TC_IG_AI,
  TT_GUIDELINES,
  TT_JV,
  TT_SYSTEM,
  YT_COPYRIGHT,
  YT_COUNTED,
  YT_FAQ,
  YT_INAUTHENTIC,
  YT_RECS,
  YT_RECS_HELP,
  YT_SHORTS,
  YT_SHORTS_PRESS,
  YT_SPAM,
  YT_SYNTHETIC,
  YT_VIEWS_BLOG,
  platformGuideAlternates,
} from "@/lib/platform-hub";
import { buildPageMetadata } from "@/lib/site-metadata";
import type { Guide, GuideId } from "@/lib/guides";

export const PLATFORM_GUIDE_ES_PATHS = PLATFORM_GUIDE_SLUGS.map(
  (slug) => `/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`,
);

export type PlatformGuideEnSlug = (typeof PLATFORM_GUIDE_SLUGS)[number];

type PlatformGuideCopy = Omit<Guide, "id" | "locale" | "companionPath">;

const CHECKED = `consultado ${PLATFORM_CHECKED}`;

const proofShorts = {
  href: "/es/portafolio/gains-from-geebs-shorts",
  title: "Dos Shorts publicados",
  description:
    "Dos videos verticales de 31 y 36 segundos, editados por Esteban Moreno Media y publicados en un canal público de YouTube. Muestran el formato; nada de lo publicado confirma un resultado de audiencia.",
};
const proofCaptions = {
  href: "/es/portafolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Los créditos aprobados del portafolio incluyen el formato de subtítulos en video publicado. Se enlaza como muestra pública, no como evidencia de entregables idénticos en cada proyecto.",
};

const TABLE_HEADERS = ["Fecha", "Plataforma", "Qué cambió", "Estado", "Fuente oficial", "Qué cambiar en la edición"];

const logGuide: PlatformGuideCopy = {
  slug: PLATFORM_GUIDE_ES_SLUGS["platform-changes-confirmed-vs-reported"],
  metadataTitle: "Plataformas: Confirmado vs Reportado",
  title: "Cambios en Instagram, TikTok, YouTube y LinkedIn: confirmados, reportados o no confirmados",
  description:
    "Un registro con fechas de los cambios de plataforma que afectan el alcance. Cada uno se marca confirmado, reportado o no confirmado, con la página oficial que leímos.",
  eyebrow: "Guía para creadores / Cambios de plataforma",
  answer:
    "Cada cambio de este registro tiene fecha, una etiqueta (confirmado, reportado o no confirmado) y el enlace a la página de la propia plataforma que leímos el 7 de diciembre de 2026. Lo que no pudimos respaldar aparece aparte con el motivo, y cada cambio confirmado termina en qué cambiar en la edición.",
  proof: proofShorts,
  sections: [
    {
      heading: "¿Cómo decidimos si un cambio de plataforma está confirmado?",
      paragraphs: [
        "Un cambio está confirmado únicamente cuando la página oficial de la plataforma lo dice y la abrimos el 7 de diciembre de 2026. Es reportado cuando un medio lo describe y la página oficial no se nombra o no se encontró. Es no confirmado cuando lo hallamos solo en blogs de proveedores o en fragmentos de búsqueda, y eso va en la última lista de abajo, no en el registro.",
        "Dos límites valen para cada fila. Una fila confirmada significa que la plataforma lo dijo, no que el cambio moviera el alcance de nadie, porque ninguna de estas páginas publica tamaños de efecto. Y una página que no trae fecha propia se etiqueta así, en lugar de ponerle una. Los blogs de proveedores rara vez separan estos casos, y por eso sus listas de actualizaciones del algoritmo se contradicen.",
      ],
    },
    {
      heading: "¿Qué ha confirmado Instagram en 2026?",
      paragraphs: [
        "Los cambios confirmados de Instagram tratan sobre originalidad y etiquetado honesto, no sobre una fórmula secreta de ranking. La última columna convierte cada uno en una decisión de edición: qué exportar, qué añadir y qué declarar antes de subir.",
      ],
      table: {
        caption: "Cambios confirmados de Instagram, página oficial leída el 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-12-02", "Instagram", "Meta actualizó su página de etiquetado de IA: el contenido realista de IA sin etiqueta puede quedar no apto para recomendaciones, y los creadores pueden añadir una declaración o pedir revisión.", "Confirmado", `[Meta, etiquetado de IA](${META_AI_LABELS}) (${CHECKED})`, "Lleva una lista de qué tomas se hicieron con IA para que la declaración al subir sea exacta."],
          ["2026-08-31", "Instagram", "La etiqueta de creador de IA pasó a llamarse perfil generado por IA; los perfiles con una persona generada por IA que no la añadan pueden ver limitado su alcance.", "Confirmado", `[Instagram para creadores](${IG_AI_PROFILE}) (${CHECKED})`, "Solo importa si una cuenta usa un presentador generado por IA; etiqueta el perfil."],
          ["2026-04-30", "Instagram", "Los límites de originalidad pasaron de los Reels a las fotos y los carruseles: las cuentas que publican sobre todo contenido no original no se recomiendan; un borde, una marca de agua, subtítulos o una línea de crédito no cuentan como edición.", "Confirmado", `[Instagram para creadores](${IG_ORIG_2026}) (${CHECKED})`, "Si usas material de otra persona, añade contexto o comentario real, no un marco ni un pie de foto."],
        ],
      },
    },
    {
      heading: "¿Qué ha confirmado TikTok en 2026?",
      paragraphs: [
        "Lo confirmado de TikTok es un plan declarado de reentrenamiento, sin calendario, y una actualización de las Normas de la comunidad sobre originalidad y etiquetas de IA. Van en filas separadas porque una es un plan y la otra es una regla que ya está vigente.",
      ],
      table: {
        caption: "Cambios confirmados de TikTok, página oficial leída el 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-08-25 (vigente desde 2026-09-24)", "TikTok", "Normas de la comunidad: el contenido realista generado por IA o muy editado debe etiquetarse; el material no original o reutilizado sin nada nuevo no es apto para Para ti.", "Confirmado", `[Normas de la comunidad de TikTok](${TT_GUIDELINES}) (${CHECKED})`, "Añade algo nuevo a cualquier clip reutilizado, como tu propia voz en off o estructura, y etiqueta las tomas de IA."],
          ["2026-01-23", "TikTok", "Se anunció la empresa conjunta de EE. UU., que dijo que reentrenará, probará y actualizará el algoritmo de recomendación con datos de usuarios de EE. UU., protegido en la nube de Oracle en ese país. La página no da calendario.", "Confirmado (un plan declarado)", `[Sala de prensa de TikTok](${TT_JV}) (${CHECKED})`, "Nada que volver a cortar. Compara tu propia retención mes a mes en lugar de perseguir rumores."],
        ],
      },
    },
    {
      heading: "¿Qué ha confirmado YouTube en 2026?",
      paragraphs: [
        "Lo confirmado de YouTube trata de cómo se cuenta una vista y de qué tipos de contenido pueden generar ingresos. Ninguno dice que los Shorts se clasifiquen distinto, así que el consejo de edición es sobre el primer segundo y la estructura original.",
      ],
      table: {
        caption: "Cambios confirmados de YouTube, página oficial leída el 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-08-19 (vigente desde 2026-08-24)", "YouTube", "Una vista ahora cuenta desde el primer fotograma en todos los formatos; la definición anterior se llama vista con interacción (engaged view); las recomendaciones se declaran sin cambios.", "Confirmado", `[Blog de YouTube](${YT_VIEWS_BLOG}) (${CHECKED})`, "Juzga la edición por las vistas con interacción y la retención, no por las vistas totales, y gana el primer segundo."],
          ["2026-11 (solo el mes)", "YouTube", "Los conteos públicos de vistas en las páginas de reproducción incluirán coespectadores estimados, es decir, personas que miran juntas en una pantalla de TV; la página dice que esto no afecta los ingresos ni la elegibilidad del Programa de socios.", "Confirmado", `[Ayuda de YouTube](${YT_COUNTED}) (${CHECKED})`, "Sin cambios en la edición; usa las vistas con interacción para juzgar un corte."],
        ],
      },
    },
    {
      heading: "¿Qué ha confirmado LinkedIn en 2026?",
      paragraphs: [
        "Las dos publicaciones de LinkedIn de marzo de 2026 tratan del modelo de ranking del feed y de lo que llama actividad no auténtica. La primera dice que los cambios ya se están desplegando; ninguna nombra una ventana de publicación ni una duración.",
      ],
      table: {
        caption: "Cambios confirmados de LinkedIn, página oficial leída el 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-03-13", "LinkedIn", "Los grupos de engagement (pods) y los comentarios automatizados se declaran no permitidos; LinkedIn dice que limita el alcance de la actividad no auténtica.", "Confirmado", `[Noticias de LinkedIn](${LI_AUTHENTIC}) (${CHECKED})`, "Dale al video un punto de vista real; evita tácticas de pods y de automatización de comentarios."],
          ["2026-03-12", "LinkedIn", "El ranking del feed se actualizó con modelos de secuencia más grandes y LLM; LinkedIn dice que reduce el anzuelo de interacción, como pedir comentar para estar de acuerdo, y los videos que no coinciden con su texto.", "Confirmado", `[Noticias de LinkedIn](${LI_FEED}) (${CHECKED})`, "Haz que el texto de la publicación describa el video con exactitud y quita la línea de comenta si estás de acuerdo."],
        ],
      },
    },
    {
      heading: "¿Qué cambios anteriores todavía influyen en el alcance?",
      paragraphs: [
        "Tres cambios confirmados más antiguos aún explican el comportamiento actual: la regla de Instagram de 2024 por la que solo se recomienda el original de un contenido idéntico, y el cambio de nombre de contenido no auténtico y la definición de vista de Shorts de YouTube de 2025. Se mantienen aparte de las filas de 2026 para que las fechas sean fáciles de revisar.",
      ],
      table: {
        caption: "Cambios confirmados anteriores, página oficial leída el 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2024-04-30", "Instagram", "Cuando Instagram encuentra contenido idéntico, recomienda solo el original, etiqueta la copia con un enlace al creador original y deja no aptos para recomendaciones a los agregadores repetidos.", "Confirmado", `[Instagram para creadores](${IG_ORIG_2024}) (${CHECKED})`, "Exporta de nuevo desde el archivo de tu proyecto; no vuelvas a subir una descarga de otra app."],
          ["2025-07-15", "YouTube", "Programa de socios: el \"contenido repetitivo\" (repetitious content) pasó a llamarse \"contenido no auténtico\" (inauthentic content); el contenido producido en masa o con plantillas, y el contenido reutilizado sin comentario, no es apto para generar ingresos.", "Confirmado", `[Ayuda de YouTube](${YT_INAUTHENTIC}) (${CHECKED})`, "Varía la estructura de un video a otro y añade tu propia voz a todo lo reutilizado."],
          ["2025-03-31", "YouTube", "Una vista de Short cuenta cada vez que el Short empieza a reproducirse o se repite, sin tiempo mínimo de visualización; la métrica anterior pasó a ser las vistas con interacción.", "Confirmado", `[Ayuda de YouTube](${YT_SHORTS}) (${CHECKED})`, "Abre con el fotograma más fuerte; el conteo empieza al reproducir, así que el gancho decide quién se queda."],
        ],
      },
    },
    {
      heading: "¿Qué está reportado pero no confirmado por la plataforma?",
      paragraphs: [
        "Hay un único elemento. TechCrunch reportó el 2 de diciembre de 2026 que Instagram avisará a los creadores antes de publicar cuando un archivo traiga señales de IA estándar de la industria, y que las caricaturas, el arte digital y las ediciones menores con IA no necesitan declaración. El artículo no nombra ni enlaza una publicación de Instagram, así que el detalle más allá de la página de Meta sigue siendo reportado. La fila de abajo muestra lo que dijo el medio y lo mantiene separado de la tabla de confirmados, porque una nota de prensa puede ser exacta y aun así describir una regla que la plataforma no ha escrito en una página que podamos abrir. Si Instagram publica ese detalle, la fila pasa a confirmado con el nuevo enlace y una nueva fecha de consulta. Mientras tanto, trátalo como probable pero no comprobado, y revisa tu propio archivo antes de apoyarte en eso.",
      ],
      table: {
        caption: "Cambios reportados, artículo leído el 2026-12-07",
        headers: ["Fecha", "Plataforma", "Qué se reportó", "Estado", "Fuente leída", "Qué cambiar en la edición"],
        rows: [
          ["2026-12-02", "Instagram", "Aviso antes de publicar para archivos con señales de IA; sin declaración para caricaturas, arte digital o ediciones menores con IA; se introdujo una etiqueta Captured with a camera (capturado con una cámara).", "Reportado", `[TechCrunch](${TC_IG_AI}) (${CHECKED})`, "Revisa tu exportación en busca de metadatos de IA antes de subir y declara cuando una toma sea realista y hecha con IA."],
        ],
      },
    },
    {
      heading: "¿Tengo que etiquetar el video hecho con IA?",
      paragraphs: [
        "TikTok y YouTube exigen una etiqueta o declaración para el contenido realista, Meta dice que el contenido realista de IA sin etiqueta puede perder recomendaciones en Instagram y Facebook, y LinkedIn solo recomienda declararlo. La tabla da la regla según las páginas de cada plataforma, con el detalle de Instagram que solo ha reportado la prensa mantenido aparte. Las reglas de declaración son estrechas: cubren personas, lugares o eventos realistas, no filtros, subtítulos ni limpieza de audio.",
        `Esteban Moreno Media dice en su página de video con IA que la nota de entrega de cada proyecto de IA nombra qué se generó y qué se filmó, para que la etiqueta que añadas al subir sea exacta; mira [video con IA para pequeños negocios](/services/ai-video-content-small-business-miami) (página en inglés).`,
      ],
      table: {
        caption: "Reglas de etiquetado de IA por plataforma, páginas leídas el 2026-12-07",
        headers: ["Plataforma", "Qué dice la plataforma", "Estado", "Fuente oficial"],
        rows: [
          ["Instagram", "El contenido realista de IA sin etiqueta puede quedar no apto para recomendaciones; un perfil con una persona generada por IA y sin la etiqueta de perfil generado por IA puede ver limitado su alcance.", "Confirmado", `[Meta](${META_AI_LABELS}), [Instagram para creadores](${IG_AI_PROFILE})`],
          ["Instagram, detalle del 2 de diciembre de 2026", "Un aviso antes de publicar cuando un archivo trae señales de IA; las caricaturas y las ediciones menores quedan exentas.", "Reportado (solo prensa, sin publicación de Instagram hallada)", `[TechCrunch](${TC_IG_AI})`],
          ["Facebook", "La misma página de Meta dice que el contenido realista de IA sin etiqueta puede quedar no apto para recomendaciones en Instagram y Facebook; declara o pide revisión.", "Confirmado", `[Meta](${META_AI_LABELS})`],
          ["TikTok", "El contenido realista generado por IA o muy editado debe etiquetarse; el contenido sin etiqueta puede eliminarse, restringirse o etiquetarse.", "Confirmado", `[Normas de la comunidad de TikTok](${TT_GUIDELINES})`],
          ["YouTube", "El contenido realista alterado o sintético debe declararse en YouTube Studio; no declarar de forma repetida puede llevar a la eliminación o a la suspensión del Programa de socios.", "Confirmado", `[Ayuda de YouTube](${YT_SYNTHETIC})`],
          ["LinkedIn", "LinkedIn recomienda decir a los demás si dependiste mucho de la IA.", "Confirmado", `[Ayuda de LinkedIn](${LI_AI})`],
        ],
      },
    },
    {
      heading: "¿Qué afirmaciones no pudimos confirmar, y por qué?",
      paragraphs: [
        "Son afirmaciones de blogs de proveedores o de respuestas de IA, cada una con el motivo por el que no la publicamos como hecho. Una página que no cargó es un hueco en nuestra lectura.",
      ],
      bullets: [
        "Reentrenamiento del feed de EE. UU. de TikTok en abril de 2026 en sistemas de Oracle: solo blogs de terceros; la declaración del 23 de enero no da calendario y no hallamos página oficial que anuncie que terminó.",
        "Pesos exactos de ranking, como envíos que valen más que los me gusta: las páginas que leímos listan señales, no pesos.",
        "Ajustar temas en Reels de Instagram (función de finales de 2025): solo en una guía de terceros; sin página oficial leída.",
        "Ventanas de la primera hora y peso del tiempo de permanencia en LinkedIn: los blogs de proveedores los afirman; ninguna página de LinkedIn que leímos. Su publicación de 2022 sobre mitos del feed redirige y no se pudo leer.",
        "Las ayudas de Instagram (Pautas de recomendación y etiquetado de IA) y de TikTok (Para ti y contenido de IA): devolvieron una carcasa vacía o una página no encontrada, así que están sin leer, no ausentes.",
        "Anzuelo de interacción en Instagram: la única página de Meta que leímos nombra solo a Facebook, así que no afirmamos nada de Instagram.",
        "Todo lo específico de Shorts sobre el ranking: las páginas de YouTube que leímos no mencionan los Shorts. Unas preguntas y respuestas de 2023 con el responsable de Shorts las reporta solo Search Engine Journal.",
      ],
    },
    {
      heading: "¿Qué cambió en diciembre de 2026?",
      paragraphs: [
        `Resumen mensual, actualizado ${PLATFORM_CHECKED}. Esta sección repite solo filas que ya están en el registro de arriba, con los mismos enlaces y etiquetas, y no añade ninguna afirmación nueva. Dos elementos del registro tienen fecha de diciembre de 2026, ambos del 2 de diciembre y ambos sobre Instagram y las etiquetas de IA. Primero, confirmado: la página de etiquetado de IA de Meta, que muestra una actualización del 2 de diciembre de 2026, dice que el contenido realista de IA sin etiqueta puede quedar no apto para recomendaciones y que los creadores pueden añadir una declaración o pedir revisión ([Meta, etiquetado de IA](${META_AI_LABELS})). Segundo, reportado y no confirmado: TechCrunch describió un aviso antes de publicar para archivos con señales de IA, sin declaración para caricaturas, arte digital o ediciones menores con IA, pero el artículo no nombra ninguna publicación de Instagram ([TechCrunch](${TC_IG_AI})). El registro no tiene ninguna entrada de diciembre de 2026 para TikTok, YouTube ni LinkedIn. Eso es una afirmación sobre lo que hemos respaldado con fuentes, no una prueba de que nada más cambiara. La decisión de edición es la que ya está en el registro: lleva una lista de qué tomas se hicieron con IA para que la declaración al subir sea exacta.`,
      ],
    },
    {
      heading: "¿Qué conviene cambiar en la edición, haga lo que haga el algoritmo?",
      paragraphs: [
        `Cuatro decisiones de edición aparecen en todas las filas confirmadas: abrir con el fotograma más fuerte, añadir algo propio a todo lo reutilizado, exportar limpio desde el archivo del proyecto y etiquetar con honestidad las tomas de IA. Ninguna necesita un rumor sobre un algoritmo nuevo. Esteban Moreno Media edita Reels, TikToks y Shorts a partir de tus clips, desde ${F.from} por video; mira la [edición de Reels en Miami](/es/editor-de-reels-miami), la [edición para creadores de contenido](/es/edicion-de-video-para-creadores-de-contenido-miami) o la [calculadora de costo de edición de Reels](/es/calculadora-de-costo-de-edicion-de-reels). Cada página por plataforma sigue el mismo orden: cómo elige qué mostrar, qué no publica, qué dice su propia política que reduce el alcance y, por último, la edición. Páginas por plataforma: [Instagram](/es/guias/${PLATFORM_GUIDE_ES_SLUGS["instagram-reels-reach-what-instagram-says"]}), [TikTok](/es/guias/${PLATFORM_GUIDE_ES_SLUGS["tiktok-reach-what-tiktok-says"]}), [YouTube Shorts](/es/guias/${PLATFORM_GUIDE_ES_SLUGS["youtube-shorts-reach-what-youtube-says"]}) y [video en LinkedIn](/es/guias/estrategia-de-embudo-de-video-marketing-b2b).`,
      ],
    },
  ],
  faqs: [
    { question: "¿Tengo que etiquetar el video hecho con IA en Instagram, TikTok, YouTube, LinkedIn o Facebook?", answer: "TikTok y YouTube exigen etiquetas o declaración para el contenido realista de IA, Meta dice que el contenido realista de IA sin etiqueta puede quedar no apto para recomendaciones en Instagram y Facebook, y LinkedIn recomienda declararlo sin exigirlo. El aviso previo a publicar de Instagram de diciembre de 2026 lo reporta solo TechCrunch." },
    { question: "¿TikTok reentrenó su algoritmo de EE. UU. en abril de 2026?", answer: "No pudimos confirmarlo. La declaración de TikTok del 23 de enero de 2026 dice que la empresa conjunta de EE. UU. reentrenará, probará y actualizará el algoritmo de recomendación con datos de EE. UU. y no da calendario. Las afirmaciones de un reentrenamiento en abril vienen de blogs de terceros." },
    { question: "¿Qué cuenta como confirmado en este registro?", answer: "Un cambio que la propia página de la plataforma afirma y que abrimos el 7 de diciembre de 2026. Lo que viene de un medio se marca como reportado, y lo que hallamos solo en blogs de proveedores aparece como una afirmación que no pudimos confirmar." },
    { question: "¿Un cambio confirmado significa que mi alcance va a cambiar?", answer: "No. Las páginas dicen qué cambió, no cuánto se movió el alcance, y ninguna publica un tamaño de efecto." },
    { question: "¿Por qué faltan algunas páginas de ayuda de Instagram y TikTok en las fuentes?", answer: "Sus páginas de ayuda devolvieron una carcasa vacía o una página no encontrada a nuestro lector, así que no las usamos. Lo decimos en la lista de afirmaciones que no pudimos confirmar." },
  ],
};

const instagramGuide: PlatformGuideCopy = {
  slug: PLATFORM_GUIDE_ES_SLUGS["instagram-reels-reach-what-instagram-says"],
  // 2026-12-14 influencer reverse funnel: autocomplete "why are my reels not getting views" / "por que mis reels no tienen alcance"; YouTube Help threads "stopped getting views on YouTube shorts" / "Mis Shorts Están Recibiendo CERO Views". Titles use the creator's words.
  metadataTitle: "¿Por Qué Mis Reels No Tienen Alcance?",
  title: "¿Por qué mis Reels no tienen alcance? Lo que Instagram ha dicho de verdad",
  description:
    "¿Por qué mis Reels no tienen alcance? Lo que dicen las páginas de Instagram sobre cómo elige los Reels, el contenido republicado y qué cambiar en tu edición.",
  eyebrow: "Guía para creadores / Alcance en Instagram",
  answer:
    "Instagram dice que los Reels vienen sobre todo de cuentas que no sigues y se ordenan según qué tan probable es que cada espectador los vea, les dé me gusta, los reenvíe o visite el audio. No publica pesos, así que cualquier multiplicador exacto es una afirmación de terceros. Lo que controlas es el material original, una exportación limpia y los primeros segundos, y todo eso vive en la edición.",
  proof: proofCaptions,
  sections: [
    {
      heading: "¿Cómo elige Instagram qué Reels mostrar?",
      paragraphs: [
        `La explicación de ranking de Instagram, publicada el 31 de mayo de 2023, dice que los Reels se toman sobre todo de cuentas que no sigues y luego se ordenan según qué tan interesantes parecen para ti. Nombra las predicciones: qué tan probable es que lo reenvíes, lo veas completo, le des me gusta o visites la página del audio ([Instagram](${IG_RANKING})).`,
        `Una página más nueva de Meta, marcada como actualizada el 11 de noviembre de 2025, describe cuatro pasos: reunir Reels candidatos, usar un modelo ligero para elegir cerca de 100, predecir la relevancia y ordenar por puntaje ([transparencia de Meta](${IG_REELS_AI})). Los Reels que se predice que aportarán más valor se muestran antes. Ninguna de las dos páginas da una fórmula, así que trata cualquier artículo sobre un "orden secreto de señales" como una suposición, salvo que cite estas dos páginas.`,
      ],
    },
    {
      heading: "¿Qué señales lista Instagram y qué números se guarda?",
      paragraphs: [
        `La publicación de 2023 lista, más o menos por orden de importancia, tu propia actividad, tu historial con quien publica, información sobre el Reel como el audio y lo visual, e información sobre quien publica ([Instagram](${IG_RANKING})). La página de 2025 añade datos como si el espectador vio al menos tres segundos, los comentarios, los me gusta, los guardados, los reenvíos, los envíos externos y el tiempo dedicado al Reel ([transparencia de Meta](${IG_REELS_AI})).`,
        "Lo que ninguna de las dos páginas da es un peso: ni cuánto vale un reenvío frente a un me gusta, ni un porcentaje mínimo de visualización. Afirmaciones como \"los envíos valen tres veces más\" vienen de terceros y las listamos como no confirmadas en nuestro registro de cambios.",
      ],
      fold: {
        summary: "Fechas y límites de cada página de Instagram que leímos",
        paragraphs: [
          "Explicación del ranking de Instagram: publicada el 31 de mayo de 2023, sin fecha de actualización posterior. Página de transparencia de Meta sobre Reels: actualizada el 11 de noviembre de 2025. Pautas de contenido original: sin fecha visible, pie de página de 2026. Cómo se premia a los creadores originales: 30 de abril de 2026. Recomendaciones y originalidad: 30 de abril de 2024. Consejos de elegibilidad: 30 de agosto de 2022, actualizada el 25 de abril de 2023.",
          `La página de ayuda propia de Instagram con las Pautas de recomendación y las páginas de ayuda de etiquetas de IA devolvieron una carcasa vacía a nuestro lector el 7 de diciembre de 2026, así que no las usamos. Lista completa con fechas: [cambios de plataforma, confirmados vs reportados](/es/guias/${PLATFORM_GUIDE_ES_SLUGS["platform-changes-confirmed-vs-reported"]}).`,
        ],
      },
    },
    {
      heading: "¿Limita Instagram el alcance de los Reels republicados o con marca de agua?",
      paragraphs: [
        `Sí, para las personas que todavía no siguen la cuenta. Las pautas de contenido original de Instagram dicen que el contenido no original puede quedar no apto para recomendaciones a quienes no te siguen, que los bordes, las marcas de agua, los cambios de velocidad y simplemente dar crédito al creador no cuentan como ediciones sustanciales, y que los feeds de los seguidores no se ven afectados ([Instagram para creadores](${IG_ORIGINAL})).`,
        `La elegibilidad se juzga sobre las publicaciones recientes en un periodo móvil de 30 días, y los creadores pueden revisar el Estado de la cuenta y apelar. El 30 de abril de 2026 Instagram extendió estos límites de los Reels a las fotos y los carruseles ([Instagram para creadores](${IG_ORIG_2026})). Cuando encuentra contenido idéntico, recomienda solo el original y etiqueta la copia ([Instagram para creadores](${IG_ORIG_2024})).`,
      ],
    },
    {
      heading: "¿Qué dice la guía propia de Instagram que reduce el alcance o arriesga la eliminación?",
      paragraphs: [
        "Solo se listan los puntos que Instagram o Meta afirman en una página que leímos. Donde no pudimos leer la página, lo decimos en lugar de adivinar.",
      ],
      bullets: [
        `Los Reels no originales o reutilizados y el contenido agregado; la guía dice que evites volver a subir Reels que ya están en Instagram, y lista los Reels con marca de agua o borrosos como visiblemente reciclados o de baja calidad ([Instagram para creadores](${IG_ELIGIBILITY}), actualizada en abril de 2023).`,
        "El contenido que infringe las Normas de la comunidad: las eliminaciones recientes o repetidas pueden dejar a toda una cuenta no apta para recomendaciones (misma página).",
        `El contenido realista de IA sin declarar, que según Meta puede quedar no apto para recomendaciones ([Meta](${META_AI_LABELS}), actualizada el 2 de diciembre de 2026), y los perfiles con una persona generada por IA que omiten la etiqueta ([Instagram para creadores](${IG_AI_PROFILE})).`,
        "Anzuelo de interacción: no pudimos confirmar una afirmación específica de Instagram; la página de Meta que leímos nombra solo a Facebook.",
        "Música y derechos de autor en Instagram: no se leyó en esta sesión, así que no hacemos ninguna afirmación.",
      ],
    },
    {
      heading: "¿Qué conviene cambiar en la edición para darle al Reel la mejor oportunidad?",
      paragraphs: [
        `La guía para creadores de Instagram dice que mantengas los Reels verticales en 9:16, en alta resolución y de menos de 3 minutos, y que atrapes al espectador en los primeros 3 segundos ([Instagram para creadores](${IG_ELIGIBILITY}), actualizada en abril de 2023). En la edición eso significa: exporta en 9:16 desde el archivo de tu proyecto sin la marca de agua de otra app, pon la idea central en la frase de apertura y añade tu propia voz o contexto a cualquier clip que no grabaste tú. Esteban Moreno Media edita Reels a partir de tus clips, desde ${F.from} por video; mira la [edición de Reels en Miami](/es/editor-de-reels-miami) o en [Fort Lauderdale](/es/editor-de-reels-fort-lauderdale), y nuestra [guía de zonas seguras](/es/guias/video-vertical-horizontal-y-zonas-seguras) para el encuadre.`,
      ],
    },
  ],
  faqs: [
    { question: "¿Instagram penaliza los Reels con marca de agua de TikTok?", answer: "La guía de Instagram lista los Reels con marca de agua como contenido visiblemente reciclado que puede quedar fuera de las recomendaciones a quienes no te siguen, y dice que una marca de agua no cuenta como edición." },
    { question: "¿Instagram publica cuánto vale un reenvío frente a un me gusta?", answer: "No. Las páginas de Instagram y Meta listan señales como reenvíos, me gusta, guardados y tiempo de visualización, pero no publican pesos." },
    { question: "¿Cuánto puede durar un Reel para seguir siendo apto para recomendaciones?", answer: "La guía para creadores de Instagram, actualizada en abril de 2023, dice que mantengas los Reels en menos de 3 minutos. No encontramos una declaración más reciente sobre la duración." },
    { question: "¿Dónde puedo ver si mi cuenta tiene límites?", answer: "Instagram remite a los creadores al Estado de la cuenta, que muestra si el contenido es apto para ser recomendado y permite pedir una revisión." },
  ],
};

const tiktokGuide: PlatformGuideCopy = {
  slug: PLATFORM_GUIDE_ES_SLUGS["tiktok-reach-what-tiktok-says"],
  metadataTitle: "Alcance en TikTok: Qué Dice TikTok",
  title: "Alcance en TikTok: lo que TikTok ha dicho de verdad sobre el feed Para ti",
  description:
    "Lo que dicen las páginas de TikTok sobre cómo funciona el feed Para ti, el reentrenamiento en EE. UU. de 2026 que no pudimos confirmar y qué de tu edición puede dejar un video fuera.",
  eyebrow: "Guía para creadores / Alcance en TikTok",
  answer:
    "TikTok dice que su feed Para ti selecciona los videos aptos, predice qué tan probable es que interactúes con cada uno, los ordena, revisa la similitud y aplica reglas de recomendación. También dice que reentrenará el algoritmo de EE. UU., pero ninguna página oficial confirma un reentrenamiento en abril. Lo que controlas es la originalidad, el etiquetado y el ritmo, y todo eso está en la edición.",
  proof: proofShorts,
  sections: [
    {
      heading: "¿Cómo elige TikTok qué aparece en el feed Para ti?",
      paragraphs: [
        `La página del sistema de recomendación de TikTok describe una secuencia: seleccionar los videos aptos, predecir qué tan probable es que interactúes con cada uno, ordenarlos, hacer una revisión de similitud y aplicar reglas de recomendación. Los videos que quedan más arriba y pasan esos pasos forman tu feed ([transparencia de TikTok](${TT_SYSTEM})).`,
        "La página lista sus propios criterios: seguridad para una audiencia amplia, respeto por los contextos locales, neutralidad del contenido, impulsar oportunidades de expresión original y creativa, y exploración de temas variados. No muestra fecha de publicación, solo un aviso de derechos de autor de 2025, y no publica pesos, así que toda afirmación de una fórmula exacta es una suposición.",
      ],
    },
    {
      heading: "¿Qué señales dice TikTok que usa?",
      paragraphs: [
        `Del lado del espectador, TikTok lista los videos que ves, a los que das me gusta o que compartes, además de la región, el idioma del dispositivo, las interacciones recientes y a quién sigues. Del lado del video, lista cuándo y dónde se publicó, el idioma configurado por el autor, la banda sonora, la duración y los hashtags. Las interacciones que dice predecir son me gusta, envíos, comentarios, marcas de No me interesa, seguimientos, videos vistos hasta el final, saltos, favoritos, tiempo de visualización y toques en la banda sonora ([transparencia de TikTok](${TT_SYSTEM})).`,
        "La misma página dice que los videos consecutivos demasiado parecidos, como los que usan el mismo sonido, pueden cambiarse por contenido más variado. Eso es una afirmación sobre el feed de un espectador, no una penalización a tu cuenta.",
      ],
    },
    {
      heading: "¿TikTok reentrenó su feed de EE. UU. en abril de 2026?",
      paragraphs: [
        `No pudimos confirmarlo. La declaración oficial es del 23 de enero de 2026: la empresa conjunta TikTok USDS reentrenará, probará y actualizará el algoritmo de recomendación de contenido con datos de usuarios de EE. UU., y el algoritmo estará protegido en la nube de Oracle en ese país. La página no da calendario, frecuencia ni hitos ([sala de prensa de TikTok](${TT_JV})).`,
        `Las afirmaciones de un reentrenamiento en abril en sistemas de Oracle aparecen solo en blogs de terceros, y no encontramos ninguna página de TikTok ni de Oracle que diga que un reentrenamiento terminó. Por eso lo listamos como no confirmado en el [registro de cambios](/es/guias/${PLATFORM_GUIDE_ES_SLUGS["platform-changes-confirmed-vs-reported"]}). El consejo práctico no depende de eso: compara tus propios números de videos vistos hasta el final y de saltos mes a mes, en lugar de volver a cortar todo por un rumor.`,
      ],
    },
    {
      heading: "¿Qué dice la política de TikTok que puede dejar un video fuera de Para ti?",
      paragraphs: [
        `Las Normas de la comunidad de TikTok, publicadas el 25 de agosto de 2026 y vigentes desde el 24 de septiembre de 2026, son la fuente de cada punto de esta lista ([Normas de la comunidad de TikTok](${TT_GUIDELINES})).`,
      ],
      bullets: [
        "El material no original o reutilizado sin nada nuevo no es apto para el feed Para ti; publica solo contenido que creaste o que tienes derecho a compartir.",
        "Interacción falsa: los servicios de intercambio y las herramientas o scripts de automatización que inflan las señales están prohibidos; el contenido que manipula a las personas para que den regalos, me gusta o seguimientos no es apto para Para ti.",
        "El contenido generado por IA o muy editado que muestre escenas o personas realistas debe etiquetarse; el contenido sin etiqueta puede ser eliminado, restringido o etiquetado por TikTok.",
        "Las cuentas engañosas o no auténticas pueden ser bloqueadas o restringidas en la búsqueda y en Para ti.",
        "Música y derechos de autor: la página de TikTok dice solamente que publiques lo que tienes derecho a compartir; sus páginas de ayuda específicas sobre música no se leyeron.",
      ],
    },
    {
      heading: "¿Qué conviene cambiar en la edición para darle a un TikTok una oportunidad justa?",
      paragraphs: [
        `Como TikTok dice que predice los videos vistos hasta el final, los saltos y el tiempo de visualización, ajusta el ritmo hasta que cada parte gane sus segundos. Como el material reutilizado sin nada nuevo no es apto, añade tu propia voz en off, estructura o contexto a cualquier clip prestado, y anota qué tomas se hicieron con IA para que la etiqueta sea exacta. Esteban Moreno Media edita TikToks, Reels y Shorts a partir de tus clips, desde ${F.from} por video; mira la [edición de TikTok y video corto en Miami](/es/editor-de-video-corto-para-redes-miami), la [edición para creadores de contenido](/es/edicion-de-video-para-creadores-de-contenido-miami) y la [calculadora de costo de edición de Reels](/es/calculadora-de-costo-de-edicion-de-reels).`,
      ],
    },
  ],
  faqs: [
    { question: "¿TikTok cambió su algoritmo de EE. UU. en 2026?", answer: "La declaración de TikTok del 23 de enero de 2026 dice que la empresa conjunta de EE. UU. reentrenará, probará y actualizará el algoritmo de recomendación con datos de EE. UU. Ninguna página oficial que encontramos confirma un reentrenamiento terminado ni una fecha." },
    { question: "¿TikTok dice que el contenido original se posiciona mejor?", answer: "Su página de recomendación lista impulsar oportunidades de expresión original y creativa entre sus criterios, y sus Normas de la comunidad dicen que el material no original o reutilizado sin nada nuevo no es apto para Para ti. No publica pesos." },
    { question: "¿Tengo que etiquetar los videos generados por IA en TikTok?", answer: "Las Normas de la comunidad de TikTok dicen que los creadores deben etiquetar el contenido generado por IA o muy editado que muestre escenas o personas realistas, y que el contenido sin etiqueta puede ser eliminado, restringido o etiquetado." },
    { question: "¿Puedo publicar el mismo video en TikTok y en Instagram?", answer: "Las normas de TikTok tratan de la originalidad y del derecho a compartir el contenido, no de publicar tu propio material en varias plataformas. Instagram lista los Reels con marca de agua como de menor calidad, así que exporta una versión limpia para cada una." },
  ],
};

const youtubeGuide: PlatformGuideCopy = {
  slug: PLATFORM_GUIDE_ES_SLUGS["youtube-shorts-reach-what-youtube-says"],
  // 2026-12-14 influencer reverse funnel: autocomplete "why are my reels not getting views" / "por que mis reels no tienen alcance"; YouTube Help threads "stopped getting views on YouTube shorts" / "Mis Shorts Están Recibiendo CERO Views". Titles use the creator's words.
  metadataTitle: "¿Por Qué Mis Shorts No Tienen Vistas?",
  title: "¿Por qué mis Shorts no tienen vistas? Lo que YouTube ha dicho de verdad",
  description:
    "Lo que dicen las páginas de YouTube sobre cómo se cuentan las vistas de Shorts desde 2026, dónde los encuentran los espectadores y qué políticas pueden limitar los ingresos.",
  eyebrow: "Guía para creadores / Alcance en YouTube Shorts",
  answer:
    "YouTube dice que una vista ahora cuenta desde el primer fotograma en todos los formatos y que la definición anterior se llama vista con interacción, con las recomendaciones declaradas sin cambios. No publica una fórmula de ranking específica para Shorts. Lo que controlas es el segundo de apertura, la estructura original y la declaración honesta, y todo eso está en la edición.",
  proof: proofShorts,
  sections: [
    {
      heading: "¿Cómo se cuentan ahora las vistas de los YouTube Shorts?",
      paragraphs: [
        `La publicación del blog de YouTube del 19 de agosto de 2026, vigente desde el 24 de agosto, dice que las vistas se cuentan desde el primer fotograma en todos los formatos, incluidos los Shorts. La definición anterior ahora se llama vista con interacción (engaged view), que cuenta cuando alguien hace clic para ver o ve más allá de los segundos iniciales. La publicación dice que las recomendaciones y la elegibilidad del Programa de socios, que se apoya en las vistas calificadas, no cambian ([blog de YouTube](${YT_VIEWS_BLOG})).`,
        `Esto sigue al 31 de marzo de 2025, cuando una vista de Short empezó a contar cada vez que el Short arranca o se repite, sin tiempo mínimo de visualización ([Ayuda de YouTube](${YT_SHORTS})). Una estimación de coespectadores de noviembre de 2026 también suma a los conteos públicos a las personas que miran juntas en una TV ([Ayuda de YouTube](${YT_COUNTED})). Por eso un número más grande no prueba un mejor video.`,
      ],
    },
    {
      heading: "¿Dónde encuentran los espectadores los Shorts y cuánto puede durar uno?",
      paragraphs: [
        `YouTube lista la pestaña Shorts en la app, los resultados de búsqueda, incluso en TV, la página de inicio de YouTube, la página de inicio del canal, y las suscripciones y notificaciones como lugares donde se pueden encontrar los Shorts. Un Short puede durar hasta 3 minutos con la cámara de varios segmentos, y la página nombra 1080p como la resolución máxima de subida ([Ayuda de YouTube](${YT_SHORTS})).`,
        "Lo práctico para la edición es que un Short no se ve únicamente en el feed de deslizar. En la búsqueda o en la página de un canal, el espectador ve el primer fotograma antes de pulsar reproducir, así que el fotograma de apertura y la primera frase funcionan a la vez como miniatura y como gancho.",
      ],
    },
    {
      heading: "¿YouTube dice cómo se clasifican los Shorts?",
      paragraphs: [
        `No en las páginas que leímos. La página de recomendaciones de YouTube lista como señales el comportamiento de visualización, los me gusta, los no me gusta, las suscripciones, los comentarios y las encuestas de satisfacción, y dice que la reputación y la calidad del canal afectan cómo y a quién se muestra el contenido; no menciona los Shorts ([YouTube](${YT_RECS})).`,
        `Las preguntas frecuentes de la Ayuda de YouTube dicen que el sistema mira lo que los espectadores ven y no ven, lo que buscan, los me gusta y no me gusta, y los comentarios de No me interesa, y que un video con bajo rendimiento no perjudica por sí mismo a un canal ([Ayuda de YouTube](${YT_FAQ})). No tiene una sección sobre Shorts. Por eso no hacemos ninguna afirmación de ranking específica de Shorts.`,
        `Una página de Ayuda de YouTube sí describe el reproductor de Shorts: muestra un feed de Shorts personalizado según lo que YouTube cree que querrás ver después (paráfrasis; la página está en inglés), y añade que distintas funciones de YouTube se apoyan más en ciertas señales de recomendación que en otras ([Ayuda de YouTube](${YT_RECS_HELP})). No dice que los Shorts y los videos largos funcionen con sistemas separados.`,
      ],
      fold: {
        summary: "Reportado: lo que se dice que cubrió una sesión de preguntas y respuestas de YouTube de 2023",
        paragraphs: [
          `REPORTADO, no confirmado por una página de YouTube que leímos. Search Engine Journal escribió el 28 de agosto de 2023 que el responsable del producto Shorts de YouTube, Todd Sherman, respondió preguntas de creadores y dijo que ambos formatos comparten un objetivo, llevar los videos a las personas a quienes les importan, mientras que los Shorts se distinguen porque los espectadores suelen deslizar por un feed y los de formato largo eligen qué ver ([Search Engine Journal](${YT_SHORTS_PRESS})). Otros medios describen sistemas de recomendación separados para Shorts y formato largo y una pequeña audiencia de prueba que se amplía o se reduce; no encontramos esa redacción en ninguna página de YouTube, así que no la afirmamos como hecho. El artículo tiene tres años y la definición de vista cambió en 2026.`,
        ],
      },
    },
    {
      heading: "¿Qué dice la política de YouTube que puede limitar los ingresos o el alcance?",
      paragraphs: [
        "Cada punto de abajo viene de una página de Ayuda de YouTube que leímos el 7 de diciembre de 2026.",
      ],
      bullets: [
        `El contenido repetitivo o producido en masa, incluido el contenido de IA hecho con plantillas genéricas, y el contenido reutilizado sin comentario ni valor añadido, no es apto para generar ingresos, con riesgo de monetización para todo el canal ([Ayuda de YouTube](${YT_INAUTHENTIC})).`,
        `Interacción falsa y clickbait malicioso: los títulos o miniaturas engañosos están prohibidos, mientras que pedir a los espectadores que den me gusta, comenten o se suscriban está permitido ([Ayuda de YouTube](${YT_SPAM})).`,
        `El contenido realista generado o alterado con IA debe declararse en YouTube Studio; la declaración por sí sola no restringe la audiencia ni la monetización, pero no declarar de forma repetida puede llevar a la eliminación o a la suspensión del Programa de socios ([Ayuda de YouTube](${YT_SYNTHETIC})).`,
        `Música: una reclamación de Content ID puede bloquear, monetizar o rastrear un video, y el audio reclamado puede silenciarse, recortarse o reemplazarse ([Ayuda de YouTube](${YT_COPYRIGHT})).`,
      ],
    },
    {
      heading: "¿Qué conviene cambiar en la edición para darle a un Short una oportunidad justa?",
      paragraphs: [
        `Una vista empieza en el primer fotograma, así que abre con la imagen más fuerte en lugar de un logo o un fundido lento, y juzga el corte por las vistas con interacción y la retención, no por el número principal. Dale a cada Short su propia estructura y voz para que el canal no se vea hecho con plantillas, y mantén limpios los derechos del audio. Esteban Moreno Media edita Shorts, Reels y TikToks a partir de tus clips, desde ${F.from} por video; mira la [edición de video para YouTube en Miami](/es/servicio-de-edicion-de-video-para-youtube-miami), la [edición para creadores de contenido](/es/edicion-de-video-para-creadores-de-contenido-miami) y [cómo mejorar la retención de audiencia](/es/guias/como-mejorar-la-retencion-de-audiencia-en-video).`,
      ],
    },
  ],
  faqs: [
    { question: "¿Qué es una vista con interacción en YouTube?", answer: "La publicación de YouTube del 19 de agosto de 2026 dice que la definición anterior de vista ahora se llama vista con interacción (engaged view): cuenta cuando alguien hace clic para ver o ve más allá de los segundos iniciales. Una vista ahora cuenta desde el primer fotograma." },
    { question: "¿Cuánto puede durar un YouTube Short?", answer: "La página de ayuda de Shorts de YouTube dice que hasta 3 minutos con la cámara de varios segmentos." },
    { question: "¿Tengo que declarar la IA en un Short?", answer: "YouTube exige declarar el contenido realista que esté total o parcialmente generado o alterado con IA, en YouTube Studio al subir. Las ediciones menores, como filtros, subtítulos o reparación de audio, no necesitan declaración." },
    { question: "¿YouTube dice que los Shorts necesitan un tiempo mínimo de visualización para contar como vista?", answer: "No. Desde el 31 de marzo de 2025, una vista de Short cuenta cada vez que el Short empieza a reproducirse o se repite, sin tiempo mínimo de visualización." },
  ],
};

const guideBySlug: Record<string, PlatformGuideCopy> = Object.fromEntries(
  [logGuide, instagramGuide, tiktokGuide, youtubeGuide].map((copy) => [copy.slug, copy]),
);

/** The Spanish twin of an English platform guide, shaped for GuideDetailPage. */
export function getPlatformGuideEs(enSlug: PlatformGuideEnSlug): Guide {
  const copy = guideBySlug[PLATFORM_GUIDE_ES_SLUGS[enSlug]];
  if (!copy) throw new Error(`Unknown Spanish platform guide for ${enSlug}`);
  return {
    ...copy,
    id: `platform-${enSlug}` as unknown as GuideId,
    locale: "es",
    companionPath: `/guides/${enSlug}`,
  };
}

export function getPlatformGuidesEs(): Guide[] {
  return PLATFORM_GUIDE_SLUGS.map(getPlatformGuideEs);
}

export function buildPlatformGuideMetadataEs(enSlug: PlatformGuideEnSlug): Metadata {
  const guide = getPlatformGuideEs(enSlug);
  return buildPageMetadata({
    title: guide.metadataTitle,
    description: guide.metaDescription ?? guide.description,
    path: `/es/guias/${guide.slug}`,
    locale: "es",
    languages: platformGuideAlternates(enSlug),
  });
}
