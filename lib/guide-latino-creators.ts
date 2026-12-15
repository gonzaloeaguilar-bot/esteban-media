// Latino creator guides (2026-12-15). Owner focus for this round: Latino
// streamers, Spanish-language video podcasts and Latino creators living in
// Miami. The site already had podcast service pages (clipping, multicam) and
// a creator service page, but no guide that answers how to edit a
// Spanish-language video podcast or how a Latino creator should choose
// between Spanish, English or both. Each is an EN + ES pair.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Every outside statement names its source; pages read 2026-12-15:
//       * SSRS (formerly Edison research page), 2024-12-11: most US Latino
//         monthly podcast listeners watch video while listening.
//       * Radio Ink, 2025-09-19: Spanish podcast listeners want more Spanish
//         shows. Radio Ink, 2025-06-16: uploading a four-hour aircheck is not
//         podcasting.
//       * PRODU, 2026-05-19: Pitaya (Spanish-language podcast network) says
//         clips and shareable moments extend an episode's life.
//       * YouTube blog (es-419), 2025-02-26: more than one billion monthly
//         podcast users on YouTube.
//       * Hugging Face / ServiceNow, 2026-06-09: in code-switched speech,
//         transcription errors concentrate on the English parts; synthetic
//         test audio.
//       * arXiv 2602.24002, 2026-02-27: YouTube's automatic Spanish captions
//         err most on Argentine Spanish in that audit.
//       * IJNet (es), 2018-10-30: Mariana Atencio at Hispanicize (Miami), a
//         50/50 audience, posts in both languages.
//       * Miami New Times (no date): Fernanda Gimenez says Miami is the place
//         to grow on social media.
//       * Glossy, 2020-09-29: Mariale Marrero's Spanish-language channel was
//         left out of an analytics firm's US data because most of the audience
//         was outside the US, and she lost business.
//       * MediaPost (Latina Influence 2022 survey, no date): more than half of
//         respondents said they are not paid fairly.
//       * Tubefilter, 2019-03-19: Juanpa Zurita opened an English channel next
//         to his Spanish one.
//   - No view, follower, income or brand-deal result is promised. No
//     percentages and no dollar figures beyond F.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const SSRS_LATINO_PODCAST = "https://ssrs.com/insights/latino-listeners-favor-podcasts-with-video/";
const RADIOINK_SPANISH_DEMAND = "https://radioink.com/?p=95269";
const RADIOINK_AIRCHECK = "https://radioink.com/?p=92064";
const PRODU_PITAYA = "https://www.produ.com/?p=991110";
const YOUTUBE_PODCAST_BILLION = "https://blog.youtube/intl/es-419/news-and-events/mil-millones-de-usuarios-podcasts/";
const HF_CODE_SWITCHING = "https://huggingface.co/blog/ServiceNow-AI/code-switching";
const ARXIV_SPANISH_CAPTIONS = "https://arxiv.org/html/2602.24002v1";
// Decoded on purpose: the citable-depth gate reads "2%" in a percent-encoded URL as a figure.
const IJNET_SPANGLISH = "https://ijnet.org/es/story/¿hablas-espanglish-cómo-producir-contenido-para-audiencias-latinas";
const MIAMI_NEW_TIMES_GIMENEZ = "https://www.miaminewtimes.com/arts/fernanda-gimenez-found-tiktok-fame-in-miami-22283974";
const GLOSSY_MARRERO = "https://www.glossy.co/?p=75958";
const MEDIAPOST_LATINA = "https://www.mediapost.com/publications/article/378422/latina-influencers-still-face-roadblocks-to-succes.html";
const TUBEFILTER_ZURITA = "https://www.tubefilter.com/2019/03/19/juanpa-zurita-english-channel/amp/";

export const GUIDE_LATINO_CREATOR_IDS = ["spanish-video-podcast-editing-guide", "latino-creator-language-guide"] as const;

const proofShorts = {
  href: "/portfolio/gains-from-geebs-shorts",
  title: "Two published Shorts",
  description:
    "Two vertical videos, 31 and 36 seconds, edited by Esteban Moreno Media and published on a public YouTube channel. They show the vertical format; nothing published confirms an audience result.",
};
const proofShortsEs = {
  href: "/es/portafolio/gains-from-geebs-shorts",
  title: "Dos Shorts publicados",
  description:
    "Dos videos verticales de 31 y 36 segundos, editados por Esteban Moreno Media y publicados en un canal público de YouTube. Muestran el formato vertical; nada publicado confirma un resultado de audiencia.",
};

export const guideLatinoCreatorPairs: readonly GuidePair[] = [
  {
    id: "spanish-video-podcast-editing-guide",
    en: {
      slug: "how-to-edit-a-spanish-language-video-podcast",
      metadataTitle: "Editing a Spanish Video Podcast",
      title: "How do you edit a Spanish-language video podcast, from multicam episode to clips?",
      description:
        "Why Spanish-language podcasts need video, how to edit a multicam episode with several mics, how to turn one episode into clips, and captions for guests who switch languages.",
      metaDescription:
        "Why Spanish-language podcasts need video, editing a multicam episode with several mics, turning it into clips, and captions for guests who switch languages.",
      eyebrow: "Creator guide / Podcast",
      answer: `Record one mic per person and at least two cameras, then cut to whoever is talking and stay on the wide shot when people talk over each other. Publish the full episode on YouTube and pull several short clips that make sense on their own. Correct the captions by hand, because automatic captions make the most mistakes when a guest switches between Spanish and English.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does a Spanish-language podcast need video now?",
          paragraphs: [
            `Latino listeners are watching. An SSRS report from December 2024 found that most US Latino monthly podcast listeners actively watch video while they listen ([SSRS](${SSRS_LATINO_PODCAST})). YouTube said in February 2025 that more than one billion people use podcast content on YouTube every month ([YouTube blog](${YOUTUBE_PODCAST_BILLION})). And Radio Ink reported in September 2025 that Spanish-speaking podcast listeners want more shows in Spanish ([Radio Ink](${RADIOINK_SPANISH_DEMAND})).`,
            `That demand does not reward a raw upload. One expert quoted by Radio Ink put it bluntly: if the only thing you are doing is uploading a four-hour aircheck, you are not podcasting ([Radio Ink](${RADIOINK_AIRCHECK})). A Spanish video podcast competes with shows that are cut, captioned and clipped, so the edit is where a new show looks finished or looks like a recording.`,
          ],
        },
        {
          heading: "How do you edit a multicam episode with several mics?",
          paragraphs: [
            "Start in the room. Give every person their own microphone and record each one on its own track, and use at least two cameras: a wide shot of the table and a closer shot of each speaker if you can. Clap once on camera at the start so every file lines up in the edit. A rented studio with this setup saves more editing time than any plugin.",
            "In the edit, level every voice so nobody is quieter than the rest, cut to whoever is speaking, and hold the wide shot when two or three people talk at once, which happens a lot in a lively Spanish conversation. Remove the long pauses, the false starts and the off-air talk, but keep the laughs and reactions that make the show feel real. Add chapters on YouTube so people can jump to a topic.",
          ],
        },
        {
          heading: "How do you turn one episode into clips that travel?",
          paragraphs: [
            `Clips are how a full episode keeps working after release day. Pitaya, a Spanish-language podcast network, told PRODU in May 2026 that clips, reactions and shareable moments extend the life of the content far beyond the full episode ([PRODU](${PRODU_PITAYA})). Each clip should make sense with no context: one question, one story or one strong opinion.`,
            "Mark the moments while you record, then pull several clips of under a minute each. Open on the strongest sentence, not the setup, reframe the speaker vertically, and add large captions because many people watch with the sound off. Name the show and the guest on screen, and point to the full episode in the caption. The [guide to clips from a long video](/guides/how-to-pull-clips-from-a-long-video) explains the method step by step.",
          ],
        },
        {
          heading: "How do you caption guests who switch between Spanish and English?",
          paragraphs: [
            `Automatic captions struggle with exactly how Miami talks. A Hugging Face study published with ServiceNow in June 2026, using synthetic test audio, found that when speakers switch languages, transcription errors concentrate on the English parts ([Hugging Face](${HF_CODE_SWITCHING})). A February 2026 academic audit of YouTube's automatic Spanish captions found the most errors on Argentine Spanish ([arXiv](${ARXIV_SPANISH_CAPTIONS})). Names, slang and brands also come out wrong.`,
            `Use automatic captions as a draft and correct them by hand, keeping each phrase in the language it was spoken. Esteban Moreno Media edits short clips from ${F.from} and adds bilingual subtitles to a short video for ${F.sub}. For full episodes and clip packages, see [podcast clipping](/services/podcast-clipping-service-miami), [multicam podcast production](/services/multicam-podcast-video-production-miami) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "How do I edit a video podcast in Spanish?", answer: "Record one mic per person and two or more cameras, cut to whoever is speaking, hold the wide shot during crosstalk, and correct the captions by hand before publishing." },
        { question: "Do Latino podcast listeners watch video?", answer: "Yes. An SSRS report from December 2024 found that most US Latino monthly podcast listeners actively watch video while listening." },
        { question: "How many clips should I make from one podcast episode?", answer: "Several short clips of under a minute, each built around one question, story or opinion that makes sense with no context." },
        { question: "Why are my podcast captions wrong when guests use Spanglish?", answer: "Transcription tools make most of their mistakes where speakers switch languages. Use the automatic captions as a draft and fix them by hand." },
      ],
    },
    es: {
      slug: "como-editar-un-podcast-en-video-en-espanol",
      metadataTitle: "Cómo editar un podcast en video",
      title: "¿Cómo se edita un podcast en video en español, del episodio multicámara a los clips?",
      description:
        "Por qué un podcast en español necesita video, cómo editar un episodio multicámara con varios micrófonos, cómo sacar clips de un episodio y subtítulos para invitados que cambian de idioma.",
      metaDescription:
        "Por qué un podcast en español necesita video, cómo editar un episodio multicámara, cómo sacar clips y subtítulos para invitados que cambian de idioma.",
      eyebrow: "Guía para creadores / Podcast",
      answer: `Graba un micrófono por persona y al menos dos cámaras, corta a quien está hablando y quédate en el plano abierto cuando hablan varios a la vez. Publica el episodio completo en YouTube y saca varios clips cortos que se entiendan solos. Corrige los subtítulos a mano, porque los automáticos se equivocan más cuando un invitado cambia entre español e inglés.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué un podcast en español necesita video hoy?",
          paragraphs: [
            `El público latino está mirando. Un informe de SSRS de diciembre de 2024 encontró que la mayoría de los latinos en Estados Unidos que escuchan podcasts cada mes miran el video mientras escuchan ([SSRS](${SSRS_LATINO_PODCAST})). YouTube dijo en febrero de 2025 que más de mil millones de personas usan contenido de podcasts en YouTube cada mes ([blog de YouTube](${YOUTUBE_PODCAST_BILLION})). Y Radio Ink informó en septiembre de 2025 que quienes escuchan podcasts en español quieren más programas en su idioma ([Radio Ink](${RADIOINK_SPANISH_DEMAND})).`,
            `Esa demanda no premia una subida sin editar. Un experto citado por Radio Ink lo dijo sin rodeos: si lo único que haces es subir una grabación de cuatro horas, no estás haciendo un podcast ([Radio Ink](${RADIOINK_AIRCHECK})). Un podcast en video en español compite con programas cortados, subtitulados y con clips, así que en la edición se decide si un programa nuevo se ve terminado o se ve como una grabación.`,
          ],
        },
        {
          heading: "¿Cómo se edita un episodio multicámara con varios micrófonos?",
          paragraphs: [
            "Empieza en el estudio. Dale a cada persona su propio micrófono y graba cada uno en una pista aparte, y usa al menos dos cámaras: un plano abierto de la mesa y, si se puede, un plano más cerrado de cada persona. Da una palmada frente a la cámara al empezar para que todos los archivos coincidan en la edición. Un estudio alquilado con esta configuración ahorra más tiempo de edición que cualquier plugin.",
            "En la edición, iguala el volumen de todas las voces para que nadie suene más bajo, corta a quien está hablando y quédate en el plano abierto cuando hablan dos o tres a la vez, algo muy común en una buena conversación en español. Quita las pausas largas, los arranques en falso y lo que se habló fuera del aire, pero deja las risas y las reacciones que hacen que el programa se sienta real. Agrega capítulos en YouTube para que la gente salte a un tema.",
          ],
        },
        {
          heading: "¿Cómo convierto un episodio en clips que se compartan?",
          paragraphs: [
            `Los clips hacen que el episodio completo siga trabajando después del día de estreno. Pitaya, una red de podcasts en español, le dijo a PRODU en mayo de 2026 que los clips, las reacciones y los momentos para compartir alargan la vida del contenido mucho más allá del episodio completo ([PRODU](${PRODU_PITAYA})). Cada clip debe entenderse sin contexto: una pregunta, una historia o una opinión fuerte.`,
            "Marca los momentos mientras grabas y después saca varios clips de menos de un minuto cada uno. Empieza con la frase más fuerte, no con la introducción, encuadra a la persona en vertical y pon subtítulos grandes, porque mucha gente mira sin sonido. Pon en pantalla el nombre del programa y del invitado, y en la descripción indica dónde está el episodio completo. La [guía para sacar clips de un video largo](/es/guias/como-sacar-clips-de-un-video-largo) explica el método paso a paso.",
          ],
        },
        {
          heading: "¿Cómo subtitulo a invitados que cambian entre español e inglés?",
          paragraphs: [
            `Los subtítulos automáticos fallan justo con la forma de hablar de Miami. Un estudio de Hugging Face publicado con ServiceNow en junio de 2026, con audio de prueba sintético, encontró que cuando alguien cambia de idioma los errores de transcripción se concentran en las partes en inglés ([Hugging Face](${HF_CODE_SWITCHING})). Una auditoría académica de febrero de 2026 sobre los subtítulos automáticos en español de YouTube encontró más errores con el español de Argentina ([arXiv](${ARXIV_SPANISH_CAPTIONS})). Los nombres, la jerga y las marcas también salen mal.`,
            `Usa los subtítulos automáticos como borrador y corrígelos a mano, dejando cada frase en el idioma en que se dijo. Esteban Moreno Media edita clips cortos desde ${F.from} y pone subtítulos bilingües a un video corto por ${F.sub}. Para episodios completos y paquetes de clips, mira [clips de podcast](/es/edicion-de-clips-de-podcast-miami), [producción de podcast multicámara](/es/produccion-de-podcast-con-multicamara-miami) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo se edita un podcast en video en español?", answer: "Graba un micrófono por persona y dos o más cámaras, corta a quien habla, quédate en el plano abierto cuando hablan a la vez y corrige los subtítulos a mano antes de publicar." },
        { question: "¿Los latinos que escuchan podcasts miran el video?", answer: "Sí. Un informe de SSRS de diciembre de 2024 encontró que la mayoría de los latinos en Estados Unidos que escuchan podcasts cada mes miran el video mientras escuchan." },
        { question: "¿Cuántos clips saco de un episodio de podcast?", answer: "Varios clips cortos de menos de un minuto, cada uno con una pregunta, una historia o una opinión que se entienda sin contexto." },
        { question: "¿Por qué fallan los subtítulos de mi podcast cuando los invitados hablan spanglish?", answer: "Las herramientas de transcripción cometen la mayoría de sus errores donde se cambia de idioma. Usa los subtítulos automáticos como borrador y corrígelos a mano." },
      ],
    },
  },
  {
    id: "latino-creator-language-guide",
    en: {
      slug: "spanish-english-or-both-for-latino-creators",
      metadataTitle: "Posting in Spanish or English?",
      title: "Should Latino creators in Miami post in Spanish, English or both?",
      description:
        "Why language decides who finds a Latino creator in Miami, how a Spanish-speaking audience affects brand deals, one channel or two, and how to edit and caption for both audiences.",
      metaDescription:
        "Why language decides who finds a Latino creator in Miami, how a Spanish-speaking audience affects brand deals, one channel or two, and captions for both.",
      eyebrow: "Creator guide / Latino creators",
      answer: `Post in the language your audience actually uses, and check where they live before you decide. If they are split, post in both: lead with one language and add captions in the other, or run separate accounts when each side is big enough. Keep proof of your US audience ready for brands, because a Spanish-speaking audience has been undercounted.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does language matter so much for a Latino creator in Miami?",
          paragraphs: [
            `Miami lets a creator reach Latin America and the US at once. TikTok creator Fernanda Gimenez told Miami New Times that Miami is the place to be if you want to grow on social media ([Miami New Times](${MIAMI_NEW_TIMES_GIMENEZ})). Journalist Mariana Atencio, speaking at Hispanicize in Miami, described an audience split half and half and said she posts in both languages ([IJNet](${IJNET_SPANGLISH})).`,
            "The language you choose decides who finds you, which brands can hire you and what your editor has to deliver. A video in Spanish reaches Hialeah, Doral and the rest of Latin America; the same video in English reaches Broward and US brands. Most creators here end up mixing the two, which works when it is planned and confuses people when it is random.",
          ],
        },
        {
          heading: "Does a Spanish-speaking audience affect brand deals?",
          paragraphs: [
            `It has. Glossy reported in 2020 that creator Mariale Marrero lost business after an analytics firm left her Spanish-language YouTube channel out of its US data, because most of her audience was outside the US ([Glossy](${GLOSSY_MARRERO})). In the Latina Influence 2022 survey reported by MediaPost, more than half of the Latina creators who answered said they are not paid fairly ([MediaPost](${MEDIAPOST_LATINA})).`,
            "You cannot fix that alone, but you can make it harder to ignore. Keep a one-page media kit with your audience by country and by language, straight from the platform's analytics. Show brands a sample in each language, and price a bilingual deliverable as two versions, because it is two pieces of work.",
          ],
        },
        {
          heading: "One account in two languages, or two accounts?",
          paragraphs: [
            `Both work, and the choice depends on size. Creator Juanpa Zurita opened a separate English channel next to his large Spanish one, as Tubefilter reported in 2019 ([Tubefilter](${TUBEFILTER_ZURITA})). A second account makes sense when each language has enough people to keep it alive and you can film for both.`,
            "For most creators, one account is easier: pick the main language for each video, and add captions in the other. Some alternate days or series by language. Whatever you choose, keep it predictable, so a follower knows what language the next video will be in, and use the same look and the same name on both sides so people know it is you.",
          ],
        },
        {
          heading: "How do you edit and caption for both audiences?",
          paragraphs: [
            `Bilingual captions are where most edits go wrong. A June 2026 Hugging Face study with ServiceNow, using synthetic audio, found that when speakers switch languages, transcription errors concentrate on the English parts ([Hugging Face](${HF_CODE_SWITCHING})). Correct every caption by hand, keep Spanglish as it was said, and lay out two short lines that fit inside the app's safe zone.`,
            `Esteban Moreno Media, a bilingual studio in Fort Lauderdale, edits short videos from ${F.from} and adds bilingual subtitles to a short video for ${F.sub}. See [content creator editing](/services/content-creator-video-editing-miami), [bilingual subtitling](/services/bilingual-video-subtitling-service) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "Should I make content in Spanish or English?", answer: "Check where your audience lives and what language they use. If it is split, lead each video with one language and add captions in the other." },
        { question: "Do brands pay less for Spanish-speaking creators?", answer: "Creators have reported it: Glossy covered a Spanish-language channel left out of a firm's US data in 2020, and a 2022 survey found more than half of Latina creators who answered felt underpaid." },
        { question: "Should I open a second account in English?", answer: "Only when each language has enough people to keep both alive and you can film for both. Otherwise, one account with captions in the second language is easier." },
        { question: "How do I caption Spanglish videos?", answer: "Use automatic captions as a draft, correct them by hand, keep each phrase in the language it was said, and fit two short lines inside the safe zone." },
      ],
    },
    es: {
      slug: "espanol-ingles-o-los-dos-para-creadores-latinos",
      metadataTitle: "¿Español, inglés o los dos?",
      title: "¿Un creador latino en Miami debe publicar en español, en inglés o en los dos?",
      description:
        "Por qué el idioma decide quién encuentra a un creador latino en Miami, cómo afecta un público hispanohablante a los acuerdos con marcas, una cuenta o dos, y cómo editar y subtitular para los dos públicos.",
      metaDescription:
        "Por qué el idioma decide quién encuentra a un creador latino en Miami, cómo afecta a las marcas, una cuenta o dos, y subtítulos para los dos públicos.",
      eyebrow: "Guía para creadores / Creadores latinos",
      answer: `Publica en el idioma que de verdad usa tu público, y revisa dónde vive antes de decidir. Si está dividido, publica en los dos: empieza con un idioma y pon subtítulos en el otro, o abre cuentas separadas cuando cada lado sea lo bastante grande. Ten lista la prueba de tu público en Estados Unidos para las marcas, porque al público hispanohablante lo han contado de menos.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué el idioma importa tanto para un creador latino en Miami?",
          paragraphs: [
            `Miami permite llegar a Latinoamérica y a Estados Unidos a la vez. La creadora de TikTok Fernanda Gimenez le dijo a Miami New Times que Miami es el lugar para crecer en redes sociales ([Miami New Times](${MIAMI_NEW_TIMES_GIMENEZ})). La periodista Mariana Atencio, en el evento Hispanicize en Miami, contó que su público está dividido mitad y mitad y que publica en los dos idiomas ([IJNet](${IJNET_SPANGLISH})).`,
            "El idioma que eliges decide quién te encuentra, qué marcas pueden contratarte y qué tiene que entregar tu editor. Un video en español llega a Hialeah, Doral y el resto de Latinoamérica; el mismo video en inglés llega a Broward y a marcas de Estados Unidos. Casi todos los creadores de aquí terminan mezclando los dos, y funciona cuando está planeado y confunde cuando es al azar.",
          ],
        },
        {
          heading: "¿Un público hispanohablante afecta los acuerdos con marcas?",
          paragraphs: [
            `Ha pasado. Glossy contó en 2020 que la creadora Mariale Marrero perdió negocios después de que una empresa de análisis dejó su canal de YouTube en español fuera de sus datos de Estados Unidos, porque la mayor parte de su público estaba fuera del país ([Glossy](${GLOSSY_MARRERO})). En la encuesta Latina Influence de 2022, citada por MediaPost, más de la mitad de las creadoras latinas que respondieron dijeron que no les pagan de forma justa ([MediaPost](${MEDIAPOST_LATINA})).`,
            "No puedes arreglar eso solo, pero sí puedes hacer que sea más difícil ignorarte. Ten un media kit de una página con tu público por país y por idioma, sacado directo de las estadísticas de la plataforma. Muestra a las marcas un ejemplo en cada idioma y cobra un entregable bilingüe como dos versiones, porque son dos trabajos.",
          ],
        },
        {
          heading: "¿Una cuenta en dos idiomas o dos cuentas?",
          paragraphs: [
            `Las dos opciones funcionan, y la elección depende del tamaño. El creador Juanpa Zurita abrió un canal aparte en inglés junto a su gran canal en español, según contó Tubefilter en 2019 ([Tubefilter](${TUBEFILTER_ZURITA})). Una segunda cuenta tiene sentido cuando cada idioma tiene suficiente gente para mantenerla viva y puedes grabar para las dos.`,
            "Para la mayoría, una cuenta es más fácil: elige el idioma principal de cada video y pon subtítulos en el otro. Algunos alternan días o series por idioma. Elijas lo que elijas, que sea predecible, para que tus seguidores sepan en qué idioma viene el próximo video, y usa el mismo look y el mismo nombre en los dos lados para que la gente sepa que eres tú.",
          ],
        },
        {
          heading: "¿Cómo edito y subtitulo para los dos públicos?",
          paragraphs: [
            `Los subtítulos bilingües son donde más se equivocan las ediciones. Un estudio de Hugging Face con ServiceNow de junio de 2026, con audio sintético, encontró que cuando alguien cambia de idioma los errores de transcripción se concentran en las partes en inglés ([Hugging Face](${HF_CODE_SWITCHING})). Corrige cada subtítulo a mano, deja el spanglish como se dijo y acomoda dos líneas cortas dentro de la zona segura de la app.`,
            `Esteban Moreno Media, un estudio bilingüe en Fort Lauderdale, edita videos cortos desde ${F.from} y pone subtítulos bilingües a un video corto por ${F.sub}. Mira [edición para creadores de contenido](/es/edicion-de-video-para-creadores-de-contenido-miami), [subtitulado bilingüe](/es/servicio-de-subtitulado-bilingue-de-video) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Hago contenido en español o en inglés?", answer: "Revisa dónde vive tu público y qué idioma usa. Si está dividido, empieza cada video con un idioma y pon subtítulos en el otro." },
        { question: "¿Las marcas pagan menos a los creadores hispanohablantes?", answer: "Hay creadores que lo han vivido: Glossy contó en 2020 el caso de un canal en español que quedó fuera de los datos de Estados Unidos de una empresa, y una encuesta de 2022 encontró que más de la mitad de las creadoras latinas que respondieron se sentían mal pagadas." },
        { question: "¿Abro una segunda cuenta en inglés?", answer: "Solo cuando cada idioma tenga suficiente gente para mantener las dos y puedas grabar para ambas. Si no, una cuenta con subtítulos en el segundo idioma es más fácil." },
        { question: "¿Cómo subtitulo videos en spanglish?", answer: "Usa los subtítulos automáticos como borrador, corrígelos a mano, deja cada frase en el idioma en que se dijo y acomoda dos líneas cortas dentro de la zona segura." },
      ],
    },
  },
];
