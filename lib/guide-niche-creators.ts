// Niche creator guides (2026-12-15). Questions from creator types that are
// active in South Florida and had no page on the site: streamers who need
// clips from long streams (Twitch, Kick, YouTube Live) and athletes, or their
// parents, who need a recruiting highlight video. Each is an EN + ES pair.
//
// Demand evidence (research 2026-12-15, files in the project folder
// esteban-media/creator-pain-points/: raw-streamers-*, raw-deportistas-*,
// taxonomia-influencers-florida-*). Kick matters for a Spanish-first editor:
// win.gg reports that half of Kick's top 15 streamers mainly speak Spanish and
// come from Latin America. Spanish recruiting sources (El Diario NY, Primicias)
// say video is how Latin and international athletes get seen by US coaches.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Platform and coach statements name their source and were read
//     2026-12-15:
//       * Kick Help Center: clips are 10 to 180 seconds, any logged-in viewer
//         can make one; streamers download their own VODs from the Creator
//         Dashboard on the web.
//       * Twitch blog, 2024-08-28: Twitch generates a portrait version of clips.
//       * Streamlabs: Twitch keeps past broadcasts 14 days for Affiliates and
//         60 days for Partners, Turbo and Prime.
//       * GamesRadar, 2025-02-20: Twitch's 100-hour storage limit for
//         highlights and uploads.
//       * Eklipse blog, 2026-04-30: text readable at 1920x1080 becomes
//         unreadable on a phone when cropped to vertical.
//       * StreamHub: Kick must comply with the DMCA.
//       * YouTube Help: automatic captions can misrepresent speech.
//       * NCSA (updated 2026-01-21), FieldLevel (2026-06-24), IMG Academy
//         (modified 2026-10-21), NFHCA (2020-06-24): length, first seconds,
//         spot shadow, no slow motion for speed, coaches often mute audio.
//   - No view, offer, scholarship or result is promised. No percentages.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const KICK_CLIPS = "https://help.kick.com/en/articles/7120566-how-to-create-clips-on-kick";
const KICK_VOD = "https://help.kick.com/en/articles/7832538-how-to-download-your-kick-vod";
const TWITCH_PORTRAIT = "https://blog.twitch.tv/en/2024/08/28/creating-and-sharing-clips-for-mobile-just-got-easier/";
const TWITCH_VOD_DAYS = "https://streamlabs.com/content-hub/post/how-to-watch-old-twitch-streams";
const TWITCH_100H = "https://gamesradar.com/games/as-twitch-gives-streamers-2-months-to-comply-with-its-new-100-hour-storage-limit-creators-with-up-to-5-000-hours-of-content-are-already-struggling-im-so-cooked-man";
const EKLIPSE_VERTICAL = "https://blog.eklipse.gg/basic-knowledge/common-vertical-video-mistakes-streamers-fix.html";
const KICK_DMCA = "https://streamhub.world/streamer-blog/kick/1091-kick-dmca-policy-explained";
const YT_AUTO_CAPTIONS = "https://support.google.com/youtube/answer/6373554";
const NCSA = "https://www.ncsasports.org/blog/tips-creating-great-highlight-video";
const FIELDLEVEL = "https://www.fieldlevel.com/resources/blog/how-coaches-evaluate-recruiting-video/";
const IMG = "https://www.imgacademy.com/resources/articles/how-to-make-a-highlight-video";
const NFHCA = "https://nfhca.org/video-advice-from-college-coaches/";

export const GUIDE_NICHE_CREATOR_IDS = [
  "stream-clips-twitch-kick-guide",
  "recruiting-highlight-video-guide",
] as const;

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

export const guideNicheCreatorPairs: readonly GuidePair[] = [
  // ---------------------------------------------------------------- 1
  {
    id: "stream-clips-twitch-kick-guide",
    en: {
      slug: "how-to-make-clips-from-twitch-and-kick-streams",
      metadataTitle: "Clips From Twitch and Kick Streams",
      title: "How do you turn Twitch and Kick streams into Shorts and TikToks?",
      description:
        "How streamers find the best moments in hours of VOD, fit facecam and gameplay into a vertical clip, save VODs before they expire and avoid muted clips.",
      eyebrow: "Creator guide / Streamers",
      answer: `Mark the moments while you are live, download the VOD the same week, and cut each moment into a vertical clip with the facecam on top and the gameplay below, with captions large enough to read on a phone. Auto-clipping tools help you find candidates, but a person still has to pick the moment that lands and check the clip for music that can get it muted.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why is finding the best moments in a long stream so hard?",
          paragraphs: [
            `A four-hour stream can hold a handful of moments worth posting, and watching it back takes almost as long as streaming it. Auto-clipping tools promise to do the search for you, but their reviews show the limit: streamers on Trustpilot in March 2026 wrote that one such tool skipped the plays they cared about and clipped scenes where nothing happened. A tool sees noise and chat spikes; it does not know which joke or play your audience will share.`,
            `The fastest fix starts during the stream. Ask your moderators or regulars to clip the moments as they happen. On Kick, any logged-in viewer can make a clip of 10 to 180 seconds from a live stream or a VOD ([Kick Help](${KICK_CLIPS})). Write down the time of anything big in a note on your phone. Then the edit starts from a short list instead of from hours of footage.`,
          ],
        },
        {
          heading: "How do you fit facecam and gameplay into a vertical clip?",
          paragraphs: [
            `A plain center crop of a 16:9 stream cuts off the minimap, the kill feed and your camera. Eklipse, which sells clipping software, notes that text that looks fine at 1920 by 1080 becomes unreadable on a phone once it is cropped to vertical ([Eklipse](${EKLIPSE_VERTICAL})). The layout most streamers use stacks the facecam on top and the gameplay below, with the part of the screen that matters for that game moved into view.`,
            `Twitch now makes a portrait version of clips automatically ([Twitch blog](${TWITCH_PORTRAIT})), which helps for quick shares. Kick's help pages describe clips and downloads but no portrait version, so Kick clips need the vertical edit somewhere else. Build one layout per game and reuse it, keep captions in the middle of the frame, and check the [safe zone template](/instagram-tiktok-youtube-shorts-safe-zone-template) so the app's buttons do not cover them.`,
          ],
        },
        {
          heading: "Why do VODs disappear before you can clip them?",
          paragraphs: [
            `Platforms do not keep past streams forever. Streamlabs reports that Twitch keeps past broadcasts for 14 days for Affiliates and 60 days for Partners, Turbo subscribers and Prime members ([Streamlabs](${TWITCH_VOD_DAYS})), and Twitch added a 100-hour limit on stored highlights and uploads in 2025, which left some streamers with thousands of hours to sort ([GamesRadar](${TWITCH_100H})).`,
            `On Kick, you can download your own past broadcasts from the Creator Dashboard, on the web and not in the mobile app ([Kick Help](${KICK_VOD})). The habit that saves the most work is simple: download each VOD within the week, name the file with the date and the game, and keep your list of times next to it. A VOD that is gone cannot be clipped by any person or tool.`,
          ],
        },
        {
          heading: "What about music, DMCA and captions when you repost clips?",
          paragraphs: [
            `Music that played during the stream travels with the clip. Kick, like Twitch and YouTube, has to follow the DMCA ([StreamHub](${KICK_DMCA})), and TikTok, Reels and Shorts run their own checks when you repost. Mute or replace background music in the clip before posting, and keep game sound and your voice. The [business account music guide](/guides/music-for-instagram-reels-business-account) explains which libraries each app offers.`,
            `Captions are the other trap. YouTube's own help page warns that automatic captions can misrepresent what was said because of accents, slang or background noise ([YouTube Help](${YT_AUTO_CAPTIONS})), and gaming names and terms are where that happens most. Read every caption before posting, and fix player names, game titles and Spanish or Spanglish lines by hand.`,
          ],
        },
        {
          heading: "When is it worth paying an editor for stream clips?",
          paragraphs: [
            `Do it yourself when you post a few clips a week and already have a layout you like. Pay an editor when clipping eats the time you need to stream, when you want the same clip in Spanish and English, or when your clips keep getting muted or cropped wrong. Send the VOD link or file, your list of times and the layout you want, and ask for vertical exports with captions checked by a person.`,
            `Esteban Moreno Media edits short vertical videos from ${F.from}, with bilingual captions available, and works from VODs you already recorded. Read [how to pull clips from a long video](/guides/how-to-pull-clips-from-a-long-video) for the general method, then use the [calculator](/calculator) or [contact](/contact) to ask about a weekly batch.`,
          ],
        },
      ],
      faqs: [
        { question: "How do I make TikToks from my Twitch streams?", answer: "Mark moments while live, download the VOD, cut each moment to a vertical clip with facecam on top and gameplay below, add captions you have checked, and remove background music before posting." },
        { question: "How long are Kick clips?", answer: "Kick's help center says clips run from 10 to 180 seconds and can be made from a live stream or a VOD by any logged-in viewer." },
        { question: "How long does Twitch keep VODs?", answer: "Streamlabs reports 14 days for Affiliates and 60 days for Partners, Turbo subscribers and Prime members. Download VODs within the week to be safe." },
        { question: "Are auto-clipping tools enough?", answer: "They help find candidates, but reviews show they miss key moments and clip dead scenes. A person still has to choose the moment, fix the layout and check captions and music." },
      ],
    },
    es: {
      slug: "como-sacar-clips-de-streams-de-twitch-y-kick",
      metadataTitle: "Clips de streams de Twitch y Kick",
      title: "¿Cómo convierto mis streams de Twitch y Kick en Shorts y TikToks?",
      description:
        "Cómo encontrar los mejores momentos en horas de VOD, poner cámara y juego en un clip vertical, guardar los VODs antes de que se borren y evitar clips silenciados.",
      eyebrow: "Guía para creadores / Streamers",
      answer: `Marca los momentos mientras estás en vivo, descarga el VOD esa misma semana y corta cada momento en un clip vertical con la cámara arriba y el juego abajo, con subtítulos grandes que se lean en el teléfono. Las herramientas de clips automáticos ayudan a encontrar candidatos, pero una persona tiene que elegir el momento que funciona y revisar que el clip no lleve música que lo haga silenciar.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué cuesta tanto encontrar los mejores momentos de un stream largo?",
          paragraphs: [
            `Un stream de cuatro horas puede tener pocos momentos que valga la pena publicar, y volver a verlo toma casi lo mismo que transmitirlo. Las herramientas de clips automáticos prometen buscar por ti, pero sus reseñas muestran el límite: en marzo de 2026, streamers escribieron en Trustpilot que una de esas herramientas se saltó las jugadas que les importaban y cortó escenas donde no pasaba nada. Una herramienta ve ruido y picos en el chat; no sabe qué chiste o jugada va a compartir tu comunidad.`,
            `La solución más rápida empieza durante el stream. Pide a tus moderadores o a tu comunidad que hagan clips en el momento. En Kick, cualquier espectador con sesión iniciada puede hacer un clip de 10 a 180 segundos de un directo o de un VOD ([Ayuda de Kick](${KICK_CLIPS})). Anota en el teléfono la hora de cada momento fuerte. Así la edición empieza con una lista corta y no con horas de video.`,
          ],
        },
        {
          heading: "¿Cómo pongo la cámara y el juego en un clip vertical?",
          paragraphs: [
            `Si recortas el centro de un stream en 16:9, pierdes el minimapa, el registro de bajas y tu cámara. Eklipse, que vende software de clips, explica que un texto que se lee bien en 1920 por 1080 se vuelve ilegible en el teléfono al recortarlo a vertical ([Eklipse](${EKLIPSE_VERTICAL})). El formato que más usan los streamers pone la cámara arriba y el juego abajo, moviendo a la vista la parte de la pantalla que importa en ese juego.`,
            `Twitch ya genera una versión vertical de los clips de forma automática ([blog de Twitch](${TWITCH_PORTRAIT})), útil para compartir rápido. Las páginas de ayuda de Kick hablan de clips y descargas pero no de una versión vertical, así que los clips de Kick necesitan la edición vertical en otro lado. Arma un formato por juego y reúsalo, deja los subtítulos en el centro del cuadro y revisa la [plantilla de zona segura](/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts) para que los botones de la app no los tapen.`,
          ],
        },
        {
          heading: "¿Por qué se borran los VODs antes de que pueda sacar clips?",
          paragraphs: [
            `Las plataformas no guardan los streams para siempre. Streamlabs informa que Twitch guarda las transmisiones pasadas 14 días para Afiliados y 60 días para Partners, suscriptores Turbo y miembros Prime ([Streamlabs](${TWITCH_VOD_DAYS})), y en 2025 Twitch puso un límite de 100 horas para destacados y videos subidos, que dejó a algunos streamers con miles de horas por ordenar ([GamesRadar](${TWITCH_100H})).`,
            `En Kick puedes descargar tus transmisiones pasadas desde el Creator Dashboard, en la web y no en la app del teléfono ([Ayuda de Kick](${KICK_VOD})). El hábito que más trabajo ahorra es sencillo: descarga cada VOD dentro de la semana, ponle al archivo la fecha y el juego, y guarda tu lista de horas junto a él. Un VOD que ya no existe no lo puede recortar ninguna persona ni herramienta.`,
          ],
        },
        {
          heading: "¿Qué pasa con la música, el DMCA y los subtítulos al republicar clips?",
          paragraphs: [
            `La música que sonó en el stream viaja con el clip. Kick, igual que Twitch y YouTube, tiene que cumplir el DMCA ([StreamHub](${KICK_DMCA})), y TikTok, Reels y Shorts hacen sus propias revisiones cuando republicas. Silencia o cambia la música de fondo del clip antes de publicar y conserva el sonido del juego y tu voz. La [guía de música para cuentas de empresa](/es/guias/musica-para-reels-cuenta-de-empresa) explica qué bibliotecas ofrece cada app.`,
            `Los subtítulos son la otra trampa. La propia ayuda de YouTube advierte que los subtítulos automáticos pueden cambiar lo que se dijo por acentos, jerga o ruido de fondo ([Ayuda de YouTube](${YT_AUTO_CAPTIONS})), y los nombres y términos de juegos son donde más pasa. Lee cada subtítulo antes de publicar y corrige a mano nombres de jugadores, títulos de juegos y frases en español o spanglish.`,
          ],
        },
        {
          heading: "¿Cuándo vale la pena pagarle a un editor por los clips?",
          paragraphs: [
            `Hazlo tú si publicas pocos clips por semana y ya tienes un formato que te gusta. Paga a un editor cuando sacar clips te quita el tiempo de transmitir, cuando quieres el mismo clip en español y en inglés, o cuando tus clips siguen saliendo silenciados o mal recortados. Envía el enlace o archivo del VOD, tu lista de horas y el formato que quieres, y pide exportaciones verticales con subtítulos revisados por una persona.`,
            `Esteban Moreno Media edita videos verticales cortos desde ${F.from}, con subtítulos bilingües disponibles, y trabaja con VODs que ya grabaste. Lee [cómo sacar clips de un video largo](/es/guias/como-sacar-clips-de-un-video-largo) para el método general y usa la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto) para preguntar por un lote semanal.`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo hago TikToks con mis streams de Twitch?", answer: "Marca los momentos en vivo, descarga el VOD, corta cada momento en un clip vertical con la cámara arriba y el juego abajo, agrega subtítulos revisados y quita la música de fondo antes de publicar." },
        { question: "¿Cuánto duran los clips de Kick?", answer: "La ayuda de Kick dice que los clips duran de 10 a 180 segundos y que cualquier espectador con sesión iniciada puede hacerlos de un directo o de un VOD." },
        { question: "¿Cuánto tiempo guarda Twitch los VODs?", answer: "Streamlabs informa 14 días para Afiliados y 60 días para Partners, suscriptores Turbo y miembros Prime. Descarga los VODs dentro de la semana para no perderlos." },
        { question: "¿Alcanzan las herramientas de clips automáticos?", answer: "Ayudan a encontrar candidatos, pero las reseñas muestran que se saltan momentos clave y cortan escenas sin acción. Una persona tiene que elegir el momento, arreglar el formato y revisar subtítulos y música." },
      ],
    },
  },

  // ---------------------------------------------------------------- 2
  {
    id: "recruiting-highlight-video-guide",
    en: {
      slug: "how-to-make-a-recruiting-highlight-video",
      metadataTitle: "How to Make a Recruiting Highlight Video",
      title: "How do you make a recruiting highlight video college coaches will watch?",
      description:
        "What coaches look for in a recruiting highlight video: length, the first seconds, a spot shadow on the player, real-speed plays, and a separate cut for social.",
      eyebrow: "Athlete guide / Recruiting video",
      answer: `Keep it short, put the best plays first, mark the athlete before every play, and show the plays at real speed with no hype effects. Recruiting sources such as NCSA and FieldLevel say coaches decide in the first seconds whether to keep watching, so the opening matters more than the music. Make a separate, flashier cut for social media.`,
      proof: proofShorts,
      sections: [
        {
          heading: "How long should a recruiting highlight video be, and what goes first?",
          paragraphs: [
            `Short, with the best plays at the start. NCSA writes that coaches often decide within the first 30 to 60 seconds whether to keep watching ([NCSA](${NCSA})), and FieldLevel puts it as "the first thirty seconds decide whether there is a second thirty seconds" ([FieldLevel](${FIELDLEVEL})). IMG Academy suggests a video under five minutes with 15 to 30 of the athlete's top plays ([IMG Academy](${IMG})).`,
            `The common mistake is saving the best play for the end, or opening with a long title card, a slideshow of photos or a song intro. Start with the strongest four or five plays, then show range: offense and defense, or the skills that matter for the position. Put the athlete's name, position, graduation year and contact on one short card at the start and again at the end.`,
          ],
        },
        {
          heading: "How do coaches know which player is you?",
          paragraphs: [
            `They should never have to guess. FieldLevel says a coach should never have to rewind to figure out which athlete you are, and NCSA recommends arrows, circles or spot shadows to show where the athlete is before each play starts ([NCSA](${NCSA})). The National Field Hockey Coaches Association adds that a jersey number alone is not enough ([NFHCA](${NFHCA})).`,
            `In the edit, that means a brief freeze or a marker on the athlete for a second before each clip, the same style every time, and a note if the jersey number changed between games. Auto-tracking tools can place the marker for you, but they lose the player in crowds, far-away shots and team huddles, so check every clip by eye before sending.`,
          ],
        },
        {
          heading: "Should a recruiting video have music, slow motion or effects?",
          paragraphs: [
            `For the version coaches see, keep it clean. IMG Academy says there is no need for special effects or music ([IMG Academy](${IMG})), and the NFHCA notes that many coaches watch on mute and that slow motion distorts how fast the athlete really is ([NFHCA](${NFHCA})). Real speed lets a coach judge speed, timing and decisions.`,
            `Social media asks for the opposite: music, slow motion on a key moment, and fast cuts. The answer is two versions from the same footage, a clean recruiting cut to send to coaches and a short social cut for Instagram or TikTok. Music on the social version should come from the app's own library, because a song added in an editing app can get the post muted.`,
          ],
        },
        {
          heading: "What if the game footage is far away, shaky or hard to get?",
          paragraphs: [
            `Most youth and high school footage is filmed by a parent from the stands with a phone, which zooms in too far, shakes and misses plays while the parent watches the game. A tripod at the highest seat you can reach, recording wide instead of zoomed, gives an editor more to work with than a close, shaky shot. Ask the team or league whether full-game film exists, and who is allowed to share it.`,
            `An editor can stabilize, crop and brighten clips, but cannot invent a play that was not recorded. For Spanish-speaking families, a bilingual editor can also write the name card and contact details in English for US coaches while talking through the choices in Spanish. Read [what to send before asking for a quote](/guides/what-to-send-a-videographer-before-asking-for-a-quote) first.`,
          ],
        },
        {
          heading: "When should you hire an editor for a highlight video?",
          paragraphs: [
            `Make it yourself if you have a few clear games filmed and time to cut them. Hire an editor when you have many games of raw footage, when you need the clean recruiting cut and the social cut, or when the season is ending and coaches are already asking for film. Send the full games, the times of the best plays if you have them, and the athlete's position and details.`,
            `Esteban Moreno Media edits short videos from ${F.from} and works in English and Spanish, which helps families who want to talk the process through in Spanish. Use the [calculator](/calculator) for a starting point or [contact](/contact) with the number of games and the deadline.`,
          ],
        },
      ],
      faqs: [
        { question: "How long should a recruiting highlight video be?", answer: "Short. IMG Academy suggests under five minutes with 15 to 30 top plays, and NCSA says coaches often decide in the first 30 to 60 seconds, so the best plays go first." },
        { question: "Should I put music on my highlight video?", answer: "Not on the version for coaches. Many coaches watch on mute and prefer clean, real-speed plays. Use music on a separate cut for social media." },
        { question: "How do I show which player I am?", answer: "Put an arrow, circle or spot shadow on the athlete for a moment before each play, in the same style every time. A jersey number alone is not enough." },
        { question: "Is slow motion good in a recruiting video?", answer: "Avoid it in the coach version, because it hides real speed. Keep slow motion for the social media cut." },
      ],
    },
    es: {
      slug: "como-hacer-un-video-de-highlights-para-becas-deportivas",
      metadataTitle: "Video de highlights para becas deportivas",
      title: "¿Cómo hago un video de highlights para becas que los entrenadores sí vean?",
      description:
        "Qué buscan los entrenadores universitarios en un video de highlights: duración, los primeros segundos, marcar al jugador, jugadas a velocidad real y otra versión para redes.",
      eyebrow: "Guía para deportistas / Video para becas",
      answer: `Hazlo corto, pon las mejores jugadas primero, marca al deportista antes de cada jugada y muestra todo a velocidad real, sin efectos. Fuentes de reclutamiento como NCSA y FieldLevel dicen que los entrenadores deciden en los primeros segundos si siguen mirando, así que el inicio importa más que la música. Haz otra versión más llamativa para redes sociales.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Cuánto debe durar un video de highlights para becas y qué va primero?",
          paragraphs: [
            `Corto y con lo mejor al principio. NCSA escribe que los entrenadores muchas veces deciden en los primeros 30 a 60 segundos si siguen mirando ([NCSA](${NCSA})), y FieldLevel lo resume así: los primeros treinta segundos deciden si hay unos segundos treinta ([FieldLevel](${FIELDLEVEL})). IMG Academy sugiere un video de menos de cinco minutos con 15 a 30 de las mejores jugadas del deportista ([IMG Academy](${IMG})).`,
            `El error común es guardar la mejor jugada para el final o abrir con un título largo, fotos o una intro con canción. Empieza con las cuatro o cinco jugadas más fuertes y luego muestra variedad: ataque y defensa, o las habilidades que importan para la posición. Pon el nombre del deportista, su posición, año de graduación y contacto en una tarjeta corta al inicio y otra vez al final, en inglés para los entrenadores de Estados Unidos.`,
          ],
        },
        {
          heading: "¿Cómo sabe el entrenador cuál jugador eres?",
          paragraphs: [
            `Nunca debería tener que adivinarlo. FieldLevel dice que un entrenador nunca debería tener que retroceder el video para saber cuál eres, y NCSA recomienda flechas, círculos o un foco sobre el deportista antes de que empiece cada jugada ([NCSA](${NCSA})). La asociación de entrenadores de hockey sobre césped de EE. UU. agrega que el número de camiseta no basta ([NFHCA](${NFHCA})).`,
            `En la edición eso significa congelar un instante o marcar al deportista un segundo antes de cada clip, siempre con el mismo estilo, y avisar si cambió el número de camiseta entre partidos. Las herramientas de seguimiento automático pueden poner la marca, pero pierden al jugador entre mucha gente, en tomas lejanas y en las reuniones del equipo, así que revisa cada clip con tus ojos antes de enviarlo.`,
          ],
        },
        {
          heading: "¿Un video para becas debe llevar música, cámara lenta o efectos?",
          paragraphs: [
            `La versión para entrenadores debe ser limpia. IMG Academy dice que no hacen falta efectos especiales ni música ([IMG Academy](${IMG})), y la NFHCA cuenta que muchos entrenadores lo ven sin sonido y que la cámara lenta distorsiona la velocidad real del deportista ([NFHCA](${NFHCA})). A velocidad real, un entrenador puede juzgar rapidez, tiempos y decisiones.`,
            `Las redes sociales piden lo contrario: música, cámara lenta en un momento clave y cortes rápidos. La respuesta son dos versiones del mismo material: una limpia para enviar a los entrenadores y otra corta para Instagram o TikTok. La música de la versión para redes conviene elegirla dentro de la biblioteca de la app, porque una canción agregada en una app de edición puede hacer que silencien la publicación.`,
          ],
        },
        {
          heading: "¿Y si los videos del partido están lejos, movidos o no los consigo?",
          paragraphs: [
            `La mayoría de los videos juveniles y de secundaria los graba un papá o una mamá desde las gradas con el teléfono, con demasiado zoom, movido y perdiendo jugadas mientras mira el partido. Un trípode en el asiento más alto posible, grabando abierto en vez de con zoom, le da al editor más material que una toma cerrada y movida. Pregunta al equipo o a la liga si existe el video del partido completo y quién lo puede compartir.`,
            `Un editor puede estabilizar, recortar y dar más luz a los clips, pero no puede inventar una jugada que no se grabó. Para familias hispanas, un editor bilingüe puede escribir la tarjeta y los datos de contacto en inglés para los entrenadores y explicar las decisiones en español. Lee primero [qué enviar antes de pedir una cotización](/es/guias/que-enviar-a-un-videografo-antes-de-pedir-cotizacion).`,
          ],
        },
        {
          heading: "¿Cuándo conviene contratar a un editor para el video de highlights?",
          paragraphs: [
            `Hazlo tú si tienes pocos partidos bien grabados y tiempo para cortarlos. Contrata a un editor cuando tienes muchos partidos completos sin editar, cuando necesitas la versión limpia y la versión para redes, o cuando la temporada termina y los entrenadores ya están pidiendo videos. Envía los partidos completos, la hora de las mejores jugadas si la tienes, y la posición y los datos del deportista.`,
            `Esteban Moreno Media edita videos cortos desde ${F.from} y trabaja en español y en inglés, lo que ayuda a las familias que prefieren hablar el proceso en español. Usa la [calculadora](/es/calculadora) para un punto de partida o escribe a [contacto](/es/contacto) con el número de partidos y la fecha límite.`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cuánto debe durar un video de highlights para becas?", answer: "Corto. IMG Academy sugiere menos de cinco minutos con 15 a 30 de las mejores jugadas, y NCSA dice que los entrenadores muchas veces deciden en los primeros 30 a 60 segundos, así que lo mejor va primero." },
        { question: "¿Le pongo música a mi video de highlights?", answer: "No a la versión para entrenadores. Muchos lo ven sin sonido y prefieren jugadas limpias a velocidad real. Usa música en otra versión para redes sociales." },
        { question: "¿Cómo muestro cuál jugador soy?", answer: "Pon una flecha, un círculo o un foco sobre el deportista un momento antes de cada jugada, siempre con el mismo estilo. El número de camiseta solo no alcanza." },
        { question: "¿Sirve la cámara lenta en un video para becas?", answer: "Evítala en la versión para entrenadores porque oculta la velocidad real. Déjala para la versión de redes sociales." },
      ],
    },
  },
];
