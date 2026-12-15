// Spanish-speaking streamer clip channel guide (2026-12-15). Owner focus:
// Latino streamers. The site already explains how to cut clips from Twitch
// and Kick streams (lib/guide-niche-creators.ts); this pair answers the next
// question for Spanish-speaking streamers: how to run a clip channel or a
// team of clippers. One EN + ES pair.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Every outside statement names its source; pages read 2026-12-15:
//       * win.gg, 2025-07-16: among Spanish-speaking viewers, Kick's share of
//         viewership passed Twitch's over a 30-day window.
//       * Infobae, 2026-06-01: Kick held the top three spots among Hispanic
//         streamers by hours watched in May 2026.
//       * Xataka Colombia, 2024-05-22: Kick's larger cut of subscription
//         revenue is the main reason Latin American streamers move.
//       * cut.pro (es, clip tool vendor), 2026-06-29: many large Latin
//         American streamers on Kick have no clip channel and do not cut their
//         own VODs.
//       * ssemble (es, clip tool vendor), 2026-12-01: clipping campaigns pay by
//         views; long VODs slow clippers down.
//       * LevelUp, 2020-06-09: Twitch copyright warnings over music in old clips
//         threatened permanent bans.
//       * arXiv 2602.24002, 2026-02-27: YouTube's automatic Spanish captions
//         err most on Argentine Spanish in that audit.
//     Vendor pages are named as vendors.
//   - No view, income or growth result is promised. No percentages and no
//     dollar figures beyond F.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const WINGG_KICK_SPANISH = "https://win.gg/kick-overtaking-twitch-popularity-spanish-streamers/";
const INFOBAE_KICK_MAY = "https://www.infobae.com/tecno/2026/06/01/estos-fueron-los-streamers-hispanos-mas-vistos-en-mayo-de-2026-davoo-westcol-y-mas/";
const XATAKA_KICK = "https://www.xataka.com.co/streaming/que-streamers-latinoamericanos-se-estan-yendo-twitch-nueva-plataforma-kick/amp";
const CUTPRO_CLIPS = "https://cut.pro/es/blog/clipar-kick-oportunidad-2026";
const SSEMBLE_CAMPAIGNS = "https://www.ssemble.com/es/blog/best-ai-tool-to-clip-streamers-for-clipping-campaigns-2026";
const LEVELUP_DMCA = "https://www.levelup.com/noticias/streamers-en-panico-twitch-lanza-masivas-advertencias-por-copyright-en-sus-redes/";
const ARXIV_SPANISH_CAPTIONS = "https://arxiv.org/html/2602.24002v1";

export const GUIDE_LATINO_STREAMER_IDS = ["spanish-streamer-clip-channel-guide"] as const;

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

export const guideLatinoStreamerPairs: readonly GuidePair[] = [
  {
    id: "spanish-streamer-clip-channel-guide",
    en: {
      slug: "clip-channel-for-spanish-speaking-streamers",
      metadataTitle: "Clip Channels for Spanish Streamers",
      title: "How do Spanish-speaking streamers run a clip channel or a team of clippers?",
      description:
        "Why Spanish-speaking streamers need clips now that Kick leads in Spanish, how to set up a clip channel, how to work with clippers, and the rules on music and captions.",
      metaDescription:
        "Why Spanish-speaking streamers need clips now that Kick leads in Spanish, how to set up a clip channel, working with clippers, and music and caption rules.",
      eyebrow: "Creator guide / Streamers",
      answer: `Open one clip account per platform under your own name, decide who cuts the clips (you, an editor or a group of clippers), and write the rules before anyone starts: no copyrighted music, captions checked by a person, your logo and the stream link on every clip. Send clippers the VOD and the timestamps the same day, so the clips go out while the stream is still being talked about.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why do Spanish-speaking streamers need a clip channel now?",
          paragraphs: [
            `Spanish streaming moved to Kick. win.gg reported in July 2025 that among Spanish-speaking viewers, Kick's share of viewership had passed Twitch's over a 30-day window ([win.gg](${WINGG_KICK_SPANISH})), and Infobae's ranking for May 2026 put Kick streamers in the top three places among Hispanic streamers by hours watched ([Infobae](${INFOBAE_KICK_MAY})). Xataka Colombia named Kick's larger cut of subscription revenue as the main reason Latin American streamers moved ([Xataka](${XATAKA_KICK})).`,
            `A live stream only reaches people who are watching at that hour. Clips on TikTok, Shorts and Reels are how new viewers find you the next day. Even so, cut.pro, which sells clipping software, writes that many large Latin American streamers on Kick have no clip channel and do not have the time to review their own stream to cut it ([cut.pro](${CUTPRO_CLIPS})).`,
          ],
        },
        {
          heading: "How do you set up a clip channel under your own name?",
          paragraphs: [
            "Open the clip accounts yourself, one per platform, with your name and your logo, so the followers they build are yours and not a stranger's. Use the same profile photo and a clear name such as your handle plus the word clips. Link every clip account back to your Kick or Twitch channel, and pin a short video that explains who you are for viewers who have never seen you live.",
            "Then pick a rhythm you can keep. Two or three clips after every stream beat ten in one day and nothing for a week. Keep a vertical template with your camera on top, the game or the conversation below and captions in the middle, so every clip looks like yours whoever cut it. The [guide to clips from Twitch and Kick streams](/guides/how-to-make-clips-from-twitch-and-kick-streams) covers the cut itself.",
          ],
        },
        {
          heading: "How do you work with clippers without losing control?",
          paragraphs: [
            `Many Spanish-speaking streamers now let fans or paid clippers cut their streams. ssemble, which sells clipping tools, explains that clipping campaigns pay by views and that long VODs slow clippers down, because downloading and uploading hours of video wastes the hours right after the stream ([ssemble](${SSEMBLE_CAMPAIGNS})). Speed is the whole game, so give clippers what they need the same day.`,
            "Write the rules down before you pay anyone: which topics are off limits, no clips of guests without their permission, no fake titles, your logo and stream link on every clip, and how and when you pay. Share the VOD file and a list of the best moments with times, so clippers start from your picks instead of guessing. Check a sample of clips every week and drop clippers who break the rules.",
          ],
        },
        {
          heading: "What about music, captions and copyright on clips?",
          paragraphs: [
            `Music is the fastest way to lose a channel. LevelUp reported in 2020 that Twitch's mass copyright warnings over music in old clips threatened permanent bans ([LevelUp](${LEVELUP_DMCA})). Mute the background music in every clip before it goes out, especially reggaeton and other songs playing during the stream, and keep your voice and the game sound.`,
            `Captions need a person too. A February 2026 audit of YouTube's automatic Spanish captions found the most errors on Argentine Spanish ([arXiv](${ARXIV_SPANISH_CAPTIONS})), and slang and player names come out wrong in every accent. Esteban Moreno Media edits vertical clips from ${F.from} with bilingual subtitles for ${F.sub} a clip, for streamers who want a clip channel without managing a team. See [content creator editing](/services/content-creator-video-editing-miami) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "Do Spanish-speaking streamers watch more on Kick or Twitch?", answer: "win.gg reported in July 2025 that among Spanish-speaking viewers, Kick's share of viewership passed Twitch's over a 30-day window, and Infobae's May 2026 ranking put Kick streamers in the top three among Hispanic streamers." },
        { question: "Should my clip channel be under my name or a fan's?", answer: "Under your name. Open the clip accounts yourself so the followers they build are yours, and link every account back to your stream." },
        { question: "How do I pay clippers?", answer: "Many clipping campaigns pay by views. Whatever you choose, write the rules and the payment terms down before anyone starts, and check a sample of clips every week." },
        { question: "Can I keep the music from my stream in clips?", answer: "No. Mute the background music before posting; copyright warnings over music in clips have led to threats of permanent bans." },
      ],
    },
    es: {
      slug: "canal-de-clips-para-streamers-en-espanol",
      metadataTitle: "Canal de clips para streamers",
      title: "¿Cómo maneja un streamer en español un canal de clips o un equipo de clipeadores?",
      description:
        "Por qué los streamers en español necesitan clips ahora que Kick manda en español, cómo armar un canal de clips, cómo trabajar con clipeadores y las reglas de música y subtítulos.",
      metaDescription:
        "Por qué los streamers en español necesitan clips ahora que Kick manda en español, cómo armar un canal de clips, trabajar con clipeadores y reglas de música.",
      eyebrow: "Guía para creadores / Streamers",
      answer: `Abre tú mismo una cuenta de clips por plataforma con tu nombre, decide quién corta los clips (tú, un editor o un grupo de clipeadores) y escribe las reglas antes de empezar: nada de música con derechos, subtítulos revisados por una persona, tu logo y el enlace del stream en cada clip. Manda a los clipeadores el VOD y los minutos clave el mismo día, para que los clips salgan mientras todavía se habla del stream.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué un streamer en español necesita un canal de clips ahora?",
          paragraphs: [
            `El streaming en español se mudó a Kick. win.gg informó en julio de 2025 que entre el público hispanohablante, la parte de la audiencia de Kick había superado a la de Twitch en un periodo de 30 días ([win.gg](${WINGG_KICK_SPANISH})), y el ranking de Infobae de mayo de 2026 puso a streamers de Kick en los tres primeros lugares entre los hispanos por horas vistas ([Infobae](${INFOBAE_KICK_MAY})). Xataka Colombia dijo que la razón principal de la mudanza de los streamers latinoamericanos es que Kick les deja una parte mayor de las suscripciones ([Xataka](${XATAKA_KICK})).`,
            `Un directo solo llega a quien está mirando a esa hora. Los clips en TikTok, Shorts y Reels son como el público nuevo te encuentra al día siguiente. Aun así, cut.pro, que vende software para clipear, escribe que muchos streamers grandes de Latinoamérica en Kick no tienen canal de clips y no tienen tiempo de revisar su propio directo para cortarlo ([cut.pro](${CUTPRO_CLIPS})).`,
          ],
        },
        {
          heading: "¿Cómo armo un canal de clips con mi propio nombre?",
          paragraphs: [
            "Abre tú mismo las cuentas de clips, una por plataforma, con tu nombre y tu logo, para que los seguidores que juntan sean tuyos y no de un desconocido. Usa la misma foto de perfil y un nombre claro, como tu usuario más la palabra clips. Enlaza cada cuenta de clips a tu canal de Kick o Twitch y fija un video corto que explique quién eres para la gente que nunca te vio en directo.",
            "Después elige un ritmo que puedas sostener. Dos o tres clips después de cada stream funcionan mejor que diez en un día y nada en una semana. Ten una plantilla vertical con tu cámara arriba, el juego o la conversación abajo y los subtítulos en el medio, para que cada clip se vea tuyo sin importar quién lo cortó. La [guía para sacar clips de streams de Twitch y Kick](/es/guias/como-sacar-clips-de-streams-de-twitch-y-kick) explica el corte en sí.",
          ],
        },
        {
          heading: "¿Cómo trabajo con clipeadores sin perder el control?",
          paragraphs: [
            `Muchos streamers en español dejan que fans o clipeadores pagados corten sus directos. ssemble, que vende herramientas para clipear, explica que las campañas de clipeo pagan por vistas y que los VODs largos frenan a los clipeadores, porque descargar y subir horas de video gasta las horas justo después del stream ([ssemble](${SSEMBLE_CAMPAIGNS})). La velocidad lo es todo, así que dales a los clipeadores lo que necesitan el mismo día.`,
            "Escribe las reglas antes de pagarle a nadie: qué temas no se tocan, nada de clips de invitados sin su permiso, nada de títulos falsos, tu logo y el enlace del stream en cada clip, y cómo y cuándo pagas. Comparte el archivo del VOD y una lista de los mejores momentos con sus minutos, para que los clipeadores empiecen por lo que elegiste y no adivinen. Revisa una muestra de clips cada semana y deja de trabajar con quien rompa las reglas.",
          ],
        },
        {
          heading: "¿Qué pasa con la música, los subtítulos y los derechos en los clips?",
          paragraphs: [
            `La música es la forma más rápida de perder un canal. LevelUp contó en 2020 que las advertencias masivas de Twitch por música en clips viejos amenazaban con bloquear canales para siempre ([LevelUp](${LEVELUP_DMCA})). Silencia la música de fondo de cada clip antes de publicarlo, sobre todo el reguetón y las canciones que sonaban en el stream, y deja tu voz y el sonido del juego.`,
            `Los subtítulos también necesitan una persona. Una auditoría de febrero de 2026 sobre los subtítulos automáticos en español de YouTube encontró más errores con el español de Argentina ([arXiv](${ARXIV_SPANISH_CAPTIONS})), y la jerga y los nombres de jugadores salen mal con cualquier acento. Esteban Moreno Media edita clips verticales desde ${F.from}, con subtítulos bilingües por ${F.sub} el clip, para streamers que quieren un canal de clips sin manejar un equipo. Mira [edición para creadores de contenido](/es/edicion-de-video-para-creadores-de-contenido-miami) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿El público hispano mira más Kick o Twitch?", answer: "win.gg informó en julio de 2025 que entre el público hispanohablante la parte de la audiencia de Kick superó a la de Twitch en un periodo de 30 días, y el ranking de Infobae de mayo de 2026 puso a streamers de Kick en los tres primeros lugares entre los hispanos." },
        { question: "¿Mi canal de clips debe estar a mi nombre o al de un fan?", answer: "A tu nombre. Abre tú mismo las cuentas de clips para que los seguidores sean tuyos y enlaza cada cuenta a tu stream." },
        { question: "¿Cómo les pago a los clipeadores?", answer: "Muchas campañas de clipeo pagan por vistas. Elijas lo que elijas, escribe las reglas y las condiciones de pago antes de empezar y revisa una muestra de clips cada semana." },
        { question: "¿Puedo dejar la música del stream en los clips?", answer: "No. Silencia la música de fondo antes de publicar; las advertencias por música en clips han llevado a amenazas de bloqueo permanente." },
      ],
    },
  },
];
