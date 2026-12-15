// Pain-point guides (2026-12-15). Questions creators and small businesses type
// when a Reel looks wrong or has no music, each answered in an EN + ES pair.
//
// Demand evidence (research 2026-12-15, files in the project folder
// esteban-media/creator-pain-points/):
//   - Google autocomplete, cloud browser with no sign-in, 2026-12-15:
//       "why are my reels" -> first suggestion "blurry on instagram", also
//       "so low quality"; "por que mis reels se ven" -> "mal en instagram",
//       "borrosos", "pixelados"; "music for instagram reels business" -> all 10
//       suggestions are about business accounts ("instagram reels music not
//       available for business account"); "musica para reels" -> "sin copyright".
//   - Forum complaints read on the page: Adobe Community (Mar 2024, Feb 2026),
//     Xataka (Nov 2024), MacRumors HDR thread (Oct 2020), Spotify Community
//     (business account music). Site had no page for either question.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Platform statements name their source and were read 2026-12-15:
//       * Instagram Creators blog, "How to upload high quality videos from
//         Edits to Instagram" (export at 2K, HDR, 60 fps; Instagram prioritizes
//         playback up to those settings; playback depends on device and
//         connection).
//       * PetaPixel, 2023-09-08: Instagram's "upload at highest quality"
//         switch under data usage and media quality, off by default.
//       * Adweek, 2021-12-20: TikTok "Upload HD" switch under More options on
//         the post screen.
//       * Apple iPhone User Guide, "Change the camera's video recording
//         settings": Settings > Camera > Record Video > HDR Video.
//       * Instagram Help, "Access to the licensed music library on Instagram"
//         (rights agreements, Meta's Sound Collection).
//       * TikTok Ads Help, "About the Commercial Music Library" (last updated
//         July 2025): pre-cleared library businesses should use.
//       * YouTube Help, "Music eligibility for YouTube Shorts": Shorts longer
//         than one minute with an active copyright claim are blocked; the
//         Shorts audio library avoids claims.
//   - No view, reach or result is promised. Menu names change; the guides say so.
//
// PENDING ESTEBAN: which music library he licenses for client edits. Until he
// confirms, ESTEBAN_MUSIC_LIBRARY stays null and no page says what his edits
// include for music.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

/** Set to the library's name (e.g. "Epidemic Sound") once Esteban confirms it. */
export const ESTEBAN_MUSIC_LIBRARY: string | null = null;

/** Empty until Esteban names his library; then one clause in each language. */
function musicLine(locale: "en" | "es"): string {
  if (!ESTEBAN_MUSIC_LIBRARY) return "";
  return locale === "es"
    ? `, con música con licencia de ${ESTEBAN_MUSIC_LIBRARY}`
    : `, with music licensed from ${ESTEBAN_MUSIC_LIBRARY}`;
}

const IG_EDITS = "https://creators.instagram.com/blog/best-camera-settings-instagram-reels";
const IG_HQ_SWITCH = "https://petapixel.com/2023/09/08/this-hidden-setting-could-be-making-your-instagram-photos-look-worse";
const TT_UPLOAD_HD = "https://www.adweek.com/media/tiktok-how-to-upload-videos-in-hd/";
const APPLE_HDR = "https://support.apple.com/guide/iphone/change-video-recording-settings-iphc1827d32f/15.0/ios";
const IG_MUSIC = "https://help.instagram.com/402084904469945";
const TT_CML = "https://ads.tiktok.com/help/article?aid=10005905";
const YT_SHORTS_MUSIC = "https://support.google.com/youtube/answer/13486873";

export const GUIDE_PAIN_POINT_IDS = [
  "reels-blurry-after-upload-guide",
  "business-reels-music-guide",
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
const proofReel = {
  href: "/portfolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Approved portfolio credits include published short videos with music and captions. Linked as a public sample, not as evidence of identical deliverables in every project.",
};
const proofReelEs = {
  href: "/es/portafolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Los créditos aprobados del portafolio incluyen videos cortos publicados con música y subtítulos. Se enlaza como muestra pública, no como prueba de entregables idénticos en cada proyecto.",
};

export const guidePainPointPairs: readonly GuidePair[] = [
  // ---------------------------------------------------------------- 1
  {
    id: "reels-blurry-after-upload-guide",
    en: {
      slug: "why-are-my-reels-blurry-on-instagram",
      metadataTitle: "Why Are My Reels Blurry on Instagram?",
      title: "Why are my Reels blurry on Instagram, and how do I fix it?",
      description:
        "Reels look blurry after upload when the app recompresses a file, a quality switch is off, or iPhone HDR is converted. What to check on Instagram and TikTok.",
      eyebrow: "Creator guide / Upload quality",
      answer: `Most of the time it is one of three things: the app compressed the file again because a high-quality upload switch was off, the export did not match the vertical size the app expects, or an iPhone HDR clip was converted badly. Turn on the high-quality upload option, export a 1080 by 1920 vertical file, and check the Reel again after the app finishes processing it.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does my Reel look sharp on my phone and blurry after I post it?",
          paragraphs: [
            `Instagram and TikTok do not post your file as it is. They compress every upload again so it plays fast on phones, and Instagram says it adjusts playback to the viewer's device and connection ([Instagram Creators](${IG_EDITS})). A file that already had little detail, or a file that was squeezed before upload, loses more in that second compression than a clean one.`,
            "Creators describe the same thing in help forums: the edit looks fine on the computer and worse on the app minutes later. Before you change anything, wait until the app finishes processing, then open the Reel on another phone with a strong connection. If it looks sharp there, the cause is the viewer's connection, not your file. If it looks soft everywhere, check the upload switch and the export next.",
          ],
        },
        {
          heading: "Which settings make Instagram and TikTok upload in higher quality?",
          paragraphs: [
            `Instagram has a switch in its settings, under data usage and media quality, to always upload at the highest quality. PetaPixel reported in September 2023 that it is off by default ([PetaPixel](${IG_HQ_SWITCH})). With it off, the app can lower quality to upload faster on a weak connection.`,
            `TikTok has a similar switch called Upload HD under More options on the post screen ([Adweek](${TT_UPLOAD_HD})). Turn it on for each video before you post. Both apps rename and move menus from time to time, so if you cannot find the switch, search the app's settings for "quality". Instagram's own creator blog says that exporting from its Edits app at 2K, HDR and 60 frames per second lets it prioritize playback up to those settings ([Instagram Creators](${IG_EDITS})). That is the platform's advice, not a promise that every viewer sees that quality.`,
          ],
        },
        {
          heading: "Why does my iPhone video look washed out or too bright on Instagram?",
          paragraphs: [
            `Recent iPhones can record in HDR, which keeps more brightness than a standard video. When an app or a phone converts that clip to a standard video, it can come out washed out, grey or too bright, a complaint that fills Apple and MacRumors forum threads. Apple's guide explains how to turn HDR off before you record: go to Settings, then Camera, then Record Video, and turn off HDR Video ([Apple](${APPLE_HDR})).`,
            "If the clips are already recorded in HDR, an editor can convert them to standard video on purpose, so the colors are set by a person instead of by the app. Do this before adding text or color, and compare the result on the phone where it will be watched. Keep HDR on only if you edit and post in an app that handles it end to end.",
          ],
        },
        {
          heading: "When should you fix it yourself, and when should an editor do it?",
          paragraphs: [
            `Fix it yourself when the cause is a switch or a setting: turn on the high-quality upload option, export a vertical file of 1080 by 1920, keep the frame rate you recorded in, and do not shrink the file to make it upload faster. The [file size and upload time calculator](/video-file-size-and-upload-time-calculator) shows what a given length and quality weighs. Keep your text inside the [safe zone template](/instagram-tiktok-youtube-shorts-safe-zone-template) so the app's buttons do not cover it.`,
            `Ask an editor when the footage itself is the problem, such as dim light, a shaky camera or HDR clips that need converting, or when you post often and do not want to check every export. Esteban Moreno Media edits and exports one short video from ${F.from}, or weekly from ${F.week1}; see [small edits for creators](/services/small-edits-for-creators), the [calculator](/calculator) or [contact](/contact).`,
          ],
          fold: {
            summary: "A two-minute test to find the cause",
            paragraphs: [
              "Post the same video twice to a private or close-friends test: once with the high-quality switch on and once with it off. Compare both on the same phone after processing.",
              "If both look soft, compare your exported file with the clip you recorded. If the export is already soft, the cause is the export settings or the footage, not the app.",
            ],
          },
        },
      ],
      faqs: [
        { question: "Why are my Instagram Reels so low quality?", answer: "Usually because the app compressed the file again, a high-quality upload switch was off, or the export did not match the vertical size the app expects. Check the switch, export at 1080 by 1920 and wait for processing before judging." },
        { question: "Does Instagram lower the quality of Reels?", answer: "Instagram compresses every upload and adjusts playback to the viewer's device and connection, so the same Reel can look sharper on one phone than another." },
        { question: "What size should I export a Reel?", answer: "A vertical file of 1080 by 1920 pixels, in the frame rate you recorded in, is the common choice. Keep text inside the safe zone so buttons do not cover it." },
        { question: "Why do my iPhone videos look washed out on Instagram?", answer: "HDR clips can look washed out or too bright when an app converts them. Turn off HDR Video in the iPhone camera settings before recording, or have an editor convert the clips to standard video." },
      ],
    },
    es: {
      slug: "por-que-mis-reels-se-ven-borrosos",
      metadataTitle: "Por qué mis Reels se ven borrosos",
      title: "¿Por qué mis Reels se ven borrosos en Instagram y cómo lo arreglo?",
      description:
        "Los Reels se ven borrosos al subirlos cuando la app vuelve a comprimir el archivo, un ajuste de calidad está apagado o se convierte un video HDR del iPhone.",
      eyebrow: "Guía para creadores / Calidad de subida",
      answer: `Casi siempre es una de tres cosas: la app volvió a comprimir el archivo porque la opción de subir en alta calidad estaba apagada, la exportación no tenía el tamaño vertical que espera la app, o un clip HDR del iPhone se convirtió mal. Activa la subida en alta calidad, exporta un archivo vertical de 1080 por 1920 y revisa el Reel cuando la app termine de procesarlo.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué mi Reel se ve nítido en el teléfono y borroso después de publicarlo?",
          paragraphs: [
            `Instagram y TikTok no publican tu archivo tal cual. Vuelven a comprimir cada subida para que se reproduzca rápido en los teléfonos, e Instagram dice que ajusta la reproducción al dispositivo y la conexión de quien mira ([Instagram Creators](${IG_EDITS})). Un archivo con poco detalle, o que ya se comprimió antes de subirlo, pierde más en esa segunda compresión que uno limpio.`,
            "En los foros de ayuda los creadores cuentan lo mismo: la edición se ve bien en la computadora y peor en la app minutos después. Antes de cambiar algo, espera a que la app termine de procesar y abre el Reel en otro teléfono con buena conexión. Si ahí se ve nítido, la causa es la conexión de quien mira, no tu archivo. Si se ve suave en todos lados, revisa el ajuste de subida y la exportación.",
          ],
        },
        {
          heading: "¿Qué ajustes hacen que Instagram y TikTok suban en mejor calidad?",
          paragraphs: [
            `Instagram tiene un interruptor en su configuración, dentro de uso de datos y calidad multimedia, para subir siempre con la máxima calidad. PetaPixel informó en septiembre de 2023 que viene apagado ([PetaPixel](${IG_HQ_SWITCH})). Apagado, la app puede bajar la calidad para subir más rápido con una conexión débil.`,
            `TikTok tiene un interruptor parecido llamado Upload HD, en Más opciones de la pantalla de publicación ([Adweek](${TT_UPLOAD_HD})). Actívalo en cada video antes de publicar. Las dos apps cambian el nombre y el lugar de sus menús de vez en cuando; si no encuentras el interruptor, busca "calidad" en la configuración. El blog para creadores de Instagram dice que exportar desde su app Edits en 2K, HDR y 60 cuadros por segundo le permite priorizar la reproducción hasta esa calidad ([Instagram Creators](${IG_EDITS})). Es el consejo de la plataforma, no una promesa de que todos lo vean así.`,
          ],
        },
        {
          heading: "¿Por qué mi video del iPhone se ve lavado o muy brillante en Instagram?",
          paragraphs: [
            `Los iPhone recientes pueden grabar en HDR, que guarda más brillo que un video estándar. Cuando una app o un teléfono convierte ese clip a video estándar, puede quedar lavado, gris o demasiado brillante, una queja que llena hilos de los foros de Apple y MacRumors. La guía de Apple explica cómo apagar el HDR antes de grabar: entra a Configuración, luego Cámara, luego Grabar video, y apaga Video HDR ([Apple](${APPLE_HDR})).`,
            "Si los clips ya están grabados en HDR, un editor puede convertirlos a video estándar a propósito, para que los colores los decida una persona y no la app. Hazlo antes de agregar texto o color, y compara el resultado en el teléfono donde se va a ver. Deja el HDR encendido solo si editas y publicas en una app que lo maneja de principio a fin.",
          ],
        },
        {
          heading: "¿Cuándo lo arreglas tú y cuándo conviene un editor?",
          paragraphs: [
            `Arréglalo tú cuando la causa sea un interruptor o un ajuste: activa la subida en alta calidad, exporta un archivo vertical de 1080 por 1920, conserva la velocidad de cuadros con la que grabaste y no achiques el archivo para que suba más rápido. La [calculadora de tamaño y tiempo de subida](/es/calculadora-de-tamano-y-tiempo-de-subida-de-video) muestra cuánto pesa una duración y calidad. Deja tu texto dentro de la [plantilla de zona segura](/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts) para que los botones de la app no lo tapen.`,
            `Pide un editor cuando el problema sea el material, como poca luz, una cámara movida o clips HDR que hay que convertir, o cuando publicas seguido y no quieres revisar cada exportación. Esteban Moreno Media edita y exporta un video corto desde ${F.from}, o cada semana desde ${F.week1}; mira la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto).`,
          ],
          fold: {
            summary: "Una prueba de dos minutos para encontrar la causa",
            paragraphs: [
              "Publica el mismo video dos veces en una prueba privada o para mejores amigos: una con el ajuste de alta calidad encendido y otra apagado. Compara los dos en el mismo teléfono después del procesamiento.",
              "Si los dos se ven suaves, compara tu archivo exportado con el clip que grabaste. Si la exportación ya se ve suave, la causa son los ajustes de exportación o el material, no la app.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Por qué mis Reels de Instagram se ven de tan baja calidad?", answer: "Casi siempre porque la app volvió a comprimir el archivo, la subida en alta calidad estaba apagada o la exportación no tenía el tamaño vertical que espera la app. Revisa el ajuste, exporta en 1080 por 1920 y espera el procesamiento antes de juzgar." },
        { question: "¿Instagram baja la calidad de los Reels?", answer: "Instagram comprime cada subida y ajusta la reproducción al dispositivo y la conexión de quien mira, así que el mismo Reel puede verse más nítido en un teléfono que en otro." },
        { question: "¿De qué tamaño exporto un Reel?", answer: "Un archivo vertical de 1080 por 1920 píxeles, con la velocidad de cuadros con la que grabaste, es lo habitual. Deja el texto dentro de la zona segura para que los botones no lo tapen." },
        { question: "¿Por qué mis videos del iPhone se ven pixelados o lavados en Instagram?", answer: "Los clips HDR pueden verse lavados o muy brillantes cuando una app los convierte, y la compresión de la app suma pixelado. Apaga Video HDR en la configuración de la cámara antes de grabar, o pide a un editor que los convierta a video estándar." },
      ],
    },
  },

  // ---------------------------------------------------------------- 2
  {
    id: "business-reels-music-guide",
    en: {
      slug: "music-for-instagram-reels-business-account",
      metadataTitle: "Music for Business Account Reels",
      title: "Why can't my business account use music on Reels, and what can I use?",
      description:
        "Business accounts often see fewer songs on Instagram and TikTok. Why it happens, the libraries made for businesses, and how YouTube Shorts treats claimed music.",
      eyebrow: "Creator guide / Music",
      answer: `Because the popular songs in Instagram and TikTok are licensed for personal posts, not for brands, so business accounts often see a smaller library or none. Use the libraries the platforms offer for businesses, Meta's Sound Collection on Instagram and the Commercial Music Library on TikTok, or music you have a written license for.`,
      proof: proofReel,
      sections: [
        {
          heading: "Why does my business account have no music or fewer songs?",
          paragraphs: [
            `Music on Instagram comes from agreements with the people who own the songs, and Instagram's help page on its licensed music library explains that access depends on those agreements and points to Meta's Sound Collection ([Instagram Help](${IG_MUSIC})). In practice, many business accounts see fewer songs, or a message that a sound is not available, while the same song works on a personal account.`,
            "That is why searches such as \"instagram reels music not available for business account\" are so common, and why a business owner in a Spotify community thread wrote that the problem only happened with a business account and had lasted over a year. Switching to a personal account to get the song back is not a fix for a brand: the song is still not licensed for advertising, and the account loses business tools.",
          ],
        },
        {
          heading: "Which music libraries are made for businesses on each platform?",
          paragraphs: [
            `On Instagram and Facebook, Meta's Sound Collection holds songs and sound effects that businesses can use; Instagram's help page names it as the option for accounts without the full library ([Instagram Help](${IG_MUSIC})). On TikTok, the Commercial Music Library is a pre-cleared library, and TikTok says businesses should use it for all commercial activity ([TikTok Ads Help](${TT_CML})).`,
            `YouTube works differently. Its help page says Shorts longer than one minute that carry an active copyright claim are blocked, and that music from the Shorts audio library avoids claims ([YouTube Help](${YT_SHORTS_MUSIC})). The safe habit on every platform is the same: pick the track inside the platform's business library, or use a track whose license you can show, and keep the license with the video files.`,
          ],
        },
        {
          heading: "Can I use a trending song in a Reel for my business?",
          paragraphs: [
            "Only if the platform offers that song to your account inside the app, and even then the agreement covers posting there, not running the same video as a paid ad or reusing it on your website. A trending sound added to a personal-looking post can work; the same song in a promotion for your business is the case the licenses are written to exclude.",
            "Generic background music made with AI tools avoids some of this, but read the tool's terms for commercial use, and expect it to sound plain next to a trending sound. What the rules do not stop is the edit itself: a strong opening, clear speech and captions carry a business Reel more than the song does. When you need music under a voice, keep it well below the speech so it never covers a word; the [audio mixing guide](/guides/how-to-mix-audio-for-social-video) explains how.",
          ],
        },
        {
          heading: "What should you ask an editor about music?",
          paragraphs: [
            `Ask where the music comes from and whether its license covers your use: organic posts only, paid ads, or your website. Ask for the license or the library name in writing with the files, and ask what happens if a platform mutes or claims the video later. A good editor answers these before the edit starts, not after a post is muted.`,
            `Tell the editor which account type you post from and whether the video will run as an ad, because that decides which library fits. Esteban Moreno Media edits short videos from ${F.from} and adds bilingual subtitles for ${F.sub} per short video${musicLine("en")}; see the [calculator](/calculator) or [contact](/contact) to ask before you book.`,
          ],
        },
      ],
      faqs: [
        { question: "Why is Instagram music not available on my business account?", answer: "Instagram's licensed songs come from agreements with rights holders, and access for business accounts is limited. Meta's Sound Collection is the option for businesses." },
        { question: "What music can a business use on Instagram Reels?", answer: "Songs from Meta's Sound Collection, or music you hold a written license for that covers social posts and, if needed, paid ads." },
        { question: "What music can a business use on TikTok?", answer: "TikTok says businesses should use its Commercial Music Library, a pre-cleared library, for commercial activity." },
        { question: "Will YouTube block a Short with a copyrighted song?", answer: "YouTube's help page says Shorts longer than one minute with an active copyright claim are blocked. Music from the Shorts audio library avoids claims." },
      ],
    },
    es: {
      slug: "musica-para-reels-cuenta-de-empresa",
      metadataTitle: "Música para Reels de una empresa",
      title: "¿Por qué mi cuenta de empresa no tiene música en Reels y qué puedo usar?",
      description:
        "Las cuentas de empresa suelen ver menos canciones en Instagram y TikTok. Por qué pasa, qué bibliotecas son para negocios y cómo trata YouTube Shorts la música reclamada.",
      eyebrow: "Guía para creadores / Música",
      answer: `Porque las canciones populares de Instagram y TikTok tienen licencia para publicaciones personales, no para marcas, así que las cuentas de empresa suelen ver una biblioteca más chica o ninguna. Usa las bibliotecas que las plataformas ofrecen a los negocios, la Sound Collection de Meta en Instagram y la Commercial Music Library en TikTok, o música con una licencia escrita.`,
      proof: proofReelEs,
      sections: [
        {
          heading: "¿Por qué mi cuenta de empresa no tiene música o tiene menos canciones?",
          paragraphs: [
            `La música de Instagram sale de acuerdos con los dueños de las canciones, y la página de ayuda de Instagram sobre su biblioteca de música con licencia explica que el acceso depende de esos acuerdos y menciona la Sound Collection de Meta ([Ayuda de Instagram](${IG_MUSIC})). En la práctica, muchas cuentas de empresa ven menos canciones, o un aviso de que el audio no está disponible, mientras la misma canción funciona en una cuenta personal.`,
            "Por eso son tan comunes búsquedas como \"música para reels sin copyright\", y por eso el dueño de un negocio escribió en un foro de Spotify que el problema solo pasaba con la cuenta de empresa y llevaba más de un año. Cambiar a cuenta personal para recuperar la canción no es una solución para una marca: la canción sigue sin licencia para publicidad y la cuenta pierde sus herramientas de negocio.",
          ],
        },
        {
          heading: "¿Qué bibliotecas de música son para negocios en cada plataforma?",
          paragraphs: [
            `En Instagram y Facebook, la Sound Collection de Meta reúne canciones y efectos de sonido que los negocios pueden usar; la ayuda de Instagram la nombra como la opción para cuentas sin la biblioteca completa ([Ayuda de Instagram](${IG_MUSIC})). En TikTok, la Commercial Music Library es una biblioteca con derechos ya resueltos, y TikTok dice que los negocios deben usarla para toda actividad comercial ([Ayuda de TikTok Ads](${TT_CML})).`,
            `YouTube funciona distinto. Su página de ayuda dice que los Shorts de más de un minuto con un reclamo de derechos de autor activo se bloquean, y que la música de la biblioteca de audio de Shorts evita los reclamos ([Ayuda de YouTube](${YT_SHORTS_MUSIC})). El hábito seguro es el mismo en todas: elige la pista dentro de la biblioteca para negocios de la plataforma, o usa una pista cuya licencia puedas mostrar, y guarda la licencia junto a los archivos del video.`,
          ],
        },
        {
          heading: "¿Puedo usar una canción en tendencia en un Reel de mi negocio?",
          paragraphs: [
            "Solo si la plataforma le ofrece esa canción a tu cuenta dentro de la app, y aun así el acuerdo cubre publicarla ahí, no usar el mismo video como anuncio pagado ni subirlo a tu página web. Un audio en tendencia en una publicación de estilo personal puede funcionar; la misma canción en una promoción de tu negocio es justo el caso que las licencias excluyen.",
            "La música de fondo hecha con herramientas de IA evita parte de esto, pero lee los términos de uso comercial de la herramienta y espera que suene más simple que un audio en tendencia. Lo que las reglas no limitan es la edición: un buen inicio, una voz clara y subtítulos sostienen un Reel de negocio más que la canción. Cuando hay música bajo una voz, déjala bien por debajo para que no tape ninguna palabra; la [guía para mezclar audio](/es/guias/como-mezclar-audio-para-videos-en-redes) explica cómo.",
          ],
        },
        {
          heading: "¿Qué le preguntas a un editor sobre la música?",
          paragraphs: [
            `Pregunta de dónde sale la música y si su licencia cubre tu uso: solo publicaciones, anuncios pagados o tu página web. Pide por escrito la licencia o el nombre de la biblioteca junto con los archivos, y pregunta qué pasa si una plataforma silencia o reclama el video después. Un buen editor responde esto antes de empezar, no después de que silencian una publicación.`,
            `Dile al editor desde qué tipo de cuenta publicas y si el video va a correr como anuncio, porque eso decide qué biblioteca sirve. Esteban Moreno Media edita videos cortos desde ${F.from} y los subtítulos bilingües de un video corto cuestan ${F.sub}${musicLine("es")}; mira la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto) antes de reservar.`,
          ],
        },
      ],
      faqs: [
        { question: "¿Por qué la música de Instagram no está disponible en mi cuenta de empresa?", answer: "Las canciones con licencia de Instagram vienen de acuerdos con los dueños de los derechos, y el acceso de las cuentas de empresa es limitado. La Sound Collection de Meta es la opción para negocios." },
        { question: "¿Qué música puede usar un negocio en Reels de Instagram?", answer: "Canciones de la Sound Collection de Meta, o música con una licencia escrita que cubra publicaciones en redes y, si hace falta, anuncios pagados." },
        { question: "¿Qué música puede usar un negocio en TikTok?", answer: "TikTok dice que los negocios deben usar su Commercial Music Library, una biblioteca con derechos ya resueltos, para la actividad comercial." },
        { question: "¿Dónde consigo música para Reels sin copyright?", answer: "En las bibliotecas de cada plataforma para negocios, la Sound Collection de Meta y la Commercial Music Library de TikTok, o en un servicio de música con licencia comercial escrita." },
      ],
    },
  },
];
