// Creator-pain guides (2026-12-07). Eight questions beginner creators type,
// each answered in an EN + ES pair. Demand evidence: Google autocomplete read
// 2026-12-07 (vault client-esteban-media wiki/esteban-creator-lateral-moves-2026-12-07.md
// and esteban-creator-lateral-autocomplete-2026-12-07.json), recorded per URL in
// config/indexable-inventory-freeze.json.
//
// Claim discipline.
//   - Every Esteban figure is read from lib/pricing.ts through F in
//     lib/creator-lane-pages.ts. No hour counts are published: editing time is
//     described only as the factors it depends on.
//   - Platform statements name YouTube Help and were read live 2026-12-07:
//       * "YouTube recommended upload encoding settings"
//         (support.google.com/youtube/answer/1722171): MP4, H.264, AAC, frame
//         rate as recorded, 1080p SDR at 8 Mbps for 24-30 fps, BT.709.
//       * "Video resolution & aspect ratios" (answer/6375112): 16:9 default;
//         avoid adding padding or black bars to the file.
//       * "Change the quality of your video" (answer/91449): playback quality
//         changes with connection, screen, original upload and browser; SD
//         uploads are not offered in HD.
//       * "YouTube performance FAQ & Troubleshooting" (answer/141805): what the
//         recommendation system watches; title and thumbnail guidance.
//       * "Measure key moments for audience retention" (answer/9314415): intro
//         = share still watching after 30 seconds; report needs a video of at
//         least 60 seconds and at least 100 views.
//       * "Impressions & click-through-rate FAQs" (answer/7628154): CTR varies
//         by content, audience and placement.
//   - No view, growth or result is promised. No client story is invented.

import type { GuidePair } from "@/lib/guides";
import { F } from "@/lib/creator-lane-pages";

const YT_UPLOAD = "https://support.google.com/youtube/answer/1722171";
const YT_RESOLUTION = "https://support.google.com/youtube/answer/6375112";
const YT_QUALITY = "https://support.google.com/youtube/answer/91449";
const YT_FAQ = "https://support.google.com/youtube/answer/141805";
const YT_RETENTION = "https://support.google.com/youtube/answer/9314415";
const YT_CTR = "https://support.google.com/youtube/answer/7628154";

export const GUIDE_CREATOR_IDS = [
  "edit-time-ten-minute-video-guide",
  "youtube-no-views-is-it-editing-guide",
  "video-looks-bad-on-youtube-guide",
  "captions-for-instagram-video-guide",
  "record-conference-presentation-guide",
  "pull-clips-from-long-video-guide",
  "scholarship-application-video-guide",
  "camera-for-beginner-youtuber-guide",
] as const;

const proofShorts = {
  href: "/portfolio/gains-from-geebs-shorts",
  title: "Two published Shorts",
  description:
    "Two vertical videos, 31 and 36 seconds, edited by Esteban Moreno Media and published on a public YouTube channel. They show the format; nothing published confirms an audience result.",
};
const proofShortsEs = {
  href: "/es/portafolio/gains-from-geebs-shorts",
  title: "Dos Shorts publicados",
  description:
    "Dos videos verticales de 31 y 36 segundos, editados por Esteban Moreno Media y publicados en un canal público de YouTube. Muestran el formato; nada publicado confirma un resultado de audiencia.",
};
const proofCaptions = {
  href: "/portfolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Approved portfolio credits include published caption video formatting. Linked as a public sample, not as evidence of identical deliverables in every project.",
};
const proofCaptionsEs = {
  href: "/es/portafolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Los créditos aprobados del portafolio incluyen formato de video con subtítulos publicado. Se enlaza como muestra pública, no como prueba de entregables idénticos en cada proyecto.",
};

export const guideCreatorPairs: readonly GuidePair[] = [
  // ---------------------------------------------------------------- 1
  {
    id: "edit-time-ten-minute-video-guide",
    en: {
      slug: "how-long-does-it-take-to-edit-a-10-minute-video",
      metadataTitle: "Time to Edit a 10-Minute Video",
      title: "How long does it take to edit a 10-minute video?",
      description:
        "No honest single number exists: editing time depends on your raw footage, not only the finished length. What decides it, and what a 10-minute edit costs.",
      eyebrow: "Creator guide / Editing time",
      answer: `Nobody can honestly give one number of hours for a 10-minute video, because the time depends on how much raw footage you start with, how clean the sound is and how much you add, not on the finished length alone. What is fixed is the price: Esteban Moreno Media edits a finished YouTube video of ${F.yt2Min} minutes for ${F.yt2} and ${F.yt3Min} minutes for ${F.yt3}.`,
      proof: proofShorts,
      sections: [
        {
          heading: "How long does it take to edit a 10-minute video?",
          paragraphs: [
            "It depends, and a published hour count would be a guess. A 10-minute talking-head video recorded in one take with clean sound needs far less work than 10 minutes assembled from two hours of footage with background noise, cutaways and on-screen text. Two creators can finish the same 10 minutes in very different amounts of time.",
            "Your own experience matters too. Someone still learning the editing software spends more time finding tools than cutting, which is normal and not a sign you are doing it wrong. The honest way to find your number is to edit one minute of finished video, time it from import to export, and use that as a rough guide for the rest, remembering that the first minute usually takes longest.",
          ],
        },
        {
          heading: "What makes a video edit take longer?",
          paragraphs: [
            "Five things move the time more than the length does. Each one is something you can see before you start, so you can judge your own project instead of trusting a stranger's average.",
            "None of them needs special knowledge to spot. Open your raw files and look at the total length, listen to a minute with headphones, and count the places where you stumbled and started again. Those three checks tell you more about the likely work than the finished length does, and they are also what an editor looks at first when giving a quote.",
          ],
          bullets: [
            "The amount of raw footage compared with the finished length",
            "Sound problems such as echo, wind, or a voice that is too quiet",
            "Extras like captions, b-roll, graphics, music and sound effects",
            "How many mistakes, pauses and retakes have to be cut out",
            "How many rounds of changes you ask for after the first version",
          ],
        },
        {
          heading: "What does a 10-minute video edit cost?",
          paragraphs: [
            `Esteban Moreno Media prices a YouTube edit by the finished length, not by the hours spent. A video of ${F.yt2Min} minutes is ${F.yt2}, and one of ${F.yt3Min} minutes is ${F.yt3}. If your video lands right at 10 minutes, ask which of the two it falls under before you send files; the written quote names the price before any work begins. The table shows the published ladder and what mostly decides the time at each length.`,
            "The length that counts is the finished video, not the raw footage you send. If you record 40 minutes and publish 8, you pay the lower rung. Only the finished length sets the price, so cutting your own pauses and mistakes before sending does not change the quote, but a clear note on what must stay in does help the editor work faster.",
          ],
          table: {
            caption: "Published YouTube edit prices by finished length",
            headers: ["Finished length", "Price", "What mostly decides the time"],
            rows: [
              [`${F.yt1Min} minutes`, F.yt1, "How much footage was recorded and how many mistakes need cutting"],
              [`${F.yt2Min} minutes`, F.yt2, "Sound quality and how many cutaways or graphics you want"],
              [`${F.yt3Min} minutes`, F.yt3, "Number of speakers or scenes, and how many rounds of changes"],
              [`Over ${F.ytMaxMinutes} minutes`, "Quoted in writing", "Quoted from the footage you send, before work starts"],
            ],
          },
        },
        {
          heading: "Should you edit a 10-minute video yourself or hire an editor?",
          paragraphs: [
            `Edit it yourself if learning to edit is part of what you want and your schedule has room for a slow first few videos. Hire an editor when the hours are the problem: you record weekly, the editing keeps delaying publishing, or the sound needs repair you cannot do. The decision is about your time and your goal, not about whether you are capable. Every price is on the [YouTube editor cost page](/services/how-much-does-a-youtube-editor-cost), and a one-off edit does not need a plan; see [small edits for creators](/services/small-edits-for-creators).`,
            "A middle path also works: edit your first few videos yourself to learn what you like, then hand over the ones that take too long. Send the original files and one example of a video whose style you want, so the editor starts from your taste instead of guessing it.",
          ],
          fold: {
            summary: "How to estimate your own editing hours",
            paragraphs: [
              "Pick one minute of finished video that includes a cut, a caption and a music change, since that mix is typical of the whole video. Time yourself from importing the clips to exporting a version you would publish. Multiply by the number of minutes, then add time for review and one round of changes.",
              "The result is a rough planning number, not a promise. It will be too high for the second video because you learn the shortcuts, and too low if the raw footage has problems you only meet halfway through. If the number is more than you can give each week, that is the signal to hand the editing to someone else.",
            ],
          },
        },
      ],
      faqs: [
        { question: "How many hours does it take to edit a 10-minute YouTube video?", answer: "There is no honest single figure. The time depends on how much raw footage you recorded, the sound quality, the extras you add and your experience with the software. Time one minute of your own edit to get a planning number." },
        { question: "Is editing time based on the finished length or the raw footage?", answer: `The raw footage drives the hours, but Esteban Moreno Media prices by finished length: ${F.yt2} for ${F.yt2Min} minutes and ${F.yt3} for ${F.yt3Min} minutes.` },
        { question: "What does a 10-minute video edit cost?", answer: `${F.yt2} for a finished video of ${F.yt2Min} minutes and ${F.yt3} for ${F.yt3Min} minutes. Anything over ${F.ytMaxMinutes} minutes is quoted in writing before work starts.` },
        { question: "Does a longer video always cost more to edit?", answer: "Usually the price rises with finished length, but a short video from messy footage can need more work than a longer clean one. That is why the quote is written after you send a link to one finished video or a few clips." },
      ],
    },
    es: {
      slug: "cuanto-tarda-editar-un-video-de-10-minutos",
      metadataTitle: "Cuánto tarda editar 10 minutos",
      title: "¿Cuánto se tarda en editar un video de 10 minutos?",
      description:
        "No existe una cifra honesta única: el tiempo depende del material grabado, no solo de la duración final. Qué lo decide y cuánto cuesta editar 10 minutos.",
      eyebrow: "Guía para creadores / Tiempo de edición",
      answer: `Nadie puede dar con honestidad una sola cifra de horas para un video de 10 minutos, porque el tiempo depende de cuánto material grabaste, de qué tan limpio está el sonido y de cuánto agregas, no solo de la duración final. Lo que sí es fijo es el precio: Esteban Moreno Media edita un video de YouTube terminado de ${F.yt2MinEs} minutos por ${F.yt2} y de ${F.yt3MinEs} minutos por ${F.yt3}.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Cuánto se tarda en editar un video de 10 minutos?",
          paragraphs: [
            "Depende, y publicar una cantidad de horas sería adivinar. Un video de 10 minutos de una persona hablando a cámara, grabado en una toma y con buen sonido, exige mucho menos trabajo que 10 minutos armados con dos horas de material, ruido de fondo, imágenes de apoyo y texto en pantalla. Dos creadores pueden terminar los mismos 10 minutos en tiempos muy distintos.",
            "Tu experiencia también cuenta. Quien aún aprende el programa gasta más tiempo buscando herramientas que cortando, y eso es normal. La forma honesta de hallar tu número es editar un minuto de video terminado, medir el tiempo desde importar hasta exportar y usarlo como guía aproximada para el resto, recordando que el primer minuto suele ser el más lento.",
          ],
        },
        {
          heading: "¿Qué hace que editar un video tarde más?",
          paragraphs: [
            "Cinco cosas mueven el tiempo más que la duración. Cada una se puede ver antes de empezar, así que puedes juzgar tu propio proyecto en lugar de confiar en el promedio de un desconocido.",
            "Ninguna exige conocimientos especiales. Abre tus archivos originales y mira la duración total, escucha un minuto con audífonos y cuenta los lugares donde te trabaste y empezaste de nuevo. Esas tres comprobaciones dicen más sobre el trabajo probable que la duración final, y también son lo primero que mira un editor al dar una cotización.",
          ],
          bullets: [
            "La cantidad de material grabado frente a la duración final",
            "Problemas de sonido como eco, viento o una voz muy baja",
            "Extras como subtítulos, imágenes de apoyo, gráficos, música y efectos",
            "Cuántos errores, pausas y repeticiones hay que cortar",
            "Cuántas rondas de cambios pides después de la primera versión",
          ],
        },
        {
          heading: "¿Cuánto cuesta editar un video de 10 minutos?",
          paragraphs: [
            `Esteban Moreno Media cobra la edición de YouTube por la duración del video terminado, no por las horas que toma. Un video de ${F.yt2MinEs} minutos cuesta ${F.yt2} y uno de ${F.yt3MinEs} minutos cuesta ${F.yt3}. Si tu video queda justo en 10 minutos, pregunta en cuál de los dos entra antes de enviar archivos; la cotización escrita fija el precio antes de empezar. La tabla muestra la escala publicada y qué decide el tiempo en cada largo.`,
            "Lo que cuenta es la duración del video terminado, no el material que envías. Si grabas 40 minutos y publicas 8, pagas el escalón más bajo. Solo la duración final fija el precio, así que cortar tú mismo las pausas y los errores antes de enviar no cambia la cotización, pero una nota clara sobre lo que debe quedar sí ayuda al editor a trabajar más rápido.",
          ],
          table: {
            caption: "Precios publicados de edición de YouTube por duración final",
            headers: ["Duración final", "Precio", "Qué decide sobre todo el tiempo"],
            rows: [
              [`${F.yt1MinEs} minutos`, F.yt1, "Cuánto material se grabó y cuántos errores hay que cortar"],
              [`${F.yt2MinEs} minutos`, F.yt2, "La calidad del sonido y cuántas imágenes de apoyo o gráficos quieres"],
              [`${F.yt3MinEs} minutos`, F.yt3, "Cantidad de personas o escenas y número de rondas de cambios"],
              [`Más de ${F.ytMaxMinutes} minutos`, "Se cotiza por escrito", "Se cotiza según el material que envíes, antes de empezar"],
            ],
          },
        },
        {
          heading: "¿Debes editar tú un video de 10 minutos o contratar a un editor?",
          paragraphs: [
            `Edítalo tú si aprender a editar es parte de lo que buscas y tu agenda tiene espacio para unos primeros videos lentos. Contrata a un editor cuando el problema sean las horas: grabas cada semana, la edición retrasa la publicación o el sonido necesita una reparación que no sabes hacer. La decisión depende de tu tiempo y tu meta, no de si eres capaz. Todos los precios están en la [página de cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube).`,
            "También sirve un camino intermedio: edita tú los primeros videos para aprender qué te gusta y entrega después los que toman demasiado tiempo. Envía los archivos originales y un ejemplo de un video cuyo estilo quieras, para que el editor parta de tu gusto y no tenga que adivinarlo.",
          ],
          fold: {
            summary: "Cómo estimar tus propias horas de edición",
            paragraphs: [
              "Elige un minuto de video terminado que tenga un corte, un subtítulo y un cambio de música, porque esa mezcla es típica de todo el video. Mídete desde que importas los clips hasta que exportas una versión que publicarías. Multiplica por los minutos y suma tiempo para revisar y una ronda de cambios.",
              "El resultado es un número de planificación, no una promesa. Saldrá alto para el segundo video porque aprendes atajos, y bajo si el material tiene problemas que solo descubres a la mitad. Si el número supera lo que puedes dedicar cada semana, esa es la señal para entregar la edición a otra persona.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Cuántas horas toma editar un video de YouTube de 10 minutos?", answer: "No hay una cifra honesta única. El tiempo depende de cuánto material grabaste, la calidad del sonido, los extras que agregas y tu experiencia con el programa. Mide un minuto de tu propia edición para tener un número de planificación." },
        { question: "¿El tiempo de edición depende de la duración final o del material grabado?", answer: `El material grabado marca las horas, pero Esteban Moreno Media cobra por duración final: ${F.yt2} por ${F.yt2MinEs} minutos y ${F.yt3} por ${F.yt3MinEs} minutos.` },
        { question: "¿Cuánto cuesta editar un video de 10 minutos?", answer: `${F.yt2} por un video terminado de ${F.yt2MinEs} minutos y ${F.yt3} por uno de ${F.yt3MinEs} minutos. Lo que pase de ${F.ytMaxMinutes} minutos se cotiza por escrito antes de empezar.` },
        { question: "¿Un video más largo siempre cuesta más editarlo?", answer: "Normalmente el precio sube con la duración final, pero un video corto con material desordenado puede dar más trabajo que uno largo y limpio. Por eso la cotización se confirma después de que envíes un enlace a un video terminado o unos clips." },
      ],
    },
  },

  // ---------------------------------------------------------------- 2
  {
    id: "youtube-no-views-is-it-editing-guide",
    en: {
      slug: "my-youtube-videos-get-no-views-is-it-the-editing",
      metadataTitle: "YouTube Videos Get No Views?",
      title: "My YouTube videos get no views: is it the editing?",
      description:
        "Sometimes editing is the cause and often it is not. A decision test using YouTube Help: when to fix the edit, and when topic, title or thumbnail is the problem.",
      eyebrow: "Creator guide / Views",
      answer: "Sometimes, but less often than creators fear. Editing is the likely cause when viewers who click leave in the first 30 seconds or at the same dip; the topic, title or thumbnail is the likely cause when almost nobody clicks at all. YouTube Studio shows which one it is, and no editor can promise views.",
      proof: proofShorts,
      sections: [
        {
          heading: "Is it the editing when my YouTube videos get no views?",
          paragraphs: [
            `Check where people leave before you change anything. YouTube's own help page says the audience retention report shows how well moments of your video held viewers, and that the intro figure is the share still watching after the first 30 seconds ([YouTube Help](${YT_RETENTION})). If most viewers leave in that opening, the edit is a real suspect: a slow start, unclear first line or weak sound can all cause it.`,
            `If viewers who do click stay, the edit is probably doing its job and the problem is earlier: nobody is being shown the video, or nobody chooses it. YouTube also states that its recommendation system looks at what viewers watch, what they do not watch and what they search for ([YouTube Help](${YT_FAQ})). Those are signals about the video and its audience, not only its cutting.`,
          ],
        },
        {
          heading: "How do you tell an editing problem from a topic or thumbnail problem?",
          paragraphs: [
            `Use two readings from YouTube Studio. The first is retention, described above. The second is click-through rate: how often viewers watched after seeing the video offered. YouTube notes that this varies by content, audience and where the impression appeared, and that thumbnails always compete with other videos ([YouTube Help](${YT_CTR})). Low clicks point to the topic, title or thumbnail. Good clicks with early exits point to the edit.`,
            "Two cautions. YouTube says the retention report needs a video of at least 60 seconds and at least 100 views, so a brand-new channel may not have enough data yet. And a handful of videos is a small sample; judge across several uploads before deciding anything.",
          ],
          table: {
            caption: "What each reading usually points to",
            headers: ["What you see", "Likely cause", "Where to look first"],
            rows: [
              ["Few people click when the video is shown", "Topic, title or thumbnail", "Rewrite the title and thumbnail so they match the video"],
              ["Many click, most leave in the first 30 seconds", "The opening of the edit", "Cut the slow start, fix the first line and the sound"],
              ["Viewers leave at the same moment each time", "One scene or section", "Review that moment in the retention graph"],
              ["Viewers stay but too few are shown the video", "Topic, audience fit or consistency", "Who is it for, and how often do you publish?"],
            ],
          },
        },
        {
          heading: "What can editing change, and what can it not?",
          paragraphs: [
            "Editing can tighten a slow opening, remove dead air, fix quiet or noisy sound, add captions and match the first seconds to what the title promised. Those are the parts of a video an editor controls, and they can help viewers keep watching once they arrive.",
            "Editing cannot choose a topic people want, write a title they search for, or make a channel with few uploads look active. It also cannot promise a result: Esteban Moreno Media does not guarantee views, subscribers or growth for any video. If a retention graph shows the edit is the problem, an editor is worth hiring; if it does not, spend the money on a clearer topic and thumbnail first. YouTube's own statements on Shorts views are in [YouTube Shorts reach: what YouTube says](/guides/youtube-shorts-reach-what-youtube-says).",
          ],
        },
        {
          heading: "When should you fix it yourself and when should you hire an editor?",
          paragraphs: [
            `The decision boundary is simple. If your retention graph shows early exits and you can see what to cut, try fixing the opening yourself first; it costs nothing. Hire an editor when you can see the problem but not solve it, or when editing eats the hours you need for recording. A finished video of ${F.yt1Min} minutes is ${F.yt1} and ${F.yt2Min} minutes is ${F.yt2}; see the [YouTube editor cost page](/services/how-much-does-a-youtube-editor-cost). If you are still deciding what the channel is, [start a YouTube channel](/services/start-a-youtube-channel-help) is the better first step.`,
          ],
          fold: {
            summary: "A checklist before you blame the edit",
            paragraphs: [
              "Open YouTube Studio, choose Content, select a video and open Analytics. Look at the audience retention report and note the intro figure and any dips. Then compare your last five uploads rather than one.",
              "Write down, for each video, whether the title says what the first 30 seconds deliver. YouTube's guidance is to use titles and thumbnails that accurately represent the content and to avoid misleading ones. A mismatch between promise and opening shows up as early exits even when the cutting is clean.",
            ],
          },
        },
      ],
      faqs: [
        { question: "Why do my YouTube videos get no views?", answer: "Common causes are a topic or title nobody is searching for, a thumbnail that does not earn the click, too few uploads, or an opening that makes viewers leave. YouTube Studio's retention and click-through readings help separate them." },
        { question: "Will a better editor get me more views?", answer: "Not by itself, and no editor can promise views. Editing can improve the opening, sound and pacing, which helps viewers keep watching. It does not choose the topic or write the title." },
        { question: "How do I know if the edit is the problem?", answer: "Look at the audience retention report in YouTube Studio. If many viewers leave in the first 30 seconds or at the same moment each time, the edit is a likely cause. If few viewers click at all, look at the topic, title and thumbnail." },
        { question: "How much does a YouTube edit cost?", answer: `${F.yt1} for a finished video of ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}. Longer videos are quoted in writing before work starts.` },
      ],
    },
    es: {
      slug: "mis-videos-de-youtube-no-tienen-vistas-es-la-edicion",
      metadataTitle: "Mis videos de YouTube sin vistas",
      title: "Mis videos de YouTube no tienen vistas: ¿es la edición?",
      description:
        "A veces la edición es la causa y muchas veces no. Una prueba de decisión con YouTube Help: cuándo arreglar la edición y cuándo el problema es el tema, el título o la miniatura.",
      eyebrow: "Guía para creadores / Vistas",
      answer: "A veces, pero menos de lo que temen los creadores. La edición es la causa probable cuando quienes hacen clic se van en los primeros 30 segundos o en el mismo punto; el tema, el título o la miniatura es la causa probable cuando casi nadie hace clic. YouTube Studio muestra cuál es, y ningún editor puede prometer vistas.",
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Es la edición cuando mis videos de YouTube no tienen vistas?",
          paragraphs: [
            `Mira dónde se va la gente antes de cambiar nada. La ayuda de YouTube explica que el informe de retención de audiencia muestra qué tan bien los momentos de tu video mantuvieron a los espectadores, y que la cifra de introducción es el porcentaje que sigue viendo después de los primeros 30 segundos ([Ayuda de YouTube](${YT_RETENTION})). Si la mayoría se va en esa apertura, la edición es sospechosa: un inicio lento, una primera frase poco clara o mal sonido pueden causarlo.`,
            `Si quienes hacen clic se quedan, la edición probablemente cumple y el problema viene antes: nadie ve el video o nadie lo elige. YouTube también indica que su sistema de recomendación observa qué ven los espectadores, qué no ven y qué buscan ([Ayuda de YouTube](${YT_FAQ})). Son señales sobre el video y su audiencia, no solo sobre el corte.`,
          ],
        },
        {
          heading: "¿Cómo distingues un problema de edición de uno de tema o miniatura?",
          paragraphs: [
            `Usa dos lecturas de YouTube Studio. La primera es la retención, ya descrita. La segunda es el porcentaje de clics: con qué frecuencia vieron el video después de que se les ofreció. YouTube aclara que varía según el contenido, la audiencia y el lugar donde apareció, y que las miniaturas siempre compiten con otros videos ([Ayuda de YouTube](${YT_CTR})). Pocos clics apuntan al tema, el título o la miniatura. Buenos clics con salidas tempranas apuntan a la edición.`,
            "Dos advertencias. YouTube dice que el informe de retención necesita un video de al menos 60 segundos y al menos 100 vistas, así que un canal nuevo puede no tener datos suficientes. Y unos pocos videos son una muestra pequeña; compara varias publicaciones antes de decidir.",
          ],
          table: {
            caption: "Qué suele indicar cada lectura",
            headers: ["Lo que ves", "Causa probable", "Dónde mirar primero"],
            rows: [
              ["Pocas personas hacen clic cuando se muestra el video", "Tema, título o miniatura", "Reescribe el título y la miniatura para que coincidan con el video"],
              ["Muchos hacen clic y la mayoría se va en los primeros 30 segundos", "La apertura de la edición", "Corta el inicio lento y arregla la primera frase y el sonido"],
              ["Los espectadores se van en el mismo momento cada vez", "Una escena o sección", "Revisa ese momento en el gráfico de retención"],
              ["Se quedan, pero se muestra a muy pocos", "Tema, público o constancia", "¿Para quién es y con qué frecuencia publicas?"],
            ],
          },
        },
        {
          heading: "¿Qué puede cambiar la edición y qué no?",
          paragraphs: [
            "La edición puede ajustar una apertura lenta, quitar silencios, arreglar sonido bajo o ruidoso, agregar subtítulos y alinear los primeros segundos con lo que prometió el título. Son las partes del video que controla un editor y pueden ayudar a que los espectadores sigan viendo cuando llegan.",
            "La edición no puede elegir un tema que la gente quiera, escribir un título que busquen ni hacer que un canal con pocas publicaciones parezca activo. Tampoco puede prometer un resultado: Esteban Moreno Media no garantiza vistas, suscriptores ni crecimiento. Si el gráfico de retención muestra que el problema es la edición, vale la pena un editor; si no, invierte primero en un tema y una miniatura más claros.",
          ],
        },
        {
          heading: "¿Cuándo lo arreglas tú y cuándo contratas a un editor?",
          paragraphs: [
            `El límite es simple. Si tu gráfico de retención muestra salidas tempranas y ves qué cortar, intenta arreglar tú la apertura primero; no cuesta nada. Contrata a un editor cuando ves el problema pero no sabes resolverlo, o cuando editar te quita las horas que necesitas para grabar. Un video terminado de ${F.yt1MinEs} minutos cuesta ${F.yt1} y de ${F.yt2MinEs} minutos ${F.yt2}; mira la [página de cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube). Si aún defines de qué trata el canal, [empezar un canal de YouTube](/es/empezar-canal-youtube) es el mejor primer paso.`,
          ],
          fold: {
            summary: "Una lista de revisión antes de culpar a la edición",
            paragraphs: [
              "Abre YouTube Studio, elige Contenido, selecciona un video y abre Analytics. Mira el informe de retención de audiencia y anota la cifra de introducción y los descensos. Luego compara tus últimas cinco publicaciones y no solo una.",
              "Anota, en cada video, si el título dice lo que entregan los primeros 30 segundos. La guía de YouTube es usar títulos y miniaturas que representen con exactitud el contenido y evitar los engañosos. Una diferencia entre la promesa y la apertura se ve como salidas tempranas aunque el corte sea limpio.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Por qué mis videos de YouTube tienen pocas vistas o ninguna?", answer: "Las causas comunes son un tema o título que nadie busca, una miniatura que no gana el clic, pocas publicaciones o una apertura que hace que se vayan. Las lecturas de retención y de clics en YouTube Studio ayudan a separarlas." },
        { question: "¿Un mejor editor me dará más vistas?", answer: "No por sí solo, y ningún editor puede prometer vistas. La edición puede mejorar la apertura, el sonido y el ritmo, lo que ayuda a que sigan viendo. No elige el tema ni escribe el título." },
        { question: "¿Cómo sé si el problema es la edición?", answer: "Mira el informe de retención de audiencia en YouTube Studio. Si muchos se van en los primeros 30 segundos o en el mismo momento cada vez, la edición es una causa probable. Si casi nadie hace clic, revisa el tema, el título y la miniatura." },
        { question: "¿Cuánto cuesta editar un video de YouTube?", answer: `${F.yt1} por un video terminado de ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} y ${F.yt3} por ${F.yt3MinEs}. Los videos más largos se cotizan por escrito antes de empezar.` },
      ],
    },
  },

  // ---------------------------------------------------------------- 3
  {
    id: "video-looks-bad-on-youtube-guide",
    en: {
      slug: "why-does-my-video-look-bad-on-youtube",
      metadataTitle: "Why Your Video Looks Bad on YouTube",
      title: "Why does my video look bad on YouTube?",
      description:
        "Compression, a low-quality original, the viewer's connection and upload settings all change how a video looks on YouTube. What to check, with YouTube Help sources.",
      eyebrow: "Creator guide / Upload quality",
      answer: `Usually one of four things: the file you recorded was low quality, your export settings differ from what YouTube recommends, the viewer's connection or player picked a lower quality, or the file is not the one you meant to upload. YouTube recommends MP4 with H.264 video, and 8 Mbps for a 1080p video at standard frame rates ([YouTube Help](${YT_UPLOAD})).`,
      proof: proofShorts,
      sections: [
        {
          heading: "Why does my video look bad on YouTube when it looked fine on my computer?",
          paragraphs: [
            `YouTube plays each upload back at a quality it chooses for each viewer. Its help page says playback quality changes with the speed of the internet connection, the player and screen size, the quality of the original upload, and the browser ([YouTube Help](${YT_QUALITY})). So a video can look sharp in your editor and soft on a phone with a weak signal.`,
            "Check the quality setting in the player first. On the settings menu, choose a higher resolution manually instead of Auto, and compare. If it looks fine at 1080p but poor in Auto, the cause is the viewer's conditions, not your file. If it looks soft at every setting, look at how you recorded and exported it.",
          ],
        },
        {
          heading: "What export settings does YouTube recommend?",
          paragraphs: [
            `YouTube's recommended upload settings list an MP4 container, H.264 video, AAC-LC audio at 48 kHz, progressive scan, and a frame rate the same as the one you recorded in ([YouTube Help](${YT_UPLOAD})). For 1080p at 24, 25 or 30 frames per second it recommends a video bitrate of 8 Mbps; for 4K at those frame rates it recommends 35 to 45 Mbps. It recommends BT.709 as the color space for standard dynamic range.`,
            "Many editing programs offer a YouTube preset that already follows these values. Use it, and do not export at a lower bitrate to make the file smaller, because heavy compression shows first in fast motion and dark scenes.",
          ],
        },
        {
          heading: "Does the size and shape of the video matter?",
          paragraphs: [
            `Yes. YouTube's default player shape is 16:9, and for that shape it lists resolutions such as 1920x1080 for 1080p and 3840x2160 for 4K ([YouTube Help](${YT_RESOLUTION})). It also says to avoid adding padding or black bars to the file itself, because that stops the player from fitting the video to the viewer's screen.`,
            "A vertical phone clip placed inside a widescreen frame with black sides will look small and soft. Export vertical video as vertical, and widescreen video as 16:9. One more point from YouTube's quality page: if the original was recorded in standard definition, it will not be offered in high definition, so no export setting can add detail that was never recorded.",
          ],
        },
        {
          heading: "Should you fix it yourself or ask an editor?",
          paragraphs: [
            `Fix it yourself when the cause is a setting: choose the YouTube preset, export at the recommended bitrate and keep the original shape. Ask an editor when the footage itself is the problem, such as dim light, shaky shots or unclear sound, or when you cannot tell which setting is wrong. Esteban Moreno Media edits and exports a one-off video from ${F.from}; see [small edits for creators](/services/small-edits-for-creators), and the [phone recording guide](/guides/record-video-with-iphone-for-professional-editing) for better source footage.`,
          ],
          fold: {
            summary: "A quick test to find the cause",
            paragraphs: [
              "Upload the same video as Unlisted and wait until YouTube finishes processing before judging it. Open it on a laptop, then on a phone, and set quality manually to the highest option each time.",
              "If the laptop looks sharp and the phone does not, the cause is probably the connection or the screen. If both look soft, compare your original file with the uploaded video. If the original is already soft, the fix is in how it was recorded, not in the upload.",
            ],
          },
        },
      ],
      faqs: [
        { question: "Why does my 1080p video look bad on YouTube?", answer: "Common causes are a low export bitrate, a soft original recording, padding added to the file, or a viewer connection that makes the player choose a lower quality. Compare the original file with the uploaded video and set the player quality manually." },
        { question: "What bitrate should I export for YouTube?", answer: "For 1080p at 24, 25 or 30 frames per second, YouTube's recommended video bitrate for standard dynamic range uploads is 8 Mbps. For 4K at those frame rates it is 35 to 45 Mbps." },
        { question: "Does YouTube lower the quality of my video?", answer: "YouTube changes the playback quality for each viewer based on their connection, screen, browser and the quality of the original upload." },
        { question: "Why does my video look blurry right after I upload it?", answer: "Check the quality setting in the player first: it may be on a lower option than your upload. If a setting you expected is missing, compare your file with YouTube's upload recommendations before changing anything." },
      ],
    },
    es: {
      slug: "por-que-mi-video-se-ve-mal-en-youtube",
      metadataTitle: "Por qué tu video se ve mal en YouTube",
      title: "¿Por qué mi video se ve mal en YouTube?",
      description:
        "La compresión, un original de baja calidad, la conexión del espectador y los ajustes de subida cambian cómo se ve un video en YouTube. Qué revisar, con fuentes de la Ayuda de YouTube.",
      eyebrow: "Guía para creadores / Calidad de subida",
      answer: `Casi siempre es una de cuatro cosas: el archivo grabado tenía poca calidad, tu exportación difiere de lo que recomienda YouTube, la conexión o el reproductor del espectador eligió una calidad menor, o YouTube aún procesa la subida. YouTube recomienda MP4 con video H.264 y 8 Mbps para un video de 1080p con velocidades de cuadros estándar ([Ayuda de YouTube](${YT_UPLOAD})).`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Por qué mi video se ve mal en YouTube si se veía bien en mi computadora?",
          paragraphs: [
            `YouTube reproduce cada subida con la calidad que elige para cada espectador. Su página de ayuda dice que la calidad de reproducción cambia con la velocidad de la conexión, el reproductor y el tamaño de pantalla, la calidad del video original subido y el navegador ([Ayuda de YouTube](${YT_QUALITY})). Por eso un video puede verse nítido en tu editor y suave en un teléfono con poca señal.`,
            "Revisa primero la configuración de calidad del reproductor. En el menú de ajustes, elige manualmente una resolución más alta en lugar de Automática y compara. Si se ve bien en 1080p pero mal en Automática, la causa son las condiciones del espectador, no tu archivo. Si se ve suave en todas las opciones, revisa cómo lo grabaste y exportaste.",
          ],
        },
        {
          heading: "¿Qué ajustes de exportación recomienda YouTube?",
          paragraphs: [
            `Los ajustes de subida recomendados por YouTube indican un contenedor MP4, video H.264, audio AAC-LC a 48 kHz, barrido progresivo y la misma velocidad de cuadros con la que grabaste ([Ayuda de YouTube](${YT_UPLOAD})). Para 1080p a 24, 25 o 30 cuadros por segundo recomienda una tasa de bits de video de 8 Mbps; para 4K a esas velocidades, de 35 a 45 Mbps. Recomienda BT.709 como espacio de color para rango dinámico estándar.`,
            "Muchos programas de edición ofrecen un ajuste preestablecido para YouTube que ya sigue estos valores. Úsalo, y no exportes con menos tasa de bits para que el archivo pese menos, porque la compresión fuerte se nota primero en el movimiento rápido y en las escenas oscuras.",
          ],
        },
        {
          heading: "¿Importan el tamaño y la forma del video?",
          paragraphs: [
            `Sí. La forma predeterminada del reproductor de YouTube es 16:9, y para esa forma lista resoluciones como 1920x1080 para 1080p y 3840x2160 para 4K ([Ayuda de YouTube](${YT_RESOLUTION})). También indica evitar agregar márgenes o barras negras al propio archivo, porque eso impide que el reproductor ajuste el video a la pantalla del espectador.`,
            "Un clip vertical del teléfono dentro de un cuadro horizontal con lados negros se verá pequeño y suave. Exporta el video vertical como vertical y el horizontal como 16:9. Otro dato de la página de calidad de YouTube: si el original se grabó en definición estándar, no se ofrecerá en alta definición, así que ningún ajuste de exportación agrega detalle que nunca se grabó.",
          ],
        },
        {
          heading: "¿Lo arreglas tú o se lo pides a un editor?",
          paragraphs: [
            `Arréglalo tú cuando la causa sea un ajuste: elige el preajuste de YouTube, exporta con la tasa de bits recomendada y conserva la forma original. Pide ayuda a un editor cuando el problema sea el material, como poca luz, tomas movidas o sonido poco claro, o cuando no sepas qué ajuste falla. Esteban Moreno Media edita y exporta un video suelto desde ${F.from}; mira la [cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube) y la [guía para grabar con el teléfono](/es/guias/grabar-video-con-iphone-para-edicion-profesional) para mejorar el material de origen.`,
          ],
          fold: {
            summary: "Una prueba rápida para encontrar la causa",
            paragraphs: [
              "Sube el mismo video como No listado y revísalo antes de juzgarlo. Ábrelo en una laptop y luego en un teléfono, y fija la calidad manualmente en la opción más alta cada vez.",
              "Si en la laptop se ve nítido y en el teléfono no, la causa probablemente es la conexión o la pantalla. Si en ambos se ve suave, compara tu archivo original con el video subido. Si el original ya es suave, la solución está en cómo se grabó, no en la subida.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Por qué mi video de 1080p se ve mal en YouTube?", answer: "Las causas comunes son una tasa de bits de exportación baja, una grabación original suave, márgenes agregados al archivo o una conexión del espectador que hace que el reproductor elija menor calidad. Compara el archivo original con el video subido y fija la calidad del reproductor manualmente." },
        { question: "¿Qué tasa de bits debo exportar para YouTube?", answer: "Para 1080p a 24, 25 o 30 cuadros por segundo, la tasa de bits de video recomendada por YouTube para subidas de rango dinámico estándar es 8 Mbps. Para 4K a esas velocidades es de 35 a 45 Mbps." },
        { question: "¿YouTube baja la calidad de mi video?", answer: "YouTube cambia la calidad de reproducción para cada espectador según su conexión, su pantalla, su navegador y la calidad del original subido." },
        { question: "¿Por qué mi video se ve borroso justo después de subirlo?", answer: "Revisa primero la calidad en el reproductor: puede estar en una opción más baja que tu archivo. Si falta una opción que esperabas, compara tu archivo con las recomendaciones de subida de YouTube antes de cambiar algo." },
      ],
    },
  },

  // ---------------------------------------------------------------- 4
  {
    id: "captions-for-instagram-video-guide",
    en: {
      slug: "how-to-add-captions-to-a-video-for-instagram",
      metadataTitle: "Add Captions to an Instagram Video",
      title: "How to add captions or subtitles to a video for Instagram",
      description:
        "Two ways to caption an Instagram video: let the app generate them, or burn them into the file. When each works, how to check them, and what subtitles cost.",
      eyebrow: "Creator guide / Captions",
      answer: `Add captions in the app you edit with, or have them burned into the video file, then read every word before posting because automatic captions make mistakes. Captions that are part of the picture show everywhere the video goes. Esteban Moreno Media adds bilingual subtitles to a short video of up to ${F.subShortSeconds} seconds for ${F.sub}.`,
      proof: proofCaptions,
      sections: [
        {
          heading: "How do you add captions to a video for Instagram?",
          paragraphs: [
            "There are two routes. The first is automatic captions inside an editing app or inside Instagram itself, where the tool listens to the audio and writes the words for you. The second is burned-in captions: you or an editor place the text on the picture and export the video, so the words are part of the file. Which options your app offers changes over time, so check its current menu rather than a screenshot from a tutorial.",
            "Whichever route you use, the steps after it are the same. Play the whole video with the sound off, correct every misheard word, and confirm the captions stay in the middle of the frame, away from the buttons and the account name that Instagram places over a Reel.",
          ],
        },
        {
          heading: "Should you use automatic captions or burned-in captions?",
          paragraphs: [
            "Automatic captions are fast and free, and they suit a quick post where a few errors are acceptable. Burned-in captions take more work, but you control the font, color, size and timing, and they stay the same wherever the file is posted, which matters when you reuse one video on several platforms.",
            "Neither route removes the need to proofread. Names, places, prices and Spanish words are where automatic captions most often go wrong, and a wrong price in a caption is worse than no caption. If your video mixes English and Spanish, check each language switch by ear.",
          ],
          bullets: [
            "Automatic: quick, editable in the app, errors likely on names and numbers",
            "Burned-in: full control of look and timing, same on every platform",
            "Either way: read it with the sound off before you post",
          ],
        },
        {
          heading: "What should captions look like on a Reel?",
          paragraphs: [
            `Use a heavy sans-serif in white with a dark outline or card, two short lines at most, in the central safe area. The style, placement and highlighting choices are covered in the [Instagram Reel caption styles guide](/guides/best-caption-styles-for-instagram-reels), with a worked example. The short version is to highlight only the word that matters and to keep each line on screen long enough to read it once.`,
            "Check the result on a phone at arm's length, not on the editing screen. If you have to squint, make the type heavier or the card darker.",
          ],
        },
        {
          heading: "When is it worth paying for subtitles?",
          paragraphs: [
            `Do it yourself when you post occasionally and one language is enough. Pay for it when you publish often, need English and Spanish versions, or want burned-in captions without spending an evening on timing. Esteban Moreno Media adds subtitles for ${F.sub} per short video of up to ${F.subShortSeconds} seconds; longer videos are ${F.subPerMin} per minute with a ${F.subMin} minimum. Details are on the [bilingual subtitling service](/services/bilingual-video-subtitling-service) page, and a full edit with captions is from ${F.from} on [small edits for creators](/services/small-edits-for-creators).`,
          ],
          fold: {
            summary: "A proofreading checklist for captions",
            paragraphs: [
              "Watch once with the sound off and read only the captions: do they make sense on their own. Watch again with the sound on and follow along: does each line appear when it is said, and does any word differ from what was spoken.",
              "Then check four things that automatic tools often miss: proper names, numbers and prices, words in the second language, and punctuation that changes meaning. Fix them in the caption editor before exporting, since changing text after export means exporting again.",
            ],
          },
        },
      ],
      faqs: [
        { question: "How do I add subtitles to a video for Instagram?", answer: "Use automatic captions in your editing app or Instagram and correct them, or burn the text into the video before you upload. Always read every word with the sound off before posting." },
        { question: "Are automatic captions accurate enough to post?", answer: "They are a rough draft. Proofread names, numbers, prices and any second language before publishing." },
        { question: "What is the difference between captions and burned-in subtitles?", answer: "Automatic captions are generated and displayed by an app. Burned-in subtitles are part of the video picture, so they look the same on every platform." },
        { question: "How much do subtitles cost?", answer: `${F.sub} per short video of up to ${F.subShortSeconds} seconds from Esteban Moreno Media, or ${F.subPerMin} per minute for longer videos with a ${F.subMin} minimum.` },
      ],
    },
    es: {
      slug: "como-poner-subtitulos-a-un-video-de-instagram",
      metadataTitle: "Subtítulos para un video de Instagram",
      title: "Cómo poner subtítulos a un video de Instagram",
      description:
        "Dos formas de subtitular un video de Instagram: que la app los genere o grabarlos en el archivo. Cuándo sirve cada una, cómo revisarlos y cuánto cuestan los subtítulos.",
      eyebrow: "Guía para creadores / Subtítulos",
      answer: `Agrega los subtítulos en la app con la que editas, o grábalos dentro del archivo de video, y lee cada palabra antes de publicar porque los subtítulos automáticos se equivocan. Los subtítulos que son parte de la imagen se ven en todas partes a donde va el video. Esteban Moreno Media agrega subtítulos bilingües a un video corto de hasta ${F.subShortSeconds} segundos: ${F.sub}.`,
      proof: proofCaptionsEs,
      sections: [
        {
          heading: "¿Cómo se ponen subtítulos a un video de Instagram?",
          paragraphs: [
            "Hay dos caminos. El primero son los subtítulos automáticos dentro de una app de edición o de la propia Instagram, donde la herramienta escucha el audio y escribe las palabras por ti. El segundo son los subtítulos grabados en la imagen: tú o un editor colocan el texto sobre el video y lo exportan, así que las palabras son parte del archivo. Las opciones de cada app cambian con el tiempo, así que revisa su menú actual en lugar de una captura de un tutorial.",
            "Uses el camino que uses, los pasos siguientes son los mismos. Reproduce todo el video sin sonido, corrige cada palabra mal entendida y confirma que los subtítulos queden en el centro del cuadro, lejos de los botones y del nombre de la cuenta que Instagram coloca sobre un Reel.",
          ],
        },
        {
          heading: "¿Conviene usar subtítulos automáticos o grabados en el video?",
          paragraphs: [
            "Los subtítulos automáticos son rápidos y gratis, y sirven para una publicación ligera donde unos errores son aceptables. Los grabados en el video dan más trabajo, pero controlas la fuente, el color, el tamaño y el tiempo, y se mantienen iguales en cualquier lugar donde publiques el archivo, lo que importa cuando reutilizas un video en varias plataformas.",
            "Ninguna opción elimina la necesidad de revisar. Los nombres, los lugares, los precios y las palabras en español son donde los subtítulos automáticos fallan más, y un precio equivocado en un subtítulo es peor que no tener subtítulo. Si tu video mezcla inglés y español, revisa de oído cada cambio de idioma.",
          ],
          bullets: [
            "Automáticos: rápidos, editables en la app, con errores probables en nombres y números",
            "Grabados en el video: control total del aspecto y el tiempo, iguales en toda plataforma",
            "En ambos casos: léelos sin sonido antes de publicar",
          ],
        },
        {
          heading: "¿Cómo deben verse los subtítulos en un Reel?",
          paragraphs: [
            `Usa una tipografía sans-serif gruesa en blanco con contorno o fondo oscuro, dos líneas cortas como máximo, en el área segura central. El estilo, la posición y el resaltado están explicados en la [guía de estilos de subtítulos para Reels](/es/guias/mejores-estilos-de-subtitulos-para-reels), con un ejemplo. En resumen, resalta solo la palabra que importa y deja cada línea en pantalla el tiempo suficiente para leerla una vez.`,
            "Revisa el resultado en un teléfono a la distancia del brazo, no en la pantalla de edición. Si tienes que entrecerrar los ojos, usa una letra más gruesa o un fondo más oscuro.",
          ],
        },
        {
          heading: "¿Cuándo vale la pena pagar por los subtítulos?",
          paragraphs: [
            `Hazlo tú cuando publicas de vez en cuando y un solo idioma basta. Paga cuando publicas seguido, necesitas versiones en inglés y español o quieres subtítulos grabados sin pasar una noche ajustando tiempos. Esteban Moreno Media agrega subtítulos a un video corto de hasta ${F.subShortSeconds} segundos a ${F.sub}; los videos más largos cuestan ${F.subPerMin} por minuto con un mínimo de ${F.subMin}. Los detalles están en la página del [servicio de subtitulado bilingüe](/es/servicio-de-subtitulado-bilingue-de-video).`,
          ],
          fold: {
            summary: "Una lista para revisar los subtítulos",
            paragraphs: [
              "Mira el video una vez sin sonido y lee solo los subtítulos: ¿se entienden por sí solos? Míralo otra vez con sonido y sigue el texto: ¿cada línea aparece cuando se dice y alguna palabra difiere de lo hablado?",
              "Luego revisa cuatro cosas que las herramientas automáticas suelen pasar por alto: nombres propios, números y precios, palabras del segundo idioma y puntuación que cambia el sentido. Corrígelas en el editor de subtítulos antes de exportar, porque cambiar el texto después obliga a exportar de nuevo.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Cómo pongo subtítulos a un video para Instagram?", answer: "Usa los subtítulos automáticos de tu app de edición o de Instagram y corrígelos, o graba el texto en el video antes de subirlo. Lee siempre cada palabra sin sonido antes de publicar." },
        { question: "¿Los subtítulos automáticos son lo bastante exactos para publicar?", answer: "Son un borrador. Revisa nombres, números, precios y cualquier segundo idioma antes de publicar." },
        { question: "¿Cuál es la diferencia entre subtítulos automáticos y grabados en el video?", answer: "Los automáticos los genera y muestra una app. Los grabados en el video son parte de la imagen, así que se ven igual en cada plataforma." },
        { question: "¿Cuánto cuestan los subtítulos?", answer: `Con Esteban Moreno Media, ${F.sub} para un video corto de hasta ${F.subShortSeconds} segundos, o ${F.subPerMin} por minuto en videos más largos con un mínimo de ${F.subMin}.` },
      ],
    },
  },

  // ---------------------------------------------------------------- 5
  {
    id: "record-conference-presentation-guide",
    en: {
      slug: "how-to-record-a-conference-presentation",
      metadataTitle: "How to Record a Conference Talk",
      title: "How to record a conference presentation",
      description:
        "Get permission, capture clean sound first, and keep the slides and speaker both usable. A practical guide to recording a conference talk, and when to hire a crew.",
      eyebrow: "Creator guide / Events",
      answer: `Ask the organizer for permission first, then protect the sound before anything else: a recorder or microphone close to the speaker matters more than a better camera. For your own talk, a phone on a tripod plus a separate audio recording is enough to start. For a recap of a whole event, see [conference recap video](/services/conference-recap-video).`,
      proof: proofShorts,
      sections: [
        {
          heading: "How do you record a conference presentation?",
          paragraphs: [
            "Start by asking the organizer whether recording is allowed and where you may stand or place a tripod. Many events have rules about recording, and a speaker's slides or other people's faces may carry their own permissions. Get the answer in writing if you plan to publish the recording.",
            "On the day, place the camera at the back or side, where it cannot block anyone, and zoom to include the speaker and the screen if you can. Start recording before the talk begins and stop after the questions, so you do not miss the first sentence. Keep a charger plugged in and leave plenty of free space on the phone or card.",
          ],
        },
        {
          heading: "Why does sound matter more than the camera?",
          paragraphs: [
            "A camera at the back of a room records the room: echo, chairs, coughs and the speaker's voice at a distance. Viewers forgive a plain picture much sooner than a voice they cannot follow, and sound is also the hardest thing to repair afterward. Use a small recorder or a clip-on microphone on the speaker, and ask the event's sound crew whether you can take a feed from the mixing desk.",
            "Record a short test before the talk and listen to it with headphones. Even a phone placed on the lectern or table closer to the speaker will sound clearer than the camera at the back, and you can line the two recordings up when you edit.",
          ],
        },
        {
          heading: "What should you do with the slides?",
          paragraphs: [
            "Slides are easy to lose in a recording: a camera far away shows a glowing blur, and a screen recording alone loses the speaker. Ask the speaker or organizer for the slide file, then show the real slides in the edit beside or after the speaker's shot. If you cannot get the file, take a few close photographs of the screen at key moments.",
            "Check the rights as well. A speaker owns their talk, and a slide may include images from someone else. If the recording will be published, confirm that the speaker agrees and that any music or third-party images in the slides are allowed to be shown online.",
          ],
        },
        {
          heading: "When should you record it yourself and when should you hire a crew?",
          paragraphs: [
            `Record it yourself when it is your own talk, the audience is small, and a clean archive is the goal. Hire a crew when you are the organizer, there are several speakers or rooms, or the footage will be used to promote the next event. Esteban Moreno Media publishes filming rates of ${F.half} for a half day and ${F.full} for a full day, with editing quoted by project; the [conference recap video page](/services/conference-recap-video) explains the service. A single recorded talk that needs cleaning up can go through [small edits for creators](/services/small-edits-for-creators).`,
          ],
          fold: {
            summary: "A one-page recording plan",
            paragraphs: [
              "Before the day: written permission, the room layout, the talk time, the slide file and a charged battery. Bring a tripod, an audio recorder or microphone, headphones and a spare memory card.",
              "During the talk: one wide shot that stays on, one audio recording near the speaker, and a photo of the screen when a key slide appears. After: copy every file to two places the same day and keep the originals untouched, so an editor works from the real recording.",
            ],
          },
        },
      ],
      faqs: [
        { question: "Can I record a conference presentation?", answer: "Only with permission. Ask the organizer, and the speaker if the recording will be published, before the event." },
        { question: "What is the best way to record a conference talk?", answer: "Use a camera or phone on a tripod for the picture and a separate recorder or microphone near the speaker for the sound. Start before the talk and stop after the questions." },
        { question: "How do I record the slides too?", answer: "Ask the speaker for the slide file and show it in the edit beside the speaker's shot, or take close photographs of the screen at key moments." },
        { question: "How much does filming a conference cost?", answer: `Esteban Moreno Media publishes filming at ${F.half} for a half day and ${F.full} for a full day. Editing is quoted by project in writing before work starts.` },
      ],
    },
    es: {
      slug: "como-grabar-una-presentacion-en-una-conferencia",
      metadataTitle: "Cómo grabar una charla en conferencia",
      title: "Cómo grabar una presentación en una conferencia",
      description:
        "Pide permiso, cuida el sonido primero y deja usables tanto las diapositivas como al orador. Una guía práctica para grabar una charla y saber cuándo contratar un equipo.",
      eyebrow: "Guía para creadores / Eventos",
      answer: `Pide permiso al organizador primero y luego protege el sonido antes que nada: una grabadora o un micrófono cerca del orador importa más que una cámara mejor. Para tu propia charla, un teléfono en un trípode y una grabación de audio aparte bastan para empezar. Para un resumen de todo el evento, mira el [video resumen de conferencias](/es/video-resumen-de-conferencias).`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Cómo se graba una presentación en una conferencia?",
          paragraphs: [
            "Empieza preguntando al organizador si se puede grabar y dónde puedes pararte o poner un trípode. Muchos eventos tienen reglas sobre grabar, y las diapositivas del orador o las caras de otras personas pueden tener sus propios permisos. Pide la respuesta por escrito si piensas publicar la grabación.",
            "El día del evento, coloca la cámara atrás o al lado, donde no estorbe a nadie, y acerca la imagen para incluir al orador y la pantalla si puedes. Empieza a grabar antes de que comience la charla y detente después de las preguntas, para no perder la primera frase. Deja el cargador conectado y mucho espacio libre en el teléfono o la tarjeta.",
          ],
        },
        {
          heading: "¿Por qué el sonido importa más que la cámara?",
          paragraphs: [
            "Una cámara al fondo de una sala graba la sala: eco, sillas, tos y la voz del orador a distancia. Los espectadores perdonan una imagen sencilla mucho antes que una voz que no pueden seguir, y el sonido también es lo más difícil de reparar después. Usa una grabadora pequeña o un micrófono de solapa en el orador, y pregunta al equipo de sonido del evento si puedes tomar una señal de la consola.",
            "Graba una prueba corta antes de la charla y escúchala con audífonos. Incluso un teléfono puesto sobre el atril o la mesa, más cerca del orador, sonará más claro que la cámara del fondo, y puedes alinear las dos grabaciones al editar.",
          ],
        },
        {
          heading: "¿Qué haces con las diapositivas?",
          paragraphs: [
            "Las diapositivas se pierden fácil en una grabación: una cámara lejana muestra una mancha luminosa, y una grabación de pantalla sola pierde al orador. Pide el archivo de las diapositivas al orador o al organizador y muéstralas reales en la edición junto a la toma del orador o después de ella. Si no consigues el archivo, toma unas fotos de cerca de la pantalla en los momentos clave.",
            "Revisa también los derechos. El orador es dueño de su charla, y una diapositiva puede incluir imágenes de otra persona. Si la grabación se va a publicar, confirma que el orador está de acuerdo y que la música o las imágenes de terceros en las diapositivas se pueden mostrar en línea.",
          ],
        },
        {
          heading: "¿Cuándo la grabas tú y cuándo contratas un equipo?",
          paragraphs: [
            `Grábala tú cuando sea tu propia charla, el público sea pequeño y la meta sea un archivo limpio. Contrata un equipo cuando eres el organizador, hay varios oradores o salas, o el material servirá para promocionar el próximo evento. Esteban Moreno Media publica tarifas de filmación de ${F.half} por medio día y ${F.full} por día completo, con la edición cotizada por proyecto; la página de [video resumen de conferencias](/es/video-resumen-de-conferencias) explica el servicio.`,
          ],
          fold: {
            summary: "Un plan de grabación de una página",
            paragraphs: [
              "Antes del día: permiso por escrito, el plano de la sala, la hora de la charla, el archivo de las diapositivas y una batería cargada. Lleva trípode, grabadora de audio o micrófono, audífonos y una tarjeta de memoria de repuesto.",
              "Durante la charla: una toma amplia que no se mueva, una grabación de audio cerca del orador y una foto de la pantalla cuando aparezca una diapositiva clave. Después: copia cada archivo a dos lugares el mismo día y deja los originales intactos, para que el editor trabaje con la grabación real.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Puedo grabar una presentación en una conferencia?", answer: "Solo con permiso. Pregunta al organizador, y al orador si la grabación se va a publicar, antes del evento." },
        { question: "¿Cuál es la mejor forma de grabar una charla?", answer: "Usa una cámara o un teléfono en un trípode para la imagen y una grabadora o un micrófono aparte cerca del orador para el sonido. Empieza antes de la charla y detente después de las preguntas." },
        { question: "¿Cómo grabo también las diapositivas?", answer: "Pide el archivo al orador y muéstralo en la edición junto a la toma del orador, o toma fotos de cerca de la pantalla en los momentos clave." },
        { question: "¿Cuánto cuesta filmar una conferencia?", answer: `Esteban Moreno Media publica la filmación en ${F.half} por medio día y ${F.full} por día completo. La edición se cotiza por proyecto y por escrito antes de empezar.` },
      ],
    },
  },

  // ---------------------------------------------------------------- 6
  {
    id: "pull-clips-from-long-video-guide",
    en: {
      slug: "how-to-pull-clips-from-a-long-video",
      metadataTitle: "How to Pull Clips From a Long Video",
      title: "How to pull short clips from a long video",
      description:
        "A creator's method for finding the best 30-60 seconds in a long video, cutting them cleanly and captioning them, plus when it is worth paying someone to do it.",
      eyebrow: "Creator guide / Clips",
      answer: `Watch the long video once with a notepad, mark the moments that make sense on their own in under a minute, cut each one at a natural start and end, and caption it. Free tools can do the cutting. Hand it to an editor when you have more long videos than hours; Esteban Moreno Media edits a short clip from ${F.from}.`,
      proof: proofShorts,
      sections: [
        {
          heading: "How do you pull short clips from a long video?",
          paragraphs: [
            "Work in four steps. Watch or listen to the long video once and note the time of every moment that holds together without the rest: a clear answer, a story, a surprising fact, a strong opinion. Cut each moment from the full file, starting a half second before the first word and ending just after the last. Reframe it for vertical if it will go to Reels, Shorts or TikTok. Add captions.",
            "Free editing apps and the editing tools built into your phone can do all four steps. The slow part is not the cutting, it is choosing, so spend your time there. A clip that needs the viewer to have watched the previous ten minutes is not a clip.",
          ],
        },
        {
          heading: "Which moments make good clips?",
          paragraphs: [
            "Look for a moment with a beginning, a point and an ending, even a short one. It should open with something that makes sense on its own, such as a question or a direct statement, because a viewer has no context. Cut out the filler words and the pauses at the start, and end on the point instead of letting it fade.",
            "Avoid clips that depend on something shown earlier, jokes that need the setup, and anything where the speaker refers to this or that without saying what. If a moment is good but starts mid-thought, a caption or a short title card can supply the missing context in one line.",
          ],
          bullets: [
            "A complete answer to one question",
            "A story with a clear ending",
            "A strong opinion stated in one or two sentences",
            "A moment where the speaker is clearly looking and speaking to the viewer",
          ],
        },
        {
          heading: "Do you need to reframe and caption each clip?",
          paragraphs: [
            `Yes, in most cases. A horizontal talking video cut straight into a vertical feed leaves the speaker small or cropped out, so reframe so the face sits in the middle of the vertical frame. Captions let a viewer follow with the sound off; see [how to add captions for Instagram](/guides/how-to-add-captions-to-a-video-for-instagram) and the [caption styles guide](/guides/best-caption-styles-for-instagram-reels). The wider method for a business is in [how to repurpose long-form video into Reels](/guides/how-to-repurpose-long-form-video-into-reels).`,
          ],
        },
        {
          heading: "When is it worth paying someone to cut your clips?",
          paragraphs: [
            `Cut them yourself when you have one long video a month and enjoy it. Hire an editor when you publish long videos or a podcast every week and the clips never get made. Esteban Moreno Media edits a short vertical clip from ${F.from}, with one round of changes included, or weekly at ${F.week1} for 1 video, ${F.week2} for 2 or ${F.week3} for 3, with a ${F.weeklyMinWeeks}-week minimum. A long recording with an audio and video file is a good fit for [podcast video editing](/services/podcast-video-editing); a single video can start with [small edits for creators](/services/small-edits-for-creators).`,
          ],
          fold: {
            summary: "A simple note-taking template for finding clips",
            paragraphs: [
              "Make three columns in a notes app or sheet: the time, the first words, and why it works. Add a fourth column for the caption line. Aim to mark more moments than you need, then keep the best ones.",
              "Send the list with the original file to an editor, or work down it yourself. Either way, a written list of times saves a second viewing of the whole video.",
            ],
          },
        },
      ],
      faqs: [
        { question: "How do I get clips from a long video?", answer: "Watch it once, note the times of moments that make sense alone, cut each one at a natural start and end, reframe for vertical and add captions." },
        { question: "Can I do it for free?", answer: "Yes. Free editing apps and your phone's editor can cut, reframe and caption. The time goes into choosing the right moments." },
        { question: "How long should a clip be?", answer: "As long as the point needs. Many clips are well under a minute, but a clear complete idea matters more than hitting a number." },
        { question: "How much does it cost to have clips edited?", answer: `From ${F.from} per short clip, or weekly at ${F.week1} for 1 video, ${F.week2} for 2 or ${F.week3} for 3, with a ${F.weeklyMinWeeks}-week minimum.` },
      ],
    },
    es: {
      slug: "como-sacar-clips-de-un-video-largo",
      metadataTitle: "Cómo sacar clips de un video largo",
      title: "Cómo sacar clips cortos de un video largo",
      description:
        "Un método para creadores: encontrar los mejores 30 a 60 segundos de un video largo, cortarlos bien y subtitularlos, y cuándo vale la pena pagar a alguien que lo haga.",
      eyebrow: "Guía para creadores / Clips",
      answer: `Mira el video largo una vez con una libreta, marca los momentos que se entienden solos en menos de un minuto, corta cada uno en un inicio y un final naturales y ponle subtítulos. Las herramientas gratuitas pueden hacer el corte. Pásalo a un editor cuando tengas más videos largos que horas; Esteban Moreno Media edita un clip corto desde ${F.from}.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Cómo se sacan clips cortos de un video largo?",
          paragraphs: [
            "Trabaja en cuatro pasos. Mira o escucha el video largo una vez y anota la hora de cada momento que se sostiene sin el resto: una respuesta clara, una historia, un dato sorprendente, una opinión firme. Corta cada momento del archivo completo, empezando medio segundo antes de la primera palabra y terminando justo después de la última. Reencuádralo en vertical si va a Reels, Shorts o TikTok. Agrega subtítulos.",
            "Las apps de edición gratuitas y las herramientas del teléfono pueden hacer los cuatro pasos. Lo lento no es cortar, es elegir, así que dedica tu tiempo a eso. Un clip que necesita que el espectador haya visto los diez minutos anteriores no es un clip.",
          ],
        },
        {
          heading: "¿Qué momentos funcionan como clips?",
          paragraphs: [
            "Busca un momento con inicio, idea y final, aunque sea corto. Debe abrir con algo que se entienda solo, como una pregunta o una afirmación directa, porque el espectador no tiene contexto. Quita las muletillas y las pausas del inicio, y termina en la idea en lugar de dejar que se apague.",
            "Evita los clips que dependen de algo mostrado antes, los chistes que necesitan su preparación y todo lo que diga esto o aquello sin explicar a qué se refiere. Si un momento es bueno pero empieza a media idea, un subtítulo o una tarjeta de título corta puede dar el contexto en una línea.",
          ],
          bullets: [
            "Una respuesta completa a una pregunta",
            "Una historia con un final claro",
            "Una opinión firme dicha en una o dos frases",
            "Un momento en que la persona mira y habla claramente al espectador",
          ],
        },
        {
          heading: "¿Hay que reencuadrar y subtitular cada clip?",
          paragraphs: [
            `Sí, casi siempre. Un video horizontal de una persona hablando, cortado tal cual para un feed vertical, deja al orador pequeño o recortado; reencuádralo para que la cara quede al centro del cuadro vertical. Los subtítulos permiten seguirlo sin sonido; mira [cómo poner subtítulos a un video de Instagram](/es/guias/como-poner-subtitulos-a-un-video-de-instagram) y la [guía de estilos de subtítulos](/es/guias/mejores-estilos-de-subtitulos-para-reels). El método más amplio para un negocio está en [cómo reutilizar video largo en Reels](/es/guias/como-reutilizar-video-largo-en-reels).`,
          ],
        },
        {
          heading: "¿Cuándo vale la pena pagar a alguien para cortar tus clips?",
          paragraphs: [
            `Córtalos tú cuando tengas un video largo al mes y te guste hacerlo. Contrata a un editor cuando publicas videos largos o un pódcast cada semana y los clips nunca se hacen. Esteban Moreno Media edita un clip vertical corto desde ${F.from}, con una ronda de cambios incluida, o semanal a ${F.week1} por 1 video, ${F.week2} por 2 o ${F.week3} por 3, con un mínimo de ${F.weeklyMinWeeks} semanas. Una grabación larga con audio y video encaja con la [edición de pódcast en video](/es/edicion-podcast-video).`,
          ],
          fold: {
            summary: "Una plantilla sencilla de notas para encontrar clips",
            paragraphs: [
              "Haz tres columnas en una app de notas o una hoja: la hora, las primeras palabras y por qué funciona. Agrega una cuarta columna para la línea del subtítulo. Marca más momentos de los que necesitas y luego quédate con los mejores.",
              "Envía la lista con el archivo original a un editor, o avanza tú por ella. De cualquier forma, una lista escrita de horas evita volver a ver todo el video.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Cómo saco clips de un video largo?", answer: "Míralo una vez, anota las horas de los momentos que se entienden solos, corta cada uno en un inicio y un final naturales, reencuádralo en vertical y agrega subtítulos." },
        { question: "¿Se puede hacer gratis?", answer: "Sí. Las apps de edición gratuitas y el editor de tu teléfono pueden cortar, reencuadrar y subtitular. El tiempo se va en elegir los momentos correctos." },
        { question: "¿Qué duración debe tener un clip?", answer: "Lo que necesite la idea. Muchos clips duran bastante menos de un minuto, pero una idea completa y clara importa más que llegar a un número." },
        { question: "¿Cuánto cuesta que me editen clips?", answer: `Desde ${F.from} por clip corto, o semanal a ${F.week1} por 1 video, ${F.week2} por 2 o ${F.week3} por 3, con un mínimo de ${F.weeklyMinWeeks} semanas.` },
      ],
    },
  },

  // ---------------------------------------------------------------- 7
  {
    id: "scholarship-application-video-guide",
    en: {
      slug: "how-to-make-a-video-for-a-scholarship-application",
      metadataTitle: "Video for a Scholarship Application",
      title: "How to make a video for a scholarship application",
      description:
        "Read the rules, say one clear thing, record clean sound and keep it short. A student guide to a scholarship video, and what an editor can and cannot do for you.",
      eyebrow: "Student guide / Scholarship video",
      answer: `Follow the scholarship's instructions exactly, say one clear thing about who you are and why you are applying, and record it with clear sound and plain lighting. The story and the words must be yours. An editor can cut, caption and tidy the footage you film; Esteban Moreno Media edits a short video from ${F.from}.`,
      proof: proofShorts,
      sections: [
        {
          heading: "How do you make a video for a scholarship application?",
          paragraphs: [
            "Start with the instructions, because they decide everything else: the maximum length, the file type, whether you may use music or captions, and whether the video must be one take. Write down each rule before you record. A strong video that breaks a rule can be set aside, so treat the rules as part of the work.",
            "Then plan one idea. A short opening line that says who you are, one or two specific things you have done or want to do, and a closing line about why this scholarship matters to you is enough. Say it in your own words and rehearse until you can talk to the camera without reading. Do not invent achievements; a true, modest story is easier to say and easier to believe.",
          ],
        },
        {
          heading: "How do you record it so it looks and sounds clear?",
          paragraphs: [
            "Use the phone you have. Prop it at eye level against a stack of books or on a tripod, film in landscape or portrait as the instructions require, and sit facing a window so the light falls on your face instead of behind you. Choose a quiet room and a plain background.",
            "Sound is the part that most often goes wrong, so record a ten-second test and listen with headphones before the real take. If the voice is faint or echoes, move closer to the phone or to a smaller room. Do two or three full takes and choose the calmest one; a natural, slightly imperfect take is better than a stiff perfect one.",
          ],
        },
        {
          heading: "What can an editor do for a scholarship video, and what can it not?",
          paragraphs: [
            `An editor can trim the pauses, balance the sound, add captions, place your name and the school on screen, and export the file in the format the scholarship asks for. An editor does not write your answers, speak for you, choose your story or promise that you will win. A scholarship decision belongs to the committee, and the editing cannot change it. Esteban Moreno Media edits what you film, in English, Spanish or both, and the ideas and the footage stay yours; see [small edits for creators](/services/small-edits-for-creators) for how a school project is handled.`,
          ],
        },
        {
          heading: "Should you edit it yourself or pay for an edit?",
          paragraphs: [
            `Edit it yourself if the rules ask for a single unedited take, or if a few trims are all it needs; your phone can do that. Pay for an edit when you want clean cuts, captions in two languages or a polished export and do not have the time to learn the tools. A short video is from ${F.from} with one round of changes included, and subtitles alone are ${F.sub} for up to ${F.subShortSeconds} seconds. Check the scholarship's own rules on editing before you send anything to anyone.`,
          ],
          fold: {
            summary: "A checklist before you submit",
            paragraphs: [
              "Confirm the length, file type, size limit and deadline. Watch the final file from start to finish on a phone, with sound on and then off. Make sure your name is spelled correctly if it appears on screen.",
              "Check that you have the right to use any music or images in the video, or remove them. Keep a copy of the original recording and the submitted file, and note the date and the way you submitted it.",
            ],
          },
        },
      ],
      faqs: [
        { question: "How long should a scholarship application video be?", answer: "Follow the length limit in the scholarship's instructions. If none is given, keep it short and focused on one clear idea." },
        { question: "Can someone edit my scholarship video?", answer: "Only if the rules allow edited videos. An editor can trim, balance sound, add captions and export. The story and the words must be yours." },
        { question: "Can an editor guarantee I win the scholarship?", answer: "No. The decision belongs to the committee, and no editing service can promise a result." },
        { question: "How much does a short video edit cost?", answer: `From ${F.from} for one short video with one round of changes included, and ${F.sub} for subtitles on a video of up to ${F.subShortSeconds} seconds.` },
      ],
    },
    es: {
      slug: "como-hacer-un-video-para-una-beca",
      metadataTitle: "Video de presentación para una beca",
      title: "Cómo hacer un video de presentación para una beca",
      description:
        "Lee las reglas, di una sola idea clara, graba con buen sonido y mantenlo corto. Una guía para estudiantes sobre el video de una beca y lo que un editor puede y no puede hacer.",
      eyebrow: "Guía para estudiantes / Video para una beca",
      answer: `Sigue exactamente las instrucciones de la beca, di una sola idea clara sobre quién eres y por qué te postulas, y grábalo con sonido claro y luz sencilla. La historia y las palabras deben ser tuyas. Un editor puede cortar, subtitular y ordenar lo que tú filmas; Esteban Moreno Media edita un video corto desde ${F.from}.`,
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Cómo se hace un video de presentación para una beca?",
          paragraphs: [
            "Empieza por las instrucciones, porque deciden todo lo demás: la duración máxima, el tipo de archivo, si puedes usar música o subtítulos y si el video debe ser una sola toma. Anota cada regla antes de grabar. Un video excelente que rompe una regla puede quedar descartado, así que trata las reglas como parte del trabajo.",
            "Luego planea una sola idea. Una frase inicial que diga quién eres, una o dos cosas concretas que has hecho o quieres hacer y una frase final sobre por qué esta beca te importa es suficiente. Dilo con tus palabras y ensáyalo hasta poder hablarle a la cámara sin leer. No inventes logros; una historia verdadera y modesta es más fácil de decir y de creer.",
          ],
        },
        {
          heading: "¿Cómo lo grabas para que se vea y se oiga claro?",
          paragraphs: [
            "Usa el teléfono que tienes. Apóyalo a la altura de los ojos contra una pila de libros o en un trípode, graba en horizontal o vertical según pidan las instrucciones y siéntate frente a una ventana para que la luz caiga sobre tu cara y no detrás de ti. Elige un cuarto tranquilo y un fondo sencillo.",
            "El sonido es lo que más falla, así que graba una prueba de diez segundos y escúchala con audífonos antes de la toma real. Si la voz suena débil o con eco, acércate al teléfono o usa un cuarto más pequeño. Haz dos o tres tomas completas y elige la más tranquila; una toma natural y algo imperfecta es mejor que una rígida y perfecta.",
          ],
        },
        {
          heading: "¿Qué puede hacer un editor por un video de beca y qué no?",
          paragraphs: [
            `Un editor puede recortar las pausas, equilibrar el sonido, agregar subtítulos, poner tu nombre y la escuela en pantalla y exportar el archivo en el formato que pide la beca. Un editor no escribe tus respuestas, no habla por ti, no elige tu historia ni promete que ganarás. La decisión de una beca le corresponde al comité y la edición no puede cambiarla. Esteban Moreno Media edita lo que tú filmas, en inglés, español o ambos, y las ideas y el material siguen siendo tuyos. Los precios publicados están en la [página de cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube).`,
          ],
        },
        {
          heading: "¿Lo editas tú o pagas por una edición?",
          paragraphs: [
            `Edítalo tú si las reglas piden una sola toma sin editar, o si solo necesita unos recortes; tu teléfono puede hacerlo. Paga una edición cuando quieras cortes limpios, subtítulos en dos idiomas o una exportación pulida y no tengas tiempo de aprender las herramientas. Un video corto cuesta desde ${F.from} con una ronda de cambios incluida, y los subtítulos solos cuestan ${F.sub} hasta ${F.subShortSeconds} segundos. Revisa las reglas de la beca sobre la edición antes de enviar algo a alguien.`,
          ],
          fold: {
            summary: "Una lista para revisar antes de enviar",
            paragraphs: [
              "Confirma la duración, el tipo de archivo, el límite de tamaño y la fecha límite. Mira el archivo final de principio a fin en un teléfono, con sonido y sin sonido. Verifica que tu nombre esté bien escrito si aparece en pantalla.",
              "Comprueba que tienes derecho a usar la música o las imágenes del video, o quítalas. Guarda una copia de la grabación original y del archivo enviado, y anota la fecha y la forma en que lo enviaste.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Cuánto debe durar el video de una solicitud de beca?", answer: "Sigue el límite de duración de las instrucciones de la beca. Si no hay ninguno, hazlo corto y centrado en una idea clara." },
        { question: "¿Alguien puede editar mi video para una beca?", answer: "Solo si las reglas permiten videos editados. Un editor puede recortar, equilibrar el sonido, agregar subtítulos y exportar. La historia y las palabras deben ser tuyas." },
        { question: "¿Un editor puede garantizar que gane la beca?", answer: "No. La decisión es del comité y ningún servicio de edición puede prometer un resultado." },
        { question: "¿Cuánto cuesta editar un video corto?", answer: `Desde ${F.from} por un video corto con una ronda de cambios incluida, y ${F.sub} por subtítulos en un video de hasta ${F.subShortSeconds} segundos.` },
      ],
    },
  },

  // ---------------------------------------------------------------- 8
  {
    id: "camera-for-beginner-youtuber-guide",
    en: {
      slug: "what-camera-for-a-beginner-youtuber",
      metadataTitle: "Best Camera for a Beginner YouTuber",
      title: "What camera should a beginner YouTuber use?",
      description:
        "Start with the phone you already own, fix sound and light first, and buy a camera only when you can name what the phone cannot do. An honest beginner guide.",
      eyebrow: "Creator guide / Gear",
      answer: "Start with the phone you already have. Spend your first money on sound and light, not on a camera, and buy a camera only when you can name something your phone cannot do. Most beginner problems come from audio, lighting and keeping the shot steady, not from the camera body.",
      proof: proofShorts,
      sections: [
        {
          heading: "What camera should a beginner YouTuber use?",
          paragraphs: [
            "The one in your pocket. A recent phone records sharp video in good light, shoots in the 16:9 shape YouTube plays by default, and lets you start this week instead of after a purchase. YouTube's own recommendation for the file you upload is a standard MP4, which a phone produces without extra gear.",
            "A dedicated camera brings real advantages later: interchangeable lenses, better performance in dim rooms, longer recording and controls you can set by hand. Those matter once you know your style and keep running into the same limit. Until then, a more expensive camera mostly gives you more settings to learn.",
          ],
        },
        {
          heading: "What should you buy before a camera?",
          paragraphs: [
            "Three things, usually in this order. First, a way to record clear sound: a small clip-on or USB microphone, or a separate recorder, placed close to your mouth. Second, light: a window in front of you or one inexpensive lamp, so your face is brighter than the background. Third, a tripod or a stand that keeps the phone steady at eye level.",
            "These cost far less than a camera and change the result more. Viewers tend to forgive a plain picture sooner than a voice that is hard to hear, and an editor can brighten or crop a picture more easily than rescue unclear sound.",
          ],
          bullets: [
            "A microphone close to your mouth, tested with headphones",
            "A window or one lamp in front of you",
            "A tripod or stand at eye level",
            "A lens cleaned before every session",
          ],
        },
        {
          heading: "How do you film with your phone so the footage is easy to edit?",
          paragraphs: [
            `Film horizontally for YouTube, keep the phone still, and leave a second of quiet before and after each take. Turn on the grid, lock exposure if your phone allows it, and record at a frame rate you keep the same for the whole project. The [phone recording guide](/guides/record-video-with-iphone-for-professional-editing) lists the settings and habits that make clips easy to edit, and the [footage preparation guide](/guides/prepare-footage-for-video-editing) covers how to hand them over.`,
            "Do a one-minute test, import it to your computer and watch it on a larger screen before you commit to a whole video.",
          ],
        },
        {
          heading: "When should you buy a camera, and when should you hire an editor instead?",
          paragraphs: [
            `Buy a camera when you can finish this sentence: my phone cannot do X, and X is hurting my videos. Low light, a zoom range or hours of continuous recording are real examples. If the real limit is your time, hire help instead. Esteban Moreno Media edits a YouTube video of ${F.yt1Min} minutes for ${F.yt1} and ${F.yt2Min} minutes for ${F.yt2}; the prices are on the [YouTube editor cost page](/services/how-much-does-a-youtube-editor-cost), and if you are still deciding how to begin, see [start a YouTube channel](/services/start-a-youtube-channel-help).`,
          ],
          fold: {
            summary: "A starter setup checklist",
            paragraphs: [
              "Phone with the lens wiped and enough free storage. Tripod or stand. A microphone you have tested. One light source in front of you. A quiet room at the hours you record. A charger within reach.",
              "Record two minutes, watch them on a laptop and note one thing to fix. Change only that thing for the next test. Small, repeated improvements teach you more about what you need than a long gear list does.",
            ],
          },
        },
      ],
      faqs: [
        { question: "What is the best camera for a beginner YouTuber?", answer: "The phone you already own, with a microphone, a light source and a tripod added as needed. Buy a camera only for a specific limit your phone has." },
        { question: "Do I need a 4K camera to start on YouTube?", answer: "No. Clear sound, good light and a steady shot matter more at the start. YouTube accepts 1080p and 4K uploads alike." },
        { question: "Should I buy a microphone or a camera first?", answer: "A microphone, in most cases. Unclear sound is harder to repair in editing than a plain picture." },
        { question: "How much does editing a YouTube video cost?", answer: `${F.yt1} for a finished video of ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}.` },
      ],
    },
    es: {
      slug: "que-camara-para-youtuber-principiante",
      metadataTitle: "Cámara para youtuber principiante",
      title: "¿Qué cámara debe usar un youtuber principiante?",
      description:
        "Empieza con el teléfono que ya tienes, arregla primero el sonido y la luz, y compra una cámara solo cuando puedas decir qué no puede hacer el teléfono. Una guía honesta.",
      eyebrow: "Guía para creadores / Equipo",
      answer: "Empieza con el teléfono que ya tienes. Gasta tu primer dinero en sonido y luz, no en una cámara, y compra una cámara solo cuando puedas nombrar algo que tu teléfono no puede hacer. La mayoría de los problemas de un principiante vienen del audio, la iluminación y de mantener la toma estable, no del cuerpo de la cámara.",
      proof: proofShortsEs,
      sections: [
        {
          heading: "¿Qué cámara debe usar un youtuber principiante?",
          paragraphs: [
            "La que llevas en el bolsillo. Un teléfono reciente graba video nítido con buena luz, graba en la forma 16:9 que YouTube reproduce por defecto y te deja empezar esta semana en lugar de después de una compra. La recomendación de YouTube para el archivo que subes es un MP4 estándar, algo que un teléfono produce sin equipo extra.",
            "Una cámara dedicada trae ventajas reales más adelante: lentes intercambiables, mejor rendimiento en cuartos con poca luz, grabación más larga y controles manuales. Eso importa cuando ya conoces tu estilo y chocas siempre con el mismo límite. Hasta entonces, una cámara más cara casi siempre te da más ajustes que aprender.",
          ],
        },
        {
          heading: "¿Qué conviene comprar antes de una cámara?",
          paragraphs: [
            "Tres cosas, normalmente en este orden. Primero, una forma de grabar sonido claro: un micrófono pequeño de solapa o USB, o una grabadora aparte, cerca de tu boca. Segundo, luz: una ventana frente a ti o una lámpara económica, para que tu cara quede más iluminada que el fondo. Tercero, un trípode o soporte que mantenga el teléfono estable a la altura de los ojos.",
            "Cuestan mucho menos que una cámara y cambian más el resultado. Los espectadores suelen perdonar una imagen sencilla antes que una voz difícil de oír, y un editor puede aclarar o recortar una imagen con más facilidad que rescatar un sonido poco claro.",
          ],
          bullets: [
            "Un micrófono cerca de tu boca, probado con audífonos",
            "Una ventana o una lámpara frente a ti",
            "Un trípode o soporte a la altura de los ojos",
            "El lente limpio antes de cada sesión",
          ],
        },
        {
          heading: "¿Cómo grabas con el teléfono para que el material sea fácil de editar?",
          paragraphs: [
            `Graba en horizontal para YouTube, mantén el teléfono quieto y deja un segundo de silencio antes y después de cada toma. Activa la cuadrícula, bloquea la exposición si tu teléfono lo permite y graba con la misma velocidad de cuadros durante todo el proyecto. La [guía para grabar con el teléfono](/es/guias/grabar-video-con-iphone-para-edicion-profesional) lista los ajustes y hábitos que facilitan la edición, y la [guía para preparar el material](/es/guias/preparar-material-para-edicion-de-video) explica cómo entregarlo.`,
            "Haz una prueba de un minuto, impórtala a tu computadora y mírala en una pantalla grande antes de comprometerte con un video completo.",
          ],
        },
        {
          heading: "¿Cuándo comprar una cámara y cuándo contratar a un editor?",
          paragraphs: [
            `Compra una cámara cuando puedas terminar esta frase: mi teléfono no puede hacer X, y X perjudica mis videos. La poca luz, el rango de zoom o horas de grabación continua son ejemplos reales. Si el límite real es tu tiempo, contrata ayuda. Esteban Moreno Media edita un video de YouTube de ${F.yt1MinEs} minutos por ${F.yt1} y de ${F.yt2MinEs} minutos por ${F.yt2}; los precios están en la [página de cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube), y si aún decides cómo empezar, mira [empezar un canal de YouTube](/es/empezar-canal-youtube).`,
          ],
          fold: {
            summary: "Una lista para tu equipo inicial",
            paragraphs: [
              "Teléfono con el lente limpio y suficiente almacenamiento libre. Trípode o soporte. Un micrófono que ya probaste. Una fuente de luz frente a ti. Un cuarto tranquilo en las horas en que grabas. Un cargador a la mano.",
              "Graba dos minutos, míralos en una laptop y anota una cosa por mejorar. Cambia solo eso para la siguiente prueba. Pequeñas mejoras repetidas te enseñan más sobre lo que necesitas que una lista larga de equipo.",
            ],
          },
        },
      ],
      faqs: [
        { question: "¿Cuál es la mejor cámara para un youtuber principiante?", answer: "El teléfono que ya tienes, con un micrófono, una fuente de luz y un trípode según haga falta. Compra una cámara solo para un límite concreto de tu teléfono." },
        { question: "¿Necesito una cámara 4K para empezar en YouTube?", answer: "No. El sonido claro, la buena luz y una toma estable importan más al comienzo. YouTube acepta subidas de 1080p y de 4K." },
        { question: "¿Compro primero un micrófono o una cámara?", answer: "Un micrófono, en la mayoría de los casos. El sonido poco claro es más difícil de reparar al editar que una imagen sencilla." },
        { question: "¿Cuánto cuesta editar un video de YouTube?", answer: `${F.yt1} por un video terminado de ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} y ${F.yt3} por ${F.yt3MinEs}.` },
      ],
    },
  },
];
