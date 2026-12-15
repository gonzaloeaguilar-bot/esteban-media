// Niche creator guides, third batch (2026-12-15). Tattoo artists (mostly
// English, Broward) and travel creators (mixed, Paola Ortiz in Spanish in the
// Miami top 20) had no page on the site. Ranked after comedy and family in the
// Florida taxonomy (esteban-media/creator-pain-points/taxonomia-influencers-
// florida-2026-12-15.md). Each is an EN + ES pair.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Every outside statement names its source; pages read 2026-12-15:
//       * Lume Cube blog, 2024-10-09: ointment makes skin reflect light; soft,
//         diffused light reduces glare.
//       * OSAC 2023-S-0006 (forensic standard hosted by NIST, 2023): use a
//         circular polarizing filter on the lens for scars, marks and tattoos.
//       * Kingpin Tattoo Supply, 2018-07-22: reduce redness and glare before
//         the photo; phone filters throw colors off.
//       * Inked, 2015-03-03: a time-lapse that speeds up three hours of
//         tattooing.
//       * Florida Statutes section 540.08 (2025): consent is required to use a
//         person's photograph or likeness for advertising or commercial
//         purposes.
//       * Meta Community Standards, adult nudity: close-ups of buttocks and
//         uncovered female nipples are not allowed; post-mastectomy content
//         is an exception.
//       * David's Been Here, 2026-03-18: hours of footage at the end of each
//         travel day; much of it did not matter.
//       * Verizon, 2026-04-06: trips can generate gigabytes of photos and
//         video in a few days.
//       * Tubefilter, 2019-06-10: Emma Chamberlain spent up to 30 hours
//         editing a weekly vlog.
//       * BuzzFeed, 2017-07-03: a first-time vlogger noticed people looking.
//   - No view, booking or result is promised. No percentages and no dollar
//     figures beyond F. Legal points say to check with a lawyer.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const LUMECUBE_TATTOO = "https://lumecube.com/blogs/news/how-to-photograph-tattoos-without-glare";
const OSAC_TATTOO = "https://nist.gov/document/osac-2023-s-0006-standard-guide-photographing-scars-marks-and-tattoos";
const KINGPIN_TATTOO = "https://kingpintattoosupply.com/blogs/news/what-and-what-not-to-do-when-photographing-a-finished-tattoo";
const INKED_TIMELAPSE = "https://inkedmag.com/art/tattoo-timelapse-christian-marek";
const FL_LIKENESS = "https://www.flsenate.gov/Laws/statutes/2025/540.08";
const META_NUDITY = "https://transparency.meta.com/policies/community-standards/adult-nudity-sexual-activity";
const DAVIDS_BEEN_HERE = "https://davidsbeenhere.com/2026/03/18/i-filmed-everything-while-traveling-but-these-are-the-only-moments-that-actually-mattered/";
const VERIZON_STORAGE = "https://www.verizon.com/about/news/smartphone-cameras-getting-better-storage-always-full";
const TUBEFILTER_CHAMBERLAIN = "https://www.tubefilter.com/2019/06/10/emma-chamberlain-30-hours-editing-each-vlog/amp/";
const BUZZFEED_VLOG = "https://www.buzzfeed.com/cassiesmyth/i-tried-vlogging-and-have-a-new-respect-for-youtubers";

export const GUIDE_NICHE_CREATOR_3_IDS = ["tattoo-artist-video-guide", "travel-footage-editing-guide"] as const;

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

export const guideNicheCreator3Pairs: readonly GuidePair[] = [
  {
    id: "tattoo-artist-video-guide",
    en: {
      slug: "how-to-film-tattoos-without-glare",
      metadataTitle: "How to Film Tattoos Without Glare",
      title: "How do tattoo artists film fresh work without glare and turn a long session into a short video?",
      description:
        "Why fresh tattoos shine on camera, how to light and film them, turning a session of hours into a short process video, client consent and platform nudity rules.",
      metaDescription:
        "Why fresh tattoos shine on camera, how to light and film them, turning a long session into a short video, client consent and platform rules.",
      eyebrow: "Creator guide / Tattoo",
      answer: `Ointment and wrap turn fresh skin into a mirror, so wipe the piece, film before the wrap goes on, and use soft side light instead of a ring light or the overhead lamp. A polarizing filter cuts what glare is left. Film the session from one locked angle for a time-lapse, get the client's consent in writing before you post, and keep the framing inside the platform's nudity rules.`,
      proof: proofReel,
      sections: [
        {
          heading: "Why do fresh tattoos shine and look red on camera?",
          paragraphs: [
            `A healing tattoo is wet, swollen and often covered in ointment and plastic wrap, and all of that reflects light. Lume Cube, which sells lights for creators, notes that ointments or oils on the skin make it even more likely to reflect light, and that the key to reducing glare is soft, diffused light ([Lume Cube](${LUMECUBE_TATTOO})). A ring light pointed straight at the arm puts a bright circle right in the middle of the linework.`,
            `Kingpin Tattoo Supply advises artists to reduce redness and glare before the photo, and warns that phone filters only throw the colors off ([Kingpin](${KINGPIN_TATTOO})). That matters because the client and the next client judge your color and your lines from that video. A filter that warms the skin also changes the ink.`,
          ],
        },
        {
          heading: "How do you light and film a tattoo so the lines read?",
          paragraphs: [
            `Wipe the piece clean, let the redness settle for a minute, and film before the wrap goes on. Use one soft light from the side, such as a window or a panel bounced off a white wall, and turn off the overhead lamp. A forensic standard for photographing tattoos, published through NIST, recommends a circular polarizing filter on the lens ([OSAC](${OSAC_TATTOO})); small clip-on polarizers exist for phones.`,
            "Film the finished piece three ways: a slow move along the whole tattoo, a close-up of the best detail, and the client's reaction. Keep the phone level with the skin, not angled from above, so the lines are not distorted. Lock exposure on the skin, because bright walls behind the arm make the camera darken the ink.",
          ],
        },
        {
          heading: "How do you turn a session of several hours into a short video?",
          paragraphs: [
            `Most tattoo videos are a long session made short. Inked featured an artist's time-lapse that takes three hours of tattooing and speeds it up ([Inked](${INKED_TIMELAPSE})). To make that work, put a phone on a stand from one angle that does not block your hands, plug it in, and start recording before the stencil goes on, so you have the whole story from blank skin to the final wipe.`,
            "In the edit, speed up the long middle, slow down for the stencil, the first line and the reveal, and end on the healed photo if the client sends one later. A Reel of about half a minute with the time-lapse, two real-speed moments and the reveal usually says more than the full session. Add your shop name and booking link at the end, not over the work.",
          ],
        },
        {
          heading: "What about client consent and nudity rules?",
          paragraphs: [
            `Ask before you post. Florida's statute on the unauthorized publication of a name or likeness requires consent before a person's photograph or likeness is used for advertising or commercial purposes ([Florida Statutes 540.08](${FL_LIKENESS})), and a tattoo video promoting your shop is advertising. A short written yes in your booking form, saying where you will post, protects both of you; ask a lawyer how to word it.`,
            `Placement can also get a video removed. Meta's nudity rules do not allow close-ups of buttocks or uncovered female nipples, with exceptions such as post-mastectomy content ([Meta](${META_NUDITY})). Frame tight on the piece, cover what the rules cover, and an editor can crop or blur before posting. Esteban Moreno Media edits short videos from ${F.from}; see [short-form editing](/services/short-form-video-editor-miami) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "How do you film a tattoo without glare?", answer: "Wipe off the ointment, film before the wrap goes on, use one soft light from the side, and add a polarizing filter if glare remains." },
        { question: "Should I use a filter on tattoo videos?", answer: "No. Filters change the color of the ink and the skin, and clients judge your color work from the video." },
        { question: "How do tattoo artists make time-lapse videos?", answer: "Lock a plugged-in phone on a stand from one angle before the stencil goes on, then speed up the long middle and keep the stencil, first line and reveal at real speed." },
        { question: "Do I need client permission to post a tattoo video?", answer: "Yes. Florida requires consent before using a person's likeness for advertising, so get a written yes that says where you will post, and ask a lawyer how to word it." },
      ],
    },
    es: {
      slug: "como-grabar-tatuajes-sin-brillo",
      metadataTitle: "Cómo grabar tatuajes sin brillo",
      title: "¿Cómo graba un tatuador su trabajo sin brillo y convierte una sesión larga en un video corto?",
      description:
        "Por qué los tatuajes recién hechos brillan en cámara, cómo iluminarlos y grabarlos, cómo convertir una sesión de horas en un video corto, el permiso del cliente y las reglas de desnudez.",
      metaDescription:
        "Por qué los tatuajes recién hechos brillan en cámara, cómo iluminarlos, cómo convertir una sesión larga en un video corto y el permiso del cliente.",
      eyebrow: "Guía para creadores / Tatuajes",
      answer: `La pomada y el plástico convierten la piel recién tatuada en un espejo, así que limpia la pieza, graba antes de envolverla y usa una luz suave de lado en vez de un aro de luz o la lámpara de arriba. Un filtro polarizador quita el brillo que quede. Graba la sesión desde un ángulo fijo para el time-lapse, pide el permiso del cliente por escrito antes de publicar y encuadra dentro de las reglas de desnudez de cada red.`,
      proof: proofReelEs,
      sections: [
        {
          heading: "¿Por qué los tatuajes recién hechos brillan y se ven rojos en cámara?",
          paragraphs: [
            `Un tatuaje recién hecho está húmedo, inflamado y muchas veces cubierto de pomada y plástico, y todo eso refleja la luz. Lume Cube, que vende luces para creadores, explica que las pomadas o aceites en la piel hacen que refleje todavía más la luz, y que la clave para quitar el brillo es una luz suave y difusa ([Lume Cube](${LUMECUBE_TATTOO})). Un aro de luz apuntado de frente al brazo deja un círculo blanco justo en medio de las líneas.`,
            `Kingpin Tattoo Supply recomienda a los tatuadores bajar el enrojecimiento y el brillo antes de la foto, y advierte que los filtros del teléfono solo cambian los colores ([Kingpin](${KINGPIN_TATTOO})). Eso importa porque el cliente, y el próximo cliente, juzgan tu color y tus líneas por ese video. Un filtro que calienta la piel también cambia la tinta.`,
          ],
        },
        {
          heading: "¿Cómo ilumino y grabo un tatuaje para que se vean las líneas?",
          paragraphs: [
            `Limpia la pieza, deja que baje el enrojecimiento un minuto y graba antes de envolverla. Usa una sola luz suave de lado, como una ventana o un panel rebotado en una pared blanca, y apaga la lámpara de arriba. Una norma forense para fotografiar tatuajes, publicada a través del NIST de Estados Unidos, recomienda un filtro polarizador circular en el lente ([OSAC](${OSAC_TATTOO})); existen polarizadores pequeños de clip para teléfonos.`,
            "Graba la pieza terminada de tres formas: un recorrido lento por todo el tatuaje, un primer plano del mejor detalle y la reacción del cliente. Mantén el teléfono paralelo a la piel, no inclinado desde arriba, para que las líneas no se deformen. Bloquea la exposición sobre la piel, porque una pared clara detrás del brazo hace que la cámara oscurezca la tinta.",
          ],
        },
        {
          heading: "¿Cómo convierto una sesión de varias horas en un video corto?",
          paragraphs: [
            `Casi todos los videos de tatuajes son una sesión larga hecha corta. Inked publicó el time-lapse de un artista que toma tres horas de tatuaje y las acelera ([Inked](${INKED_TIMELAPSE})). Para lograrlo, pon un teléfono en un soporte desde un ángulo que no tape tus manos, conéctalo al cargador y empieza a grabar antes del stencil, así tienes toda la historia desde la piel limpia hasta la última pasada.`,
            "En la edición, acelera la parte larga del medio, baja la velocidad en el stencil, la primera línea y la revelación, y cierra con la foto ya sanada si el cliente te la manda después. Un Reel de alrededor de medio minuto con el time-lapse, dos momentos a velocidad real y la revelación suele decir más que la sesión completa. Pon el nombre del estudio y cómo reservar al final, no encima del trabajo.",
          ],
        },
        {
          heading: "¿Qué pasa con el permiso del cliente y las reglas de desnudez?",
          paragraphs: [
            `Pregunta antes de publicar. La ley de Florida sobre publicación no autorizada de nombre o imagen exige consentimiento antes de usar la foto o la imagen de una persona con fines publicitarios o comerciales ([Estatutos de Florida 540.08](${FL_LIKENESS})), y un video que promociona tu estudio es publicidad. Un sí corto por escrito en tu formulario de cita, que diga dónde vas a publicar, los protege a los dos; pregunta a un abogado cómo redactarlo.`,
            `La zona del cuerpo también puede hacer que borren un video. Las reglas de desnudez de Meta no permiten primeros planos de glúteos ni pezones femeninos descubiertos, con excepciones como el contenido posterior a una mastectomía ([Meta](${META_NUDITY})). Encuadra cerrado sobre la pieza, cubre lo que piden las reglas, y un editor puede recortar o difuminar antes de publicar. Esteban Moreno Media edita videos cortos desde ${F.from}; mira [edición de video corto](/es/editor-de-video-corto-para-redes-miami) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo se graba un tatuaje sin brillo?", answer: "Quita la pomada, graba antes de envolverlo, usa una sola luz suave de lado y agrega un filtro polarizador si queda brillo." },
        { question: "¿Debo usar filtro en los videos de tatuajes?", answer: "No. Los filtros cambian el color de la tinta y de la piel, y los clientes juzgan tu trabajo de color por el video." },
        { question: "¿Cómo hacen los tatuadores los videos en time-lapse?", answer: "Fija un teléfono conectado al cargador en un soporte desde un ángulo antes del stencil, acelera la parte larga del medio y deja a velocidad real el stencil, la primera línea y la revelación." },
        { question: "¿Necesito permiso del cliente para publicar el video de su tatuaje?", answer: "Sí. Florida exige consentimiento para usar la imagen de una persona en publicidad, así que pide un sí por escrito que diga dónde vas a publicar y pregunta a un abogado cómo redactarlo." },
      ],
    },
  },
  {
    id: "travel-footage-editing-guide",
    en: {
      slug: "how-to-edit-travel-footage-into-videos",
      metadataTitle: "How to Edit Travel Footage",
      title: "How do you turn hours of travel footage into videos people watch, without editing for weeks?",
      description:
        "Why travel footage piles up, how to film less and better on the trip, filming yourself in public, and when to hand the edit to someone else.",
      metaDescription:
        "Why travel footage piles up, how to film less and better on the trip, filming yourself in public, and when to hand the edit to someone else.",
      eyebrow: "Creator guide / Travel",
      answer: `Decide the story before the trip, film a few planned shots at each stop instead of everything, and mark the good moments the same day. Back up and sort clips each night so the phone never fills up. Record voiceover at the hotel instead of talking to the camera on a busy street, and post short clips during the trip while the long video is edited.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does travel footage pile up and never get edited?",
          paragraphs: [
            `Everything looks worth filming on a trip, so the camera never stops. Travel blogger David's Been Here wrote in 2026 that by the end of most days he had hours of footage, and that the problem was capturing too much of what did not matter ([David's Been Here](${DAVIDS_BEEN_HERE})). Verizon notes that trips can generate gigabytes of photos and video in just a few days ([Verizon](${VERIZON_STORAGE})), so the phone fills up halfway through.`,
            "Then the trip ends, real life starts again, and the folder sits there. Choosing which clips to use takes longer than cutting them, and by the time a video is ready the trip feels old. The fix is not a faster app; it is deciding before you leave what the videos are about, so most of the sorting happens while you film.",
          ],
        },
        {
          heading: "How do you film less and better while traveling?",
          paragraphs: [
            "Before the trip, write the two or three videos you want: a city guide, a food day, a hotel review. At each stop, film four shots on purpose: a wide shot of the place, a close detail, you in the frame, and one moment with sound, like the waves or the street vendor. Ten seconds each is enough. Skip the long walking shots unless something is happening.",
            "Each night, back up the day's clips to a laptop or the cloud and delete the misses, then add a star or a note to the three moments that matter most. That ten-minute habit keeps the phone from filling up and turns the edit into assembling marked clips instead of watching everything again. Post one short clip per day from the starred ones while you travel.",
          ],
        },
        {
          heading: "How do you film yourself in public without feeling awkward?",
          paragraphs: [
            `Most people feel watched the first time they talk to a camera on the street. A BuzzFeed writer who tried vlogging for the first time noticed people looking at her ([BuzzFeed](${BUZZFEED_VLOG})). Creators who feel that way film less, rush the takes or whisper, and the editor is left with thin, quiet footage.`,
            "Talk to the camera less. Film the place without speaking, then record your voiceover at the hotel at night, where the sound is clean and you can redo a line. Keep talking-to-camera moments short and choose quieter corners for them. A small clip-on microphone helps more than a better camera, because wind and traffic ruin more travel videos than blurry shots.",
          ],
        },
        {
          heading: "When should you hand the edit to someone else?",
          paragraphs: [
            `Editing your own life is slow. Tubefilter reported that Emma Chamberlain spent up to 30 hours editing each weekly vlog ([Tubefilter](${TUBEFILTER_CHAMBERLAIN})). If the trip folder is still waiting a month later, send it out: share the starred clips, the voiceover files, the list of videos you planned, and one video whose style you like.`,
            `Esteban Moreno Media edits short videos from ${F.from} and adds bilingual subtitles to a short video for ${F.sub}, for travel creators who post in English, Spanish or both. For a long trip video, the [clips from a long video guide](/guides/how-to-pull-clips-from-a-long-video) shows how one edit becomes several posts. See [vlog videography](/services/vlog-videographer-miami), the [calculator](/calculator) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "How do I edit travel videos faster?", answer: "Plan the videos before the trip, film four short planned shots per stop, back up and star the best moments each night, and edit only the starred clips." },
        { question: "What should I film at each travel stop?", answer: "A wide shot of the place, a close detail, you in the frame, and one moment with natural sound, about ten seconds each." },
        { question: "How do I vlog in public without feeling awkward?", answer: "Film the place without talking and record your voiceover later at the hotel, keeping talking-to-camera moments short and in quieter spots." },
        { question: "Should I post during the trip or after?", answer: "Post short clips from your starred moments during the trip, and edit the longer video after you get home." },
      ],
    },
    es: {
      slug: "como-editar-el-material-de-un-viaje",
      metadataTitle: "Cómo editar el material de un viaje",
      title: "¿Cómo convierto horas de material de viaje en videos que la gente vea, sin editar por semanas?",
      description:
        "Por qué se acumula el material de viaje, cómo grabar menos y mejor durante el viaje, cómo grabarte en la calle y cuándo pasarle la edición a otra persona.",
      metaDescription:
        "Por qué se acumula el material de viaje, cómo grabar menos y mejor durante el viaje, cómo grabarte en la calle y cuándo pasar la edición.",
      eyebrow: "Guía para creadores / Viajes",
      answer: `Decide la historia antes del viaje, graba unas pocas tomas planeadas en cada parada en vez de todo, y marca los buenos momentos el mismo día. Haz copia y ordena los clips cada noche para que el teléfono nunca se llene. Graba la voz en off en el hotel en vez de hablarle a la cámara en una calle llena, y publica clips cortos durante el viaje mientras se edita el video largo.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué el material de viaje se acumula y nunca se edita?",
          paragraphs: [
            `En un viaje todo parece digno de grabar, así que la cámara nunca para. El bloguero de viajes David's Been Here escribió en 2026 que al final de casi todos los días tenía horas de material, y que el problema era haber grabado demasiado de lo que no importaba ([David's Been Here](${DAVIDS_BEEN_HERE})). Verizon explica que un viaje puede generar gigabytes de fotos y video en pocos días ([Verizon](${VERIZON_STORAGE})), así que el teléfono se llena a la mitad.`,
            "Después el viaje termina, vuelve la vida normal y la carpeta se queda ahí. Elegir qué clips usar toma más tiempo que cortarlos, y cuando el video está listo el viaje ya se siente viejo. La solución no es una app más rápida; es decidir antes de salir de qué tratan los videos, para que la mayor parte de la selección pase mientras grabas.",
          ],
        },
        {
          heading: "¿Cómo grabo menos y mejor durante el viaje?",
          paragraphs: [
            "Antes del viaje, escribe los dos o tres videos que quieres: una guía de la ciudad, un día de comida, la reseña de un hotel. En cada parada, graba cuatro tomas a propósito: una toma abierta del lugar, un detalle de cerca, tú en el cuadro y un momento con sonido, como las olas o el vendedor de la calle. Diez segundos cada una alcanzan. Salta las tomas largas caminando, salvo que pase algo.",
            "Cada noche, haz copia de los clips del día en una laptop o en la nube y borra los que salieron mal, y marca con una estrella o una nota los tres momentos que más importan. Ese hábito de diez minutos evita que el teléfono se llene y convierte la edición en juntar clips marcados en vez de volver a ver todo. Publica un clip corto al día de los marcados mientras viajas.",
          ],
        },
        {
          heading: "¿Cómo me grabo en la calle sin sentir vergüenza?",
          paragraphs: [
            `Casi todos se sienten observados la primera vez que le hablan a una cámara en la calle. Una periodista de BuzzFeed que probó hacer vlogs por primera vez notó que la gente la miraba ([BuzzFeed](${BUZZFEED_VLOG})). Quien se siente así graba menos, apura las tomas o habla bajito, y al editor le queda material pobre y sin buen sonido.`,
            "Háblale menos a la cámara. Graba el lugar sin hablar y después graba tu voz en off en el hotel de noche, donde el sonido es limpio y puedes repetir una frase. Deja los momentos de hablar a cámara cortos y búscales rincones tranquilos. Un micrófono pequeño de clip ayuda más que una cámara mejor, porque el viento y el tráfico arruinan más videos de viaje que las tomas borrosas.",
          ],
        },
        {
          heading: "¿Cuándo conviene pasarle la edición a otra persona?",
          paragraphs: [
            `Editar tu propia vida es lento. Tubefilter contó que Emma Chamberlain pasaba hasta 30 horas editando cada vlog semanal ([Tubefilter](${TUBEFILTER_CHAMBERLAIN})). Si la carpeta del viaje sigue esperando un mes después, pásala: comparte los clips marcados, los audios de la voz en off, la lista de videos que planeaste y un video cuyo estilo te guste.`,
            `Esteban Moreno Media edita videos cortos desde ${F.from} y pone subtítulos bilingües a un video corto por ${F.sub}, para creadores de viajes que publican en español, en inglés o en los dos. Para un video largo del viaje, la [guía para sacar clips de un video largo](/es/guias/como-sacar-clips-de-un-video-largo) muestra cómo una edición se vuelve varias publicaciones. Mira [videógrafo para vlogs](/es/videografo-para-vlogs-miami), la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo edito más rápido los videos de viaje?", answer: "Planea los videos antes del viaje, graba cuatro tomas cortas planeadas por parada, haz copia y marca los mejores momentos cada noche, y edita solo los clips marcados." },
        { question: "¿Qué grabo en cada parada del viaje?", answer: "Una toma abierta del lugar, un detalle de cerca, tú en el cuadro y un momento con sonido natural, unos diez segundos cada una." },
        { question: "¿Cómo hago vlogs en la calle sin vergüenza?", answer: "Graba el lugar sin hablar y graba tu voz en off después en el hotel, con momentos cortos de hablar a cámara en rincones tranquilos." },
        { question: "¿Publico durante el viaje o después?", answer: "Publica clips cortos de los momentos marcados durante el viaje y edita el video largo cuando vuelvas a casa." },
      ],
    },
  },
];
