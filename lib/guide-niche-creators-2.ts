// Niche creator guides, second batch (2026-12-15). Creator types active in
// South Florida with no page on the site, ranked by the Florida taxonomy in the
// project folder esteban-media/creator-pain-points/ (taxonomia-influencers-
// florida-2026-12-15.md): comedy and sketch creators (the most Spanish-language
// type in Miami lists) and mom and family creators. Each is an EN + ES pair.
//
// Claim discipline.
//   - The only Esteban figures are read from lib/pricing.ts through F.
//   - Every outside statement names its source; pages read 2026-12-15:
//       * FIU Caplin News (first published in the Miami Herald, no date):
//         Kristine Garcia of Hialeah plays herself and the characters of a
//         Hispanic home; her following stayed between 7,000 and 8,000 for
//         about three years; she has gone a month without creating.
//       * CineMontage (Motion Picture Editors Guild magazine), 2022-03-02,
//         Roger Nygard: unnecessary pauses kill comedy; do not cut away before
//         the punch line is finished.
//       * PremiumBeat, 2015-09-24, Noam Kroll: a few frames can decide whether
//         a joke lands.
//       * Geeky Gadgets, 2024-06-14: consistent light and surroundings make the
//         background match across layers in a CapCut clone effect.
//       * YouTube Help: automatic captions can misrepresent speech because of
//         accents and dialects.
//       * Tubefilter, 2019-09-18 (Brittany Null) and 2022-03-16 (Team2Moms):
//         solo family vloggers film small pieces all day and edit for hours;
//         families batch content.
//       * Reed Smith, 2023-08-21: Illinois law on minors in vlogs, in effect
//         2024-01-01 (trust account, records).
//       * Minnesota House, 2024 session: children under 14 may not work in
//         content creation, from 2025-07-01; trust; deletion requests from 13.
//       * Tech Policy Press, 2025-07-25: Utah 2025 law, trusts above a revenue
//         threshold; California and Montana passed similar laws.
//       * YouTube Help: COPPA "made for kids" setting and the child safety
//         policy (no minors in private spaces such as bedrooms or bathrooms).
//       * Meta newsroom, 2025-07-23: adult-run accounts that mainly feature
//         children get the strictest message settings and comment filters.
//     No Florida law on child influencers was found as of 2026-12-15; the page
//     says so instead of implying one.
//   - No view, follower, income or legal result is promised. No percentages and
//     no dollar figures beyond F.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const FIU_GARCIA = "https://caplinnews.fiu.edu/kristine-garcia-turns-hispanic-family-life-into-viral-comedy/";
const CINEMONTAGE_COMEDY = "https://cinemontage.org/?p=58217";
const PREMIUMBEAT_COMEDY = "https://www.premiumbeat.com/blog/how-to-edit-comedy-scenes-for-maximum-laughs";
const CAPCUT_CLONE = "https://www.geeky-gadgets.com/how-to-clone-yourself-in-capcut-video/";
const YT_AUTO_CAPTIONS = "https://support.google.com/youtube/answer/6373554";
const TUBEFILTER_NULL = "https://www.tubefilter.com/2019/09/18/creators-going-pro-brittany-null/amp/";
const TUBEFILTER_TEAM2MOMS = "https://www.tubefilter.com/2022/03/16/creators-on-the-rise-team2moms/amp/";
const ILLINOIS_LAW = "https://www.reedsmith.com/fr/perspectives/2023/08/illinois-law-closes-gap-for-child-influencers";
const MINNESOTA_LAW = "https://www.house.mn.gov/NewLaws/story/2024/5573";
const CHILD_INFLUENCER_LAWS = "https://techpolicy.press/the-coming-wave-of-child-influencer-regulation";
const YT_MADE_FOR_KIDS = "https://support.google.com/youtube/answer/9527654";
const YT_CHILD_SAFETY = "https://support.google.com/youtube/answer/2801999";
const META_CHILD_ACCOUNTS = "https://about.fb.com/news/2025/07/expanding-teen-account-protections-child-safety-features/";

export const GUIDE_NICHE_CREATOR_2_IDS = ["comedy-sketch-editing-guide", "family-creator-editing-guide"] as const;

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

export const guideNicheCreator2Pairs: readonly GuidePair[] = [
  {
    id: "comedy-sketch-editing-guide",
    en: {
      slug: "how-to-edit-comedy-sketch-videos",
      metadataTitle: "How to Edit Comedy Sketch Videos",
      title: "How do you edit comedy sketches so the joke lands, in Spanish, English or Spanglish?",
      description:
        "Timing the punch line, playing every character yourself, captions for Spanish, English and Spanglish jokes, and when a sketch creator should hand off the edit.",
      metaDescription:
        "Timing the punch line, playing every character yourself, captions for Spanish and Spanglish jokes, and when a sketch creator should hand off the edit.",
      eyebrow: "Creator guide / Comedy",
      answer: `Cut every pause that is not part of the joke, never cut away before the punch line is finished, and leave one beat for the reaction. Film each character with the phone locked in the same spot and the same light, so the shots match. Write the captions yourself so slang and Spanglish read right, and show the punch line only when it is said.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does a sketch feel funny on set and flat after the edit?",
          paragraphs: [
            `Comedy lives in timing, and timing is mostly an editing decision. Roger Nygard, writing in CineMontage, the magazine of the Motion Picture Editors Guild, calls the unnecessary pause the enemy of comedy, and warns never to cut away from a speaker before they finish the punch line ([CineMontage](${CINEMONTAGE_COMEDY})). Director Noam Kroll makes the same point at PremiumBeat: a few frames added or trimmed can decide whether a joke lands ([PremiumBeat](${PREMIUMBEAT_COMEDY})).`,
            "In a vertical sketch that means three habits. Show the situation in the first two seconds, so the viewer knows who is talking and what is wrong. Cut the breaths, the repeated setup lines and the moment where you look at the phone to stop recording. Then hold one short beat after the punch line for the reaction, because the reaction is often the second laugh.",
          ],
        },
        {
          heading: "How do you play every character yourself without it looking cheap?",
          paragraphs: [
            `Many Miami sketch creators are a one-person cast. FIU's Caplin News describes Hialeah creator Kristine Garcia acting as herself and as the characters commonly seen in Hispanic homes ([FIU Caplin News](${FIU_GARCIA})). When two of those characters share a frame, it only works if the shots line up. A CapCut tutorial on the clone effect notes that consistent lighting and surroundings help the background match across the layers ([Geeky Gadgets](${CAPCUT_CLONE})).`,
            "Lock the phone on a stand and do not touch it between characters. Film when the light will not change, or close the blinds and use one lamp. Put a small mark where each character looks, so the eyelines meet. Record all of one character's lines, change costume, then record the other, and leave a second of silence before and after each line so the editor has room to cut.",
          ],
        },
        {
          heading: "How should you caption Spanish, English and Spanglish jokes?",
          paragraphs: [
            `Automatic captions are a draft, not a script. YouTube's own help page says automatic captions might misrepresent what was said because of accents, dialects and background noise ([YouTube Help](${YT_AUTO_CAPTIONS})). Cuban, Colombian or Venezuelan expressions, and a sentence that switches language halfway, are exactly where they break, and a wrong word in a punch line kills the joke.`,
            "Write or correct every caption by hand, keeping the words the character actually says, slang included. Time the caption of the punch line to appear when it is spoken, not a second early, or the viewer reads the joke before hearing it. If you want both audiences, keep the spoken language on the first line and a shorter translation underneath, inside the safe zone. The [caption styles guide](/guides/best-caption-styles-for-instagram-reels) shows sizes that stay readable.",
          ],
        },
        {
          heading: "When is it worth paying an editor for sketches?",
          paragraphs: [
            `Writing and acting are the parts only you can do. Garcia told Caplin News she stayed between 7,000 and 8,000 followers for about three years and has gone a month without creating ([FIU Caplin News](${FIU_GARCIA})). If editing is what keeps you from posting, hand it off: send the raw takes in order, a note on which take of each line you liked, and the account you post from.`,
            `Esteban Moreno Media edits short videos from ${F.from} and adds bilingual subtitles to a short video for ${F.sub}, written by a person who speaks the Spanish of Miami. No editor can promise a viral sketch; what an editor can do is keep the timing tight and the captions right on every post. See [bilingual subtitling](/services/bilingual-video-subtitling-service), the [calculator](/calculator) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "How do I make my comedy sketches funnier in the edit?", answer: "Cut every pause that is not part of the joke, never cut away before the punch line ends, and hold one short beat for the reaction." },
        { question: "How do I play two characters in the same shot?", answer: "Lock the phone in one place, keep the light the same, mark where each character looks, and film one character's lines at a time before combining them." },
        { question: "Are auto captions good enough for Spanish comedy?", answer: "Use them as a draft. YouTube says automatic captions can get accents and dialects wrong, so correct slang and Spanglish by hand before posting." },
        { question: "Should captions show the punch line before I say it?", answer: "No. Time the punch line caption to appear when the line is spoken, or viewers read the joke before they hear it." },
      ],
    },
    es: {
      slug: "como-editar-videos-de-comedia-y-sketches",
      metadataTitle: "Cómo editar videos de comedia",
      title: "¿Cómo se edita un sketch de comedia para que el chiste funcione en español, inglés o spanglish?",
      description:
        "El ritmo del remate, hacer todos los personajes tú mismo, subtítulos para chistes en español, inglés y spanglish, y cuándo conviene pasarle la edición a alguien.",
      metaDescription:
        "El ritmo del remate, hacer todos los personajes tú mismo, subtítulos para chistes en español y spanglish, y cuándo conviene pasar la edición.",
      eyebrow: "Guía para creadores / Comedia",
      answer: `Corta toda pausa que no sea parte del chiste, nunca cortes antes de que termine el remate y deja un instante para la reacción. Graba cada personaje con el teléfono fijo en el mismo lugar y con la misma luz, para que las tomas coincidan. Escribe tú los subtítulos para que la jerga y el spanglish se lean bien, y muestra el remate solo cuando se dice.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué un sketch da risa al grabarlo y se siente plano después de editarlo?",
          paragraphs: [
            `La comedia vive del ritmo, y el ritmo se decide casi siempre en la edición. Roger Nygard, en CineMontage, la revista del gremio de editores de cine de Estados Unidos, dice que la pausa innecesaria es la enemiga de la comedia y advierte que nunca hay que cortar antes de que el personaje termine el remate ([CineMontage](${CINEMONTAGE_COMEDY})). El director Noam Kroll dice lo mismo en PremiumBeat: unos pocos cuadros de más o de menos deciden si un chiste funciona ([PremiumBeat](${PREMIUMBEAT_COMEDY})).`,
            "En un sketch vertical eso se traduce en tres hábitos. Muestra la situación en los primeros dos segundos, para que se entienda quién habla y qué pasa. Corta las respiraciones, las frases de preparación repetidas y el momento en que miras el teléfono para parar de grabar. Después deja un instante corto tras el remate para la reacción, porque muchas veces la reacción es la segunda risa.",
          ],
        },
        {
          heading: "¿Cómo hago todos los personajes yo solo sin que se vea barato?",
          paragraphs: [
            `Muchos creadores de sketches en Miami son un elenco de una sola persona. Caplin News de FIU cuenta que Kristine Garcia, de Hialeah, actúa como ella misma y como los personajes que se ven en cualquier casa hispana ([FIU Caplin News](${FIU_GARCIA})). Cuando dos de esos personajes salen en el mismo cuadro, solo funciona si las tomas coinciden. Un tutorial del efecto clon de CapCut explica que la luz y el fondo iguales hacen que el fondo coincida entre las capas ([Geeky Gadgets](${CAPCUT_CLONE})).`,
            "Fija el teléfono en un soporte y no lo toques entre personajes. Graba cuando la luz no vaya a cambiar, o cierra las cortinas y usa una sola lámpara. Pon una marca pequeña donde mira cada personaje, para que las miradas se crucen. Graba todas las frases de un personaje, cámbiate de ropa y graba las del otro, y deja un segundo de silencio antes y después de cada frase para que el editor tenga espacio para cortar.",
          ],
        },
        {
          heading: "¿Cómo subtitulo chistes en español, inglés y spanglish?",
          paragraphs: [
            `Los subtítulos automáticos son un borrador, no un guion. La propia ayuda de YouTube dice que los subtítulos automáticos pueden cambiar lo que se dijo por acentos, dialectos o ruido de fondo ([Ayuda de YouTube](${YT_AUTO_CAPTIONS})). Las expresiones cubanas, colombianas o venezolanas, y la frase que cambia de idioma a la mitad, son justo donde fallan, y una palabra equivocada en el remate mata el chiste.`,
            "Escribe o corrige cada subtítulo a mano, con las palabras que el personaje dice de verdad, jerga incluida. Haz que el subtítulo del remate aparezca cuando se dice, no un segundo antes, o la gente lee el chiste antes de oírlo. Si quieres llegar a los dos públicos, deja el idioma hablado en la primera línea y una traducción más corta debajo, dentro de la zona segura. La [guía de estilos de subtítulos](/es/guias/mejores-estilos-de-subtitulos-para-reels) muestra tamaños que se leen bien.",
          ],
        },
        {
          heading: "¿Cuándo vale la pena pagarle a un editor por los sketches?",
          paragraphs: [
            `Escribir y actuar es lo que solo tú puedes hacer. Garcia le contó a Caplin News que pasó unos tres años entre 7,000 y 8,000 seguidores y que a veces pasa un mes sin crear ([FIU Caplin News](${FIU_GARCIA})). Si la edición es lo que te frena para publicar, pásala: envía las tomas en orden, una nota con la toma de cada frase que te gustó y la cuenta donde publicas.`,
            `Esteban Moreno Media edita videos cortos desde ${F.from} y pone subtítulos bilingües a un video corto por ${F.sub}, escritos por una persona que habla el español de Miami. Ningún editor puede prometer un sketch viral; lo que sí puede hacer es mantener el ritmo y los subtítulos bien en cada publicación. Mira [subtitulado bilingüe](/es/servicio-de-subtitulado-bilingue-de-video), la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo hago que mis sketches den más risa en la edición?", answer: "Corta toda pausa que no sea parte del chiste, no cortes antes de que termine el remate y deja un instante corto para la reacción." },
        { question: "¿Cómo hago dos personajes en la misma toma?", answer: "Fija el teléfono en un lugar, mantén la misma luz, marca dónde mira cada personaje y graba las frases de un personaje a la vez antes de unirlas." },
        { question: "¿Sirven los subtítulos automáticos para comedia en español?", answer: "Como borrador. YouTube dice que los subtítulos automáticos pueden fallar con acentos y dialectos, así que corrige a mano la jerga y el spanglish antes de publicar." },
        { question: "¿El subtítulo debe mostrar el remate antes de decirlo?", answer: "No. Haz que el subtítulo del remate aparezca cuando se dice la frase, o la gente lee el chiste antes de oírlo." },
      ],
    },
  },
  {
    id: "family-creator-editing-guide",
    en: {
      slug: "how-to-edit-mom-and-family-creator-videos",
      metadataTitle: "Editing Mom and Family Videos",
      title: "How do mom and family creators edit faster and keep their kids safe on camera?",
      description:
        "Why family content takes hours to edit, what state laws say about kids in paid content, what to keep out of the frame, and when a family creator should hand off the edit.",
      metaDescription:
        "Why family content takes hours to edit, what laws say about kids in paid content, what to keep out of the frame, and when to hand off the edit.",
      eyebrow: "Creator guide / Family",
      answer: `Film everyday moments in short planned clips instead of hours of rolling video, and batch the edit once a week. Before you post, check what shows on screen: no bedrooms or bathrooms with kids in them, no school names, house numbers or live locations. If your kids appear in paid content, read your state's rules; Illinois and Minnesota already have laws, and we found none in Florida yet.`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does family content take so long to edit?",
          paragraphs: [
            `Family life does not happen on cue, so you end up filming all day to catch a minute. Lifestyle and family creator Brittany Null told Tubefilter she films small pieces through the day and then edits in one go, which can take two to three hours, and that she films, edits and manages everything herself ([Tubefilter](${TUBEFILTER_NULL})). The two-mom family behind Team2Moms told Tubefilter they create content in bulk ([Tubefilter](${TUBEFILTER_TEAM2MOMS})).`,
            "Two habits cut the edit in half. Before a moment you want to share, decide the three shots it needs: the setup, the action and the reaction. Film those, not the whole hour. Then batch: film all week, edit on one fixed day, and keep a simple template for the title text, captions and ending, so every video does not start from zero.",
          ],
        },
        {
          heading: "What do state laws say about kids in paid family content?",
          paragraphs: [
            `Several states now treat children in monetized videos as working children. Illinois's law, in effect since January 1, 2024, covers minors under 16 who appear in a large share of a vlogger's paid content and requires part of the earnings to go into a trust the child receives as an adult, plus records ([Reed Smith](${ILLINOIS_LAW})). Minnesota, from July 1, 2025, bars children under 14 from working in content creation, requires a trust, and lets older children ask for content to be deleted ([Minnesota House](${MINNESOTA_LAW})).`,
            `Utah passed a law in 2025 that requires trusts once earnings pass a set amount, and California and Montana have similar rules ([Tech Policy Press](${CHILD_INFLUENCER_LAWS})). We did not find a Florida law on child influencers as of December 2026. Laws are changing quickly, so if your kids appear in sponsored posts, ask a lawyer in your state before signing the next brand deal.`,
          ],
        },
        {
          heading: "What should you keep out of the frame when kids are on camera?",
          paragraphs: [
            `YouTube's child safety policy says not to film minors in private spaces such as bedrooms or bathrooms, and never to put them in harmful situations ([YouTube Help](${YT_CHILD_SAFETY})). YouTube also requires every channel to say whether a video is made for kids under the US children's privacy law, and those videos lose comments and some features ([YouTube Help](${YT_MADE_FOR_KIDS})). Meta announced in 2025 that adult-run accounts that mainly feature children get its strictest message settings and comment filters ([Meta](${META_CHILD_ACCOUNTS})).`,
            "Before you post, scan every clip for what a stranger could use: a school logo, a uniform with a name, the house number, a car plate, or a location tag while you are still there. Post places after you leave. An editor can blur those details, crop a bath-time clip or replace it, and cut a moment your child might not want online later.",
          ],
        },
        {
          heading: "When is it worth paying an editor for family content?",
          paragraphs: [
            "Edit yourself when you post a few times a week and your template already works. Hand it off when editing eats the evenings you meant to spend with the family, when brand deals need several versions, or when you want the same video with captions in English and Spanish. Send the week's clips in one folder, a note on the moments you want, and anything that must not be shown.",
            `Esteban Moreno Media edits short videos from ${F.from}, adds bilingual subtitles for ${F.sub} a short video, and blurs schools, house numbers or faces on request. For filmed days out, see [vlog videography](/services/vlog-videographer-miami), the [calculator](/calculator) or [contact](/contact).`,
          ],
        },
      ],
      faqs: [
        { question: "How do mom creators edit videos faster?", answer: "Plan three shots per moment instead of filming everything, film all week, and edit on one fixed day with a saved template for text, captions and the ending." },
        { question: "Is there a Florida law for kids in influencer videos?", answer: "We did not find one as of December 2026. Illinois and Minnesota have laws, and Utah, California and Montana passed similar rules, so check with a lawyer if your kids appear in paid posts." },
        { question: "What should I never film with my kids for social media?", answer: "YouTube's policy says not to film minors in private spaces like bedrooms or bathrooms. Also keep school names, house numbers, car plates and live locations out of the frame." },
        { question: "Do I have to mark my family videos as made for kids on YouTube?", answer: "Every channel must say whether each video is made for kids. A video aimed at children is made for kids; a family vlog aimed at parents usually is not. Read YouTube's guidance before you choose." },
      ],
    },
    es: {
      slug: "como-editar-videos-de-mamas-y-familias-creadoras",
      metadataTitle: "Videos de mamás creadoras",
      title: "¿Cómo editan más rápido las mamás y familias creadoras sin exponer a sus hijos?",
      description:
        "Por qué el contenido de familia toma horas de edición, qué dicen las leyes sobre niños en contenido pagado, qué dejar fuera del cuadro y cuándo conviene pasar la edición.",
      metaDescription:
        "Por qué el contenido de familia toma horas de edición, qué dicen las leyes sobre niños en contenido pagado, qué dejar fuera del cuadro y cuándo pasar la edición.",
      eyebrow: "Guía para creadoras / Familia",
      answer: `Graba los momentos del día en clips cortos y planeados en vez de horas de video, y edita todo junto una vez por semana. Antes de publicar, revisa lo que se ve: nada de cuartos o baños con niños, ni nombres de escuela, números de casa o ubicaciones en vivo. Si tus hijos salen en contenido pagado, lee las reglas de tu estado; Illinois y Minnesota ya tienen leyes y no encontramos una en Florida todavía.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué el contenido de familia toma tanto tiempo de edición?",
          paragraphs: [
            `La vida en familia no pasa cuando uno quiere, así que terminas grabando todo el día para sacar un minuto. La creadora de estilo de vida y familia Brittany Null le contó a Tubefilter que graba pedazos cortos durante el día y edita todo de una vez, lo que le puede tomar dos o tres horas, y que ella sola graba, edita y maneja todo ([Tubefilter](${TUBEFILTER_NULL})). La familia de dos mamás de Team2Moms le contó a Tubefilter que crea su contenido por lotes ([Tubefilter](${TUBEFILTER_TEAM2MOMS})).`,
            "Dos hábitos cortan la edición a la mitad. Antes de un momento que quieres compartir, decide las tres tomas que necesita: el inicio, la acción y la reacción. Graba esas, no la hora entera. Después trabaja por lotes: graba toda la semana, edita un día fijo y guarda una plantilla sencilla para el texto del título, los subtítulos y el cierre, así cada video no empieza de cero.",
          ],
        },
        {
          heading: "¿Qué dicen las leyes sobre niños en contenido pagado de familia?",
          paragraphs: [
            `Varios estados ya tratan a los niños en videos con ingresos como niños que trabajan. La ley de Illinois, vigente desde el 1 de enero de 2024, cubre a menores de 16 años que salen en buena parte del contenido pagado de un vlogger y obliga a guardar parte de lo que ganan en un fideicomiso que el niño recibe de adulto, además de llevar registros ([Reed Smith](${ILLINOIS_LAW})). Minnesota, desde el 1 de julio de 2025, prohíbe que menores de 14 años trabajen en creación de contenido, exige un fideicomiso y deja que los hijos mayores pidan borrar videos ([Cámara de Minnesota](${MINNESOTA_LAW})).`,
            `Utah aprobó en 2025 una ley que exige fideicomisos cuando los ingresos pasan cierto monto, y California y Montana tienen reglas parecidas ([Tech Policy Press](${CHILD_INFLUENCER_LAWS})). No encontramos una ley de Florida sobre niños influencers a diciembre de 2026. Las leyes cambian rápido, así que si tus hijos salen en publicaciones patrocinadas, consulta a un abogado de tu estado antes de firmar el próximo acuerdo con una marca.`,
          ],
        },
        {
          heading: "¿Qué hay que dejar fuera del cuadro cuando salen los niños?",
          paragraphs: [
            `La política de seguridad infantil de YouTube dice que no se debe grabar a menores en espacios privados como cuartos o baños, y nunca ponerlos en situaciones de riesgo ([Ayuda de YouTube](${YT_CHILD_SAFETY})). YouTube también exige que cada canal diga si un video es para niños según la ley de privacidad infantil de Estados Unidos, y esos videos pierden los comentarios y otras funciones ([Ayuda de YouTube](${YT_MADE_FOR_KIDS})). Meta anunció en 2025 que las cuentas manejadas por adultos que muestran sobre todo a niños reciben sus ajustes de mensajes más estrictos y filtros de comentarios ([Meta](${META_CHILD_ACCOUNTS})).`,
            "Antes de publicar, revisa cada clip buscando lo que un desconocido podría usar: el logo de la escuela, un uniforme con nombre, el número de la casa, una placa de carro o la ubicación mientras sigues ahí. Publica los lugares después de irte. Un editor puede difuminar esos detalles, recortar o cambiar un clip de la hora del baño y quitar un momento que tu hijo quizás no quiera ver en internet más adelante.",
          ],
        },
        {
          heading: "¿Cuándo vale la pena pagarle a un editor por el contenido de familia?",
          paragraphs: [
            "Edita tú cuando publicas pocas veces por semana y tu plantilla ya funciona. Pásalo cuando la edición se come las noches que querías pasar en familia, cuando las marcas piden varias versiones o cuando quieres el mismo video con subtítulos en español y en inglés. Envía los clips de la semana en una carpeta, una nota con los momentos que quieres y lo que no se debe mostrar.",
            `Esteban Moreno Media edita videos cortos desde ${F.from}, pone subtítulos bilingües a un video corto por ${F.sub} y difumina escuelas, números de casa o caras si lo pides. Para días de paseo grabados, mira [videógrafo para vlogs](/es/videografo-para-vlogs-miami), la [calculadora](/es/calculadora) o escribe a [contacto](/es/contacto).`,
          ],
        },
      ],
      faqs: [
        { question: "¿Cómo editan más rápido las mamás creadoras?", answer: "Planea tres tomas por momento en vez de grabar todo, graba toda la semana y edita un día fijo con una plantilla guardada para el texto, los subtítulos y el cierre." },
        { question: "¿Hay una ley en Florida sobre niños en videos de influencers?", answer: "No encontramos una a diciembre de 2026. Illinois y Minnesota tienen leyes, y Utah, California y Montana aprobaron reglas parecidas, así que consulta a un abogado si tus hijos salen en publicaciones pagadas." },
        { question: "¿Qué no debo grabar nunca con mis hijos para redes?", answer: "La política de YouTube dice que no se graben menores en espacios privados como cuartos o baños. También deja fuera nombres de escuela, números de casa, placas y ubicaciones en vivo." },
        { question: "¿Tengo que marcar mis videos de familia como para niños en YouTube?", answer: "Cada canal debe decir si cada video es para niños. Un video dirigido a niños lo es; un vlog de familia dirigido a padres normalmente no. Lee la guía de YouTube antes de elegir." },
      ],
    },
  },
];
