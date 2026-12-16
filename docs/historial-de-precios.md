# Historial de precios y productos de Esteban Moreno Media

Este archivo guarda **cada cambio de precio o de producto** del sitio: cuánto era, cuánto es, cuándo cambió y por qué. La entrada más nueva va arriba.

- Todos los precios del sitio salen de un solo archivo, `lib/pricing.ts`. Este historial empieza el 2026-09-16, el día en que se creó ese archivo. Lo de antes no está aquí.
- La tabla completa, una fila por cada cifra que cambió, está en [historial-de-precios.csv](historial-de-precios.csv). Se abre en Excel o Google Sheets.
- "Por qué" sale de la descripción del PR de ese día. Cuando el PR no lo dice, aquí dice "motivo no registrado". No se inventa ninguno.
- "Nuevo" es un precio o producto que se agregó, "Quitado" uno que se eliminó, y "antes → ahora" un cambio.
- "Condiciones y estado" son horas, cantidades, minutos, multiplicadores o si un precio ya está confirmado. No son dólares.
- Algunas cifras aparecen en varios grupos (por ejemplo, el medio día de filmación también alimenta la calculadora). Cada lugar se anota por separado.

## Cómo se mantiene al día

Cada vez que alguien cambia un precio o agrega o quita un producto en `lib/pricing.ts`, tiene que correr:

```bash
PRECIO_MOTIVO="Por qué cambió, en una frase" PRECIO_PR=1234 pnpm precios:registrar
```

Eso agrega las filas al CSV y una entrada nueva arriba de este archivo, con la fecha de hoy. `PRECIO_PR` es opcional: si todavía no hay número de PR, la entrada dice "PR por anotar".

La prueba `app/__tests__/price-history.test.ts` falla si un precio de `lib/pricing.ts` no coincide con este historial. Así ningún cambio de precio se publica sin quedar anotado.

## Resumen al 2026-12-14

- **51 grupos** en el archivo de precios hoy (productos y sus condiciones), con **347 cifras** en total. Un grupo más, "Filmación por hora", se quitó el 2026-11-26 cuando la filmación pasó a medio día y día completo.
- **36 días con cambios** registrados, del 2026-09-16 al 2026-12-13.
- **87 cifras cambiaron de valor** (83 de ellas en dólares), **357 se agregaron** y **10 se quitaron**.

## Páginas nuevas que solo muestran precios que ya existían

Estos PRs del 2026-12-14 pusieron precios en páginas nuevas, pero no cambiaron ninguna cifra de `lib/pricing.ts`, así que no tienen entrada abajo: #1018 (anuncios con IA para pequeños negocios), #1032 (precios en cada pieza del portafolio), #1033 (plan mensual en la página de inicio), #1037 (guía de costo de video de producto con IA), #1039 (precios en la página Sobre Esteban) y #1044 (videos con IA para creadores).

## Historial

<!-- nuevas-entradas: pnpm precios:registrar las agrega aquí, la más nueva arriba -->

### 2026-12-15 · [#1066](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1066)

**Por qué:** Gonzalo rechazó el paquete de podcast de $299 (16 dic 2026: 'Como va a valer un paquete de podcast 299'); queda oculto, se cotiza a medida hasta que el dueño fije un precio.

- Quitado: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · podcastEpisodeClips (era US$299)

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Quitado: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · podcastEpisodeMinutes (era 60)

### 2026-12-13 · [#1016](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1016)

**Por qué:** Curso de contenido con IA, todavía en lista de espera. Precio al lanzamiento.

- Nuevo: Curso de contenido con IA · precio: US$10

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Curso de contenido con IA · status: waitlist

### 2026-12-13 · [#1012](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1012)

**Por qué:** Oferta nueva pedida por el dueño: contenido instantáneo para eventos. Los precios no se muestran en la página (dice "precio por confirmar") hasta que Esteban los confirme.

- Nuevo: Contenido instantáneo para eventos · tiers · completo · precio: US$949
- Nuevo: Contenido instantáneo para eventos · tiers · esencial · precio: US$589
- Nuevo: Contenido instantáneo para eventos · tiers · premium · precio: US$1,390

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Contenido instantáneo para eventos · pricesConfirmed: false
- Nuevo: Contenido instantáneo para eventos · tiers · completo · horas: 5
- Nuevo: Contenido instantáneo para eventos · tiers · completo · sameNightReels: 4
- Nuevo: Contenido instantáneo para eventos · tiers · esencial · horas: 3
- Nuevo: Contenido instantáneo para eventos · tiers · esencial · sameNightReels: 2
- Nuevo: Contenido instantáneo para eventos · tiers · premium · horas: 8
- Nuevo: Contenido instantáneo para eventos · tiers · premium · sameNightReels: 6

### 2026-12-13 · [#1010](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1010)

**Por qué:** Nota de voz del dueño del 2026-12-13: filmar sin editar no debe costar más que un paquete de fiesta editado por las mismas horas, y los paquetes de fiesta estaban muy baratos.

- Celebraciones y fiestas · light: US$599 → US$699
- Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationEightHour: US$999 → US$1,099
- Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationSixHour: US$799 → US$899
- Grabación con equipo (solo, 2 personas, multicámara) · solo · hora extra: US$150 → US$120
- Grabación con equipo (solo, 2 personas, multicámara) · solo · día completo: US$1,100 → US$1,000
- Grabación con equipo (solo, 2 personas, multicámara) · solo · medio día: US$650 → US$500
- Grabación con equipo (solo, 2 personas, multicámara) · solo · monto mínimo: US$650 → US$500
- Filmación sola (medio día, día completo, hora extra) · hora extra: US$150 → US$120
- Filmación sola (medio día, día completo, hora extra) · día completo: US$1,100 → US$1,000
- Filmación sola (medio día, día completo, hora extra) · medio día: US$650 → US$500
- Grabación en sitio · desde: US$650 → US$500
- Rangos de la calculadora de presupuesto · on-location · máximo: US$1,100 → US$1,000
- Rangos de la calculadora de presupuesto · on-location · mínimo: US$650 → US$500
- Filmación sin editar · hora extra: US$150 → US$120
- Filmación sin editar · día completo: US$1,100 → US$1,000
- Filmación sin editar · medio día: US$650 → US$500

### 2026-12-13 · [#1006](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1006)

**Por qué:** Instrucción del dueño: los precios de dron deben quedar por debajo de la competencia.

- Sesiones de dron · cinematic · precio: US$749 → US$699
- Sesiones de dron · standard · precio: US$449 → US$429
- Sesiones de dron · starter · precio: US$249 → US$229
- Bienes raíces: extra de fotos con dron · precio: US$99 → US$75

### 2026-12-13 · [#1005](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1005)

**Por qué:** Sesiones de dron por niveles, por debajo del mercado, decididas por el dueño el 2026-12-13.

- Nuevo: Sesiones de dron · cinematic · precio: US$749
- Nuevo: Sesiones de dron · standard · precio: US$449
- Nuevo: Sesiones de dron · starter · precio: US$249

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Sesiones de dron · cinematic · flightMinutes: 120
- Nuevo: Sesiones de dron · cinematic · photos: 25
- Nuevo: Sesiones de dron · standard · flightMinutes: 60
- Nuevo: Sesiones de dron · standard · photos: 20
- Nuevo: Sesiones de dron · starter · flightMinutes: 30
- Nuevo: Sesiones de dron · starter · photos: 10

### 2026-12-13 · [#1003](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1003)

**Por qué:** Investigación de competidores; decidido por el dueño el 2026-12-13. Regla: quedar por debajo del competidor mientras Esteban gane unos 75 dólares por hora en trabajo para personas y 100 en trabajo para negocios.

- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · boatListingMinimum: US$400
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · boatListingPerFoot: US$15
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationEightHour: US$999
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationSixHour: US$799
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · dateHoldBelow: US$1,000
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · dateHoldDeposit: US$100
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · podcastEpisodeClips: US$299
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · productPhotoEach: US$35
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · productVideoClip: US$85
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · realEstateAgentIntro: US$49
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · realEstateVerticalCut: US$79
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · reelPackTen: US$849
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · sameDayHighlightReel: US$349
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · smallWedding: US$599
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · yachtPartyLight: US$549

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationEightHourReels: 4
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · celebrationSixHourReels: 3
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · podcastEpisodeMinutes: 60
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · productPhotoMinimum: 10
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · smallWeddingHours: 2
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · yachtPartyLightHours: 2
- Nuevo: Ofertas frente a la competencia (fiestas, bodas pequeñas, yate, extras) · yachtPartyLightReels: 2

### 2026-12-13 · [#1002](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1002)

**Por qué:** Catálogo de competidores (70 filas); decidido por el dueño el 2026-12-13. La celebración ligera incluye 2 Reels y todo el material crudo, y hay un menú de extras por debajo de la competencia.

- Grabación con equipo (solo, 2 personas, multicámara) · solo · día completo: US$900 → US$1,100
- Grabación con equipo (solo, 2 personas, multicámara) · solo · medio día: US$500 → US$650
- Grabación con equipo (solo, 2 personas, multicámara) · solo · monto mínimo: US$500 → US$650
- Filmación sola (medio día, día completo, hora extra) · día completo: US$900 → US$1,100
- Filmación sola (medio día, día completo, hora extra) · medio día: US$500 → US$650
- Grabación en sitio · desde: US$500 → US$650
- Nuevo: Extras en sitio · extraReelsThree: US$250
- Nuevo: Extras en sitio · secondCamera: US$200
- Rangos de la calculadora de presupuesto · on-location · máximo: US$900 → US$1,100
- Rangos de la calculadora de presupuesto · on-location · mínimo: US$500 → US$650
- Filmación sin editar · día completo: US$900 → US$1,100
- Filmación sin editar · medio día: US$500 → US$650

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Celebraciones y fiestas · lightRawFilesHours: 48
- Nuevo: Celebraciones y fiestas · lightReels: 2

### 2026-12-13 · [#1001](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/1001)

**Por qué:** Decisión del dueño del 2026-12-13: paquete ligero de celebración, para que la línea de fiestas diga "desde".

- Nuevo: Celebraciones y fiestas · light: US$599

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Celebraciones y fiestas · lightHours: 4

### 2026-12-08 · [#990](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/990)

**Por qué:** Decisión del dueño del 2026-12-08: tarifa de viaje por millas desde Fort Lauderdale (hasta 40 millas incluido).

- Nuevo: Tarifa de viaje por millas · quotedFrom · tarifa: US$200
- Nuevo: Tarifa de viaje por millas · tiers[far] · tarifa: US$150
- Nuevo: Tarifa de viaje por millas · tiers[farthest] · tarifa: US$200
- Nuevo: Tarifa de viaje por millas · tiers[included] · tarifa: US$0
- Nuevo: Tarifa de viaje por millas · tiers[near] · tarifa: US$75

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Tarifa de viaje por millas · tiers[far] · maxMiles: 100
- Nuevo: Tarifa de viaje por millas · tiers[included] · maxMiles: 40
- Nuevo: Tarifa de viaje por millas · tiers[near] · maxMiles: 60

### 2026-12-03 · [#905](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/905)

**Por qué:** El video largo de YouTube del catálogo usa la misma escalera por duración que el sitio.

- Nuevo: Planes de asistentes de IA · sessionFirstUsd: US$150
- Coaching de IA · starterUsd: US$500 → US$150

### 2026-12-03 · [#904](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/904)

**Por qué:** Consolidación del 2026-12-03 (gerente de cuenta, desde el catálogo completo): los rangos de la calculadora ya no contradicen los productos, y se publicaron precios nuevos que el PR marca como pendientes de Esteban.

- Nuevo: Precios dictados el 2026-12-03 (retratos, sitio web, SEO local) · aiPhotoEnhancement · perPhotoFrom: US$15
- Nuevo: Precios dictados el 2026-12-03 (retratos, sitio web, SEO local) · conversionWebsiteFrom: US$3,500
- Nuevo: Precios dictados el 2026-12-03 (retratos, sitio web, SEO local) · localSeoFromPerMonth: US$600
- Nuevo: Precios dictados el 2026-12-03 (retratos, sitio web, SEO local) · portraitFrom: US$250
- Rangos de la calculadora de presupuesto · ecommerce · máximo: US$775 → US$500
- Rangos de la calculadora de presupuesto · ecommerce · mínimo: US$400 → US$250
- Rangos de la calculadora de presupuesto · realestate · máximo: US$1,075 → US$750
- Rangos de la calculadora de presupuesto · realestate · mínimo: US$575 → US$350
- Rangos de la calculadora de presupuesto · youtube · mínimo: US$450 → US$250
- Nuevo: YouTube por duración · [0] · precio: US$250
- Nuevo: YouTube por duración · [1] · precio: US$450
- Nuevo: YouTube por duración · [2] · precio: US$650

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Precios dictados el 2026-12-03 (retratos, sitio web, SEO local) · aiPhotoEnhancement · minimumPhotos: 10
- Nuevo: YouTube por duración · [0] · maxMinutes: 5
- Nuevo: YouTube por duración · [0] · minMinutes: 2
- Nuevo: YouTube por duración · [1] · maxMinutes: 10
- Nuevo: YouTube por duración · [1] · minMinutes: 5
- Nuevo: YouTube por duración · [2] · maxMinutes: 15
- Nuevo: YouTube por duración · [2] · minMinutes: 10

### 2026-12-03 · [#901](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/901)

**Por qué:** Páginas de coaching de IA con la sesión en vivo que ya se cotizaba (por hora, mínimo 2 horas, sesión de inicio).

- Nuevo: Asistentes de IA · data · precio: US$3,000
- Nuevo: Asistentes de IA · email · precio: US$1,500
- Nuevo: Asistentes de IA · paid-ads · precio: US$2,400
- Nuevo: Asistentes de IA · product-research · precio: US$2,000
- Nuevo: Asistentes de IA · sales-crm · precio: US$2,400
- Nuevo: Asistentes de IA · seo-geo · precio: US$1,800
- Nuevo: Asistentes de IA · social-media · precio: US$1,800
- Nuevo: Planes de asistentes de IA · carePerMonth: US$450
- Nuevo: Planes de asistentes de IA · careSupportPerMonth: US$900
- Nuevo: Planes de asistentes de IA · crmPerMonth: US$297
- Nuevo: Planes de asistentes de IA · sessionPerHour: US$250
- Nuevo: Coaching de IA · perHour: US$250
- Nuevo: Coaching de IA · starterUsd: US$500

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Planes de asistentes de IA · sessionMinimumHours: 2
- Nuevo: Planes de asistentes de IA · stackingMinCount: 3
- Nuevo: Planes de asistentes de IA · stackingPercent: 10
- Nuevo: Planes de asistentes de IA · warrantyDays: 30
- Nuevo: Coaching de IA · groupQuoted: true
- Nuevo: Coaching de IA · horas mínimas: 2

### 2026-12-03 · [#898](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/898)

**Por qué:** Planes mensuales de redes y sus extras, marcados como confirmados por instrucción del gerente de cuenta el 2026-12-02. El PR dice que Esteban no había respondido.

- Nuevo: Extras de los planes mensuales · ad-management · precio: US$150
- Nuevo: Extras de los planes mensuales · extra-platform · precio: US$0
- Nuevo: Extras de los planes mensuales · extra-revision-round · precio: US$50
- Nuevo: Extras de los planes mensuales · follow-up-boss-basic · precio: US$400
- Nuevo: Extras de los planes mensuales · follow-up-boss-full · precio: US$750
- Nuevo: Extras de los planes mensuales · inbox-management · precio: US$400
- Nuevo: Extras de los planes mensuales · long-youtube-video · precio: US$250
- Nuevo: Extras de los planes mensuales · market-update-twice-monthly · precio: US$200
- Nuevo: Extras de los planes mensuales · seller-email-weekly · precio: US$200
- Nuevo: Piso por hora de los planes mensuales · precio: US$40
- Nuevo: Condiciones de los planes mensuales · discoveryCallUsd: US$0
- Nuevo: Planes mensuales de redes sociales · weFilm · overlapsFloor: US$1,600
- Nuevo: Planes mensuales de redes sociales · weFilm · precio: US$1,600
- Nuevo: Planes mensuales de redes sociales · youFilm · overlapsFloor: US$950
- Nuevo: Planes mensuales de redes sociales · youFilm · precio: US$1,000

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Extras de los planes mensuales · ad-management · billing: month
- Nuevo: Extras de los planes mensuales · ad-management · horas: 3
- Nuevo: Extras de los planes mensuales · ad-management · status: confirmed
- Nuevo: Extras de los planes mensuales · extra-platform · billing: month
- Nuevo: Extras de los planes mensuales · extra-platform · horas: 0
- Nuevo: Extras de los planes mensuales · extra-platform · status: confirmed
- Nuevo: Extras de los planes mensuales · extra-revision-round · billing: each
- Nuevo: Extras de los planes mensuales · extra-revision-round · horas: 1
- Nuevo: Extras de los planes mensuales · extra-revision-round · status: confirmed
- Nuevo: Extras de los planes mensuales · follow-up-boss-basic · billing: once
- Nuevo: Extras de los planes mensuales · follow-up-boss-basic · horas: 5
- Nuevo: Extras de los planes mensuales · follow-up-boss-basic · status: confirmed
- Nuevo: Extras de los planes mensuales · follow-up-boss-full · billing: once
- Nuevo: Extras de los planes mensuales · follow-up-boss-full · horas: 11
- Nuevo: Extras de los planes mensuales · follow-up-boss-full · status: confirmed
- Nuevo: Extras de los planes mensuales · inbox-management · billing: month
- Nuevo: Extras de los planes mensuales · inbox-management · horas: 8
- Nuevo: Extras de los planes mensuales · inbox-management · status: confirmed
- Nuevo: Extras de los planes mensuales · long-youtube-video · billing: each
- Nuevo: Extras de los planes mensuales · long-youtube-video · horas: 4
- Nuevo: Extras de los planes mensuales · long-youtube-video · status: confirmed
- Nuevo: Extras de los planes mensuales · market-update-twice-monthly · billing: month
- Nuevo: Extras de los planes mensuales · market-update-twice-monthly · horas: 3
- Nuevo: Extras de los planes mensuales · market-update-twice-monthly · status: confirmed
- Nuevo: Extras de los planes mensuales · seller-email-weekly · billing: month
- Nuevo: Extras de los planes mensuales · seller-email-weekly · horas: 3
- Nuevo: Extras de los planes mensuales · seller-email-weekly · status: confirmed
- Nuevo: Condiciones de los planes mensuales · cancelNoticeDays: 30
- Nuevo: Condiciones de los planes mensuales · depositPercentOfFirstMonth: 50
- Nuevo: Condiciones de los planes mensuales · discoveryCallMinutes: 20
- Nuevo: Condiciones de los planes mensuales · includedRevisionRounds: 1
- Nuevo: Condiciones de los planes mensuales · kickoffCallMinutes: 30
- Nuevo: Condiciones de los planes mensuales · monthlyCallMinutes: 20
- Nuevo: Condiciones de los planes mensuales · replyWithinBusinessDays: 1
- Nuevo: Condiciones de los planes mensuales · reportEveryDays: 30
- Nuevo: Condiciones de los planes mensuales · startMonths: 3
- Nuevo: Planes mensuales de redes sociales · weFilm · filmingSessionHours: 4
- Nuevo: Planes mensuales de redes sociales · weFilm · desde: true
- Nuevo: Planes mensuales de redes sociales · weFilm · horas: 29
- Nuevo: Planes mensuales de redes sociales · weFilm · platforms: 7
- Nuevo: Planes mensuales de redes sociales · weFilm · status: confirmed
- Nuevo: Planes mensuales de redes sociales · weFilm · unit: month
- Nuevo: Planes mensuales de redes sociales · youFilm · horas: 22
- Nuevo: Planes mensuales de redes sociales · youFilm · platforms: 7
- Nuevo: Planes mensuales de redes sociales · youFilm · status: confirmed
- Nuevo: Planes mensuales de redes sociales · youFilm · unit: month

### 2026-11-29 · [#884](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/884)

**Por qué:** Perplexity (2026-11-29) ponía primero a competidores que publican un precio único. La agencia pidió sacar esos precios de las tarifas existentes y quedar por debajo de esos competidores.

- Nuevo: Precios derivados (listing, evento, producto, Content Day) · contentDay: US$1,500
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · eventDay: US$1,800
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · listingReel: US$199
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · listingWalkthrough: US$349
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · productVideoPerProduct: US$300

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · contentDayVideos: 10
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · eventDayClips: 5
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · listingReelMaxSeconds: 60
- Nuevo: Precios derivados (listing, evento, producto, Content Day) · productVideoMinimum: 3

### 2026-11-26 · [#855](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/855)

**Por qué:** Producto nuevo: comercial hecho con IA de 15 a 30 segundos. Precio del dueño por correo, aprobado como precio publicado por el gerente de cuenta el 2026-11-26.

- Nuevo: Comercial hecho con IA · desde: US$350

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Comercial hecho con IA · unit: video

### 2026-11-26 · [#853](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/853)

**Por qué:** Decisión del 2026-11-26, aprobada con un "Ok hazlo": una sola estructura de filmación (medio día, día completo, hora extra) que reemplaza los precios por hora y los de las páginas de eventos.

- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · hora extra: US$150
- Grabación con equipo (solo, 2 personas, multicámara) · solo · día completo: US$1,000 → US$900
- Quitado: Grabación con equipo (solo, 2 personas, multicámara) · solo · por hora (era US$125)
- Quitado: Filmación por hora (ya no existe) · precio (era US$125)
- Quitado: Filmación por hora (ya no existe) · monto mínimo (era US$500)
- Nuevo: Filmación sola (medio día, día completo, hora extra) · hora extra: US$150
- Nuevo: Filmación sola (medio día, día completo, hora extra) · día completo: US$900
- Nuevo: Filmación sola (medio día, día completo, hora extra) · medio día: US$500
- Grabación en sitio · desde: US$400 → US$500
- Rangos de la calculadora de presupuesto · on-location · máximo: US$775 → US$900
- Rangos de la calculadora de presupuesto · on-location · mínimo: US$400 → US$500
- Nuevo: Filmación sin editar · hora extra: US$150
- Filmación sin editar · día completo: US$700 → US$900
- Filmación sin editar · medio día: US$400 → US$500

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Quitado: Filmación por hora (ya no existe) · isMinimum (era true)
- Quitado: Filmación por hora (ya no existe) · horas mínimas (era 4)
- Quitado: Filmación por hora (ya no existe) · unit (era hour)
- Nuevo: Filmación sola (medio día, día completo, hora extra) · fullDayHours: 8
- Nuevo: Filmación sola (medio día, día completo, hora extra) · halfDayHours: 4

### 2026-11-24 · [#822](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/822)

**Por qué:** Orden del dueño del 2026-11-24: bodas desde 2,500 dólares con 50% de depósito. El PR marca el día completo y el contenido de los paquetes como provisionales.

- Nuevo: Bodas · contentCreationFrom: US$2,500
- Nuevo: Bodas · fullDayFrom: US$4,000
- Nuevo: Bodas · halfDayFrom: US$2,500

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Bodas · depositPercent: 50

### 2026-11-19 · [#778](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/778)

**Por qué:** Páginas de eventos (FITCE, Boca Raton, Pompano Beach) con medio día y día completo de filmación sin editar. Motivo de la cifra no registrado en el PR.

- Nuevo: Filmación sin editar · día completo: US$700
- Nuevo: Filmación sin editar · medio día: US$400

### 2026-10-30 · [#688](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/688)

**Por qué:** Igualar el sitio con los precios subidos en Stripe (bienes raíces, Crecimiento con tope de 8 videos, filmación por hora, nivel Pro para creadores de 3 videos por semana). Fusionado por la orden general de Gonzalo del 2026-10-30.

- Nuevo: Servicios de IA (voz, b-roll, animación) · animationFrom: US$500
- Nuevo: Servicios de IA (voz, b-roll, animación) · bRollPerVideo: US$150
- Nuevo: Servicios de IA (voz, b-roll, animación) · microShortFilmFrom: US$600
- Nuevo: Servicios de IA (voz, b-roll, animación) · voiceoverPerVideo: US$75
- Nuevo: Arranque semanal (opciones) · [three-per-week] · precio por semana: US$240
- Nuevo: Planes de mantenimiento (chatbot, podcast) · aiChatbotCare · precio: US$750
- Nuevo: Planes de mantenimiento (chatbot, podcast) · aiChatbotCare · setupFrom: US$2,000
- Nuevo: Planes de mantenimiento (chatbot, podcast) · podcastMulticam · precio: US$2,000
- Grabación con equipo (solo, 2 personas, multicámara) · solo · día completo: US$800 → US$1,000
- Grabación con equipo (solo, 2 personas, multicámara) · solo · medio día: US$400 → US$500
- Grabación con equipo (solo, 2 personas, multicámara) · solo · por hora: US$100 → US$125
- Grabación con equipo (solo, 2 personas, multicámara) · solo · monto mínimo: US$400 → US$500
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · corporateLocalizationFrom: US$300
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · droneSessionFrom: US$300
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · longFormRepurposing: US$600
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · tradeShowCoverageFrom: US$900
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · ugcAdPack5: US$1,250
- Nuevo: Servicios de expansión (UGC, dron, VSL, ferias) · vslEditingFrom: US$725
- Filmación por hora (ya no existe) · precio: US$100 → US$125
- Filmación por hora (ya no existe) · monto mínimo: US$400 → US$500
- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · crecimiento · precio: US$800 → US$950
- Sesión de fotos de producto · desde: US$350 → US$500
- Planes mensuales de bienes raíces · [essential] · precio: US$600 → US$750
- Planes mensuales de bienes raíces · [plus] · precio: US$950 → US$1,250
- Planes mensuales de bienes raíces · [premium] · precio: US$1,500 → US$1,950
- Nuevo: Rondas de cambios extra · filmOrProject: US$150
- Nuevo: Rondas de cambios extra · shortVideo: US$50
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[three-per-week] · precio por semana: US$240
- Nuevo: Subtítulos · longFormMinimum: US$75
- Nuevo: Subtítulos · longFormPerMinute: US$5
- Nuevo: Subtítulos · perShortVideo: US$50
- Producción llave en mano (filmar + editar) · soloHalfDay: US$950 → US$1,250
- Producción llave en mano (filmar + editar) · twoPersonHalfDay: US$1,600 → US$1,900

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Arranque semanal (opciones) · [three-per-week] · changesPerVideo: 2
- Nuevo: Arranque semanal (opciones) · [three-per-week] · videos por semana: 3
- Nuevo: Planes de mantenimiento (chatbot, podcast) · aiChatbotCare · unit: month
- Nuevo: Planes de mantenimiento (chatbot, podcast) · podcastMulticam · unit: month
- Nuevo: Reglas de entrega express · rush24to48hMultiplier: 1.25
- Nuevo: Reglas de entrega express · sameDayMultiplier: 1.5
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[three-per-week] · changesPerVideo: 2
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[three-per-week] · videos por semana: 3
- Nuevo: Subtítulos · maxShortSeconds: 90

### 2026-10-29 · [#632](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/632)

**Por qué:** Escalera de precios del 2026-10-28 (revisión de mercado enviada a Esteban por correo). Gonzalo aprobó subir todos los precios, mantener una opción solo de grabación a 100 dólares por hora, y que todos son precios de partida y negociables.

- Celebraciones y fiestas · día completo: US$2,200 → US$2,800
- Celebraciones y fiestas · twoPersonFullDay: US$3,400 → US$4,000
- Nuevo: Celebraciones y fiestas · yachtFullDay: US$3,200
- Nuevo: Celebraciones y fiestas · yachtHalfDay: US$1,800
- Video comercial (3 niveles) · actorsAndStudio · fromMax: US$8,500 → US$12,000
- Video comercial (3 niveles) · actorsAndStudio · fromMin: US$6,500 → US$8,500
- Video comercial (3 niveles) · basic · desde: US$1,000 → US$1,500
- Video comercial (3 niveles) · brandNarrative · desde: US$3,000 → US$3,500
- Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · día completo: US$1,280 → US$1,600
- Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · medio día: US$640 → US$800
- Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · por hora: US$160 → US$200
- Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · monto mínimo: US$640 → US$800
- Video de lanzamiento (Kickstarter / producto) · desde: US$1,000 → US$1,500
- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · crecimiento · precio: US$640 → US$800
- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · presencia-local · precio: US$800 → US$1,600
- Sesión de fotos de producto · desde: US$280 → US$350
- Nuevo: Bienes raíces: extra de fotos con dron · precio: US$99
- Nuevo: Bienes raíces: fotos, recorridos y extras · outOfAreaFee: US$75
- Nuevo: Bienes raíces: fotos, recorridos y extras · photoTiers[0]: US$199
- Nuevo: Bienes raíces: fotos, recorridos y extras · photoTiers[1]: US$249
- Nuevo: Bienes raíces: fotos, recorridos y extras · photoTiers[2]: US$299
- Nuevo: Bienes raíces: fotos, recorridos y extras · photoTiers[3]: US$399
- Nuevo: Bienes raíces: fotos, recorridos y extras · photoTiers[4]: US$499
- Nuevo: Bienes raíces: fotos, recorridos y extras · premiumListingVideoPerMinute: US$200
- Nuevo: Bienes raíces: fotos, recorridos y extras · reshootFee: US$100
- Nuevo: Bienes raíces: fotos, recorridos y extras · zillow3dTourFrom: US$149
- Planes mensuales de bienes raíces · [essential] · precio: US$450 → US$600
- Planes mensuales de bienes raíces · [plus] · precio: US$700 → US$950
- Planes mensuales de bienes raíces · [premium] · precio: US$1,250 → US$1,500
- Producción llave en mano (filmar + editar) · kickstarterLaunch: US$1,000 → US$1,500
- Producción llave en mano (filmar + editar) · soloFullDay: US$1,600 → US$2,000
- Producción llave en mano (filmar + editar) · soloHalfDay: US$750 → US$950
- Producción llave en mano (filmar + editar) · twoPersonFullDay: US$2,400 → US$3,000
- Producción llave en mano (filmar + editar) · twoPersonHalfDay: US$1,250 → US$1,600
- Producción llave en mano (filmar + editar) · yachtFullDay: US$2,800 → US$3,200
- Producción llave en mano (filmar + editar) · yachtHalfDay: US$1,450 → US$1,800

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · presencia-local · unit: production-day → month

### 2026-10-28 · [#618](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/618)

**Por qué:** Aclarar los precios de filmación y edición de celebraciones. El PR dice que la aprobación de Esteban estaba pendiente.

- Nuevo: Celebraciones y fiestas · día completo: US$2,200
- Nuevo: Celebraciones y fiestas · medio día: US$1,200
- Nuevo: Celebraciones y fiestas · twoPersonFullDay: US$3,400
- Grabación con equipo (solo, 2 personas, multicámara) · solo · monto mínimo: US$300 → US$400
- Filmación por hora (ya no existe) · monto mínimo: US$300 → US$400

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Grabación con equipo (solo, 2 personas, multicámara) · solo · horas mínimas: 3 → 4
- Filmación por hora (ya no existe) · horas mínimas: 3 → 4

### 2026-10-19 · [#488](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/488)

**Por qué:** Tres niveles de video comercial: demo del fundador, narrativa de marca y comercial con actores y estudio. El PR no dice quién aprobó las cifras.

- Nuevo: Video comercial (3 niveles) · actorsAndStudio · fromMax: US$8,500
- Nuevo: Video comercial (3 niveles) · actorsAndStudio · fromMin: US$6,500
- Nuevo: Video comercial (3 niveles) · basic · desde: US$1,000
- Nuevo: Video comercial (3 niveles) · brandNarrative · desde: US$3,000

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Video comercial (3 niveles) · actorsAndStudio · revisions: 2
- Nuevo: Video comercial (3 niveles) · basic · revisions: 1
- Nuevo: Video comercial (3 niveles) · brandNarrative · revisions: 2

### 2026-10-19 · [#486](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/486)

**Por qué:** Filmación a 100 dólares por hora con mínimo de 3 horas, tarifas de equipo (solo, 2 personas, multicámara), producción en yate y paquete Kickstarter. El PR no dice quién aprobó las cifras.

- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · multiCamera · día completo: US$1,800
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · multiCamera · medio día: US$900
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · multiCamera · por hora: US$225
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · multiCamera · monto mínimo: US$900
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · día completo: US$800
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · medio día: US$400
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · por hora: US$100
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · monto mínimo: US$300
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · día completo: US$1,280
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · medio día: US$640
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · por hora: US$160
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · monto mínimo: US$640
- Filmación por hora (ya no existe) · precio: US$80 → US$100
- Nuevo: Filmación por hora (ya no existe) · monto mínimo: US$300
- Nuevo: Video de lanzamiento (Kickstarter / producto) · desde: US$1,000
- Nuevo: Extras en sitio · marineDrone: US$250
- Nuevo: Extras en sitio · mobileTeleprompter: US$100
- Nuevo: Extras en sitio · rapidSsdDelivery: US$120
- Nuevo: Extras en sitio · soundboardAudio: US$150
- Nuevo: Producción llave en mano (filmar + editar) · kickstarterLaunch: US$1,000
- Nuevo: Producción llave en mano (filmar + editar) · multiCamFullDay: US$3,600
- Nuevo: Producción llave en mano (filmar + editar) · multiCamHalfDay: US$1,750
- Nuevo: Producción llave en mano (filmar + editar) · soloFullDay: US$1,600
- Nuevo: Producción llave en mano (filmar + editar) · soloHalfDay: US$750
- Nuevo: Producción llave en mano (filmar + editar) · twoPersonFullDay: US$2,400
- Nuevo: Producción llave en mano (filmar + editar) · twoPersonHalfDay: US$1,250
- Nuevo: Producción llave en mano (filmar + editar) · yachtFullDay: US$2,800
- Nuevo: Producción llave en mano (filmar + editar) · yachtHalfDay: US$1,450
- Nuevo: Producción en yate · fullDaySolo: US$1,400
- Nuevo: Producción en yate · fullDayTwoPerson: US$2,200
- Nuevo: Producción en yate · halfDaySolo: US$750
- Nuevo: Producción en yate · halfDayTwoPerson: US$1,200
- Nuevo: Producción en yate · marineDroneAddOn: US$250

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · multiCamera · horas mínimas: 4
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · solo · horas mínimas: 3
- Nuevo: Grabación con equipo (solo, 2 personas, multicámara) · twoPerson · horas mínimas: 4
- Nuevo: Filmación por hora (ya no existe) · horas mínimas: 3
- Nuevo: Video de lanzamiento (Kickstarter / producto) · shootHours: 3.5
- Nuevo: Video de lanzamiento (Kickstarter / producto) · unit: project
- Nuevo: Producción en yate · unit: session

### 2026-10-16 · [#438](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/438)

**Por qué:** Decisión del dueño del 2026-10-14: landing pages y chatbots se venden como línea de servicio, con los precios que dio el dueño.

- Nuevo: Chatbot · desde: US$2,000
- Nuevo: Landing page · desde: US$1,500
- Nuevo: Landing page · typicalUpper: US$7,000

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Chatbot · monthlyFee: true

### 2026-10-14 · [#441](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/441)

**Por qué:** Piso de grabación en sitio para las páginas de fotografía de ecommerce y video para pequeños negocios. Motivo de la cifra no registrado en el PR.

- Nuevo: Grabación en sitio · desde: US$400

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Grabación en sitio · unit: half-day

### 2026-10-14 · [#433](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/433)

**Por qué:** Dato del dueño del 2026-10-14: filmación desde 80 dólares por hora, como mínimo.

- Nuevo: Filmación por hora (ya no existe) · precio: US$80

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Filmación por hora (ya no existe) · isMinimum: true
- Nuevo: Filmación por hora (ya no existe) · unit: hour

### 2026-10-13 · [#404](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/404)

**Por qué:** Tiempo mínimo de entrega de Arranque para el selector de la página de inicio.

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Tiempo mínimo de entrega · arranque · minimumDays: 7

### 2026-10-13 · [#411](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/411)

**Por qué:** Promo de restaurante y sesión de fotos de producto (autorizados por el dueño el 2026-08-28) pasaron al archivo de precios para no escribirlos a mano en cada página.

- Nuevo: Sesión de fotos de producto · desde: US$280
- Nuevo: Promo para restaurantes · desde: US$240

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Sesión de fotos de producto · unit: session
- Nuevo: Promo para restaurantes · unit: project

### 2026-10-13 · [#317](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/317)

**Por qué:** Esteban pidió en nota de voz (2026-10-08) que el plan semanal tenga al menos un mes de compromiso; Gonzalo aprobó mínimo 4 semanas.

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Arranque semanal (condiciones) · minimumWeeks: 4

### 2026-10-08 · [#315](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/315)

**Por qué:** Un solo Arranque en todo el sitio; la calculadora usa los mismos números que el paquete.

- Quitado: Rangos de la calculadora de presupuesto · social · máximo (era US$675)
- Quitado: Rangos de la calculadora de presupuesto · social · mínimo (era US$350)
- Quitado: Rangos de la calculadora de presupuesto · social · mercado máximo (era US$500)
- Quitado: Rangos de la calculadora de presupuesto · social · mercado mínimo (era US$100)
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · mercado máximo: US$500
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · mercado mínimo: US$100
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · perVideoFrom: US$100
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[one-per-week] · precio por semana: US$85
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[two-per-week] · precio por semana: US$160

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · packOf: 5
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[one-per-week] · changesPerVideo: 1
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[one-per-week] · videos por semana: 1
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[two-per-week] · changesPerVideo: 2
- Nuevo: Videos cortos (Reels, TikTok, Shorts) · weekly[two-per-week] · videos por semana: 2

### 2026-10-08 · [#314](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/314)

**Por qué:** Arranque es una sola edición, así que se cobra por video y no por proyecto.

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · arranque · unit: project → video

### 2026-10-07 · [#305](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/305)

**Por qué:** Opción semanal de Arranque para las páginas de creadores: 1 video por semana o 2 videos por semana.

- Nuevo: Arranque semanal (desde) · perVideo: US$80
- Nuevo: Arranque semanal (desde) · perWeek: US$85
- Nuevo: Arranque semanal (opciones) · [one-per-week] · precio por semana: US$85
- Nuevo: Arranque semanal (opciones) · [two-per-week] · precio por semana: US$160

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Arranque semanal (opciones) · [one-per-week] · changesPerVideo: 1
- Nuevo: Arranque semanal (opciones) · [one-per-week] · videos por semana: 1
- Nuevo: Arranque semanal (opciones) · [two-per-week] · changesPerVideo: 2
- Nuevo: Arranque semanal (opciones) · [two-per-week] · videos por semana: 2
- Nuevo: Arranque semanal (condiciones) · deliveryHoursMax: 72
- Nuevo: Arranque semanal (condiciones) · deliveryHoursMin: 48
- Nuevo: Arranque semanal (condiciones) · maxFootageMinutes: 10
- Nuevo: Arranque semanal (condiciones) · maxVideoSeconds: 90

### 2026-09-30 · [#266](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/266)

**Por qué:** Planes mensuales de bienes raíces que dio Esteban (el PR lo marca como aprobado por él).

- Nuevo: Planes mensuales de bienes raíces · [essential] · precio: US$450
- Nuevo: Planes mensuales de bienes raíces · [plus] · precio: US$700
- Nuevo: Planes mensuales de bienes raíces · [premium] · precio: US$1,250

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Planes mensuales de bienes raíces · [essential] · productionDays: 2
- Nuevo: Planes mensuales de bienes raíces · [essential] · properties: 1
- Nuevo: Planes mensuales de bienes raíces · [plus] · productionDays: 3
- Nuevo: Planes mensuales de bienes raíces · [plus] · properties: 2
- Nuevo: Planes mensuales de bienes raíces · [premium] · productionDays: 3
- Nuevo: Planes mensuales de bienes raíces · [premium] · properties: 3
- Nuevo: Condiciones de los planes de bienes raíces · cancelNoticeDays: 30
- Nuevo: Condiciones de los planes de bienes raíces · minimumMonths: 3
- Nuevo: Condiciones de los planes de bienes raíces · reportEveryDays: 14

### 2026-09-28 · [#238](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/238)

**Por qué:** Gonzalo fijó el piso de Arranque en 100 dólares (antes 200).

- Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · arranque · precio: US$200 → US$100

### 2026-09-27 · [#229](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/229)

**Por qué:** Los cuatro paquetes de la guía de servicios de Esteban de septiembre de 2026 llegaron a la página de inicio (Arranque, Crecimiento, Presencia Local, Todo Incluido).

- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · arranque · precio: US$200
- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · crecimiento · precio: US$640
- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · presencia-local · precio: US$800

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · arranque · unit: project
- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · crecimiento · unit: month
- Nuevo: Paquetes (Arranque, Crecimiento, Presencia Local, Todo Incluido) · presencia-local · unit: production-day

### 2026-09-16 · [#187](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/187)

**Por qué:** Los rangos que ya publicaba la calculadora de presupuesto se pasaron a un solo archivo de precios (lib/pricing.ts). No cambió ningún valor; este es el primer registro.

- Nuevo: Rangos de la calculadora de presupuesto · corporate · máximo: US$1,450
- Nuevo: Rangos de la calculadora de presupuesto · corporate · mínimo: US$725
- Nuevo: Rangos de la calculadora de presupuesto · corporate · mercado máximo: US$2,500
- Nuevo: Rangos de la calculadora de presupuesto · corporate · mercado mínimo: US$500
- Nuevo: Rangos de la calculadora de presupuesto · ecommerce · máximo: US$775
- Nuevo: Rangos de la calculadora de presupuesto · ecommerce · mínimo: US$400
- Nuevo: Rangos de la calculadora de presupuesto · ecommerce · mercado máximo: US$1,200
- Nuevo: Rangos de la calculadora de presupuesto · ecommerce · mercado mínimo: US$250
- Nuevo: Rangos de la calculadora de presupuesto · on-location · máximo: US$775
- Nuevo: Rangos de la calculadora de presupuesto · on-location · mínimo: US$400
- Nuevo: Rangos de la calculadora de presupuesto · on-location · mercado máximo: US$1,000
- Nuevo: Rangos de la calculadora de presupuesto · on-location · mercado mínimo: US$300
- Nuevo: Rangos de la calculadora de presupuesto · realestate · máximo: US$1,075
- Nuevo: Rangos de la calculadora de presupuesto · realestate · mínimo: US$575
- Nuevo: Rangos de la calculadora de presupuesto · realestate · mercado máximo: US$1,200
- Nuevo: Rangos de la calculadora de presupuesto · realestate · mercado mínimo: US$250
- Nuevo: Rangos de la calculadora de presupuesto · social · máximo: US$675
- Nuevo: Rangos de la calculadora de presupuesto · social · mínimo: US$350
- Nuevo: Rangos de la calculadora de presupuesto · social · mercado máximo: US$500
- Nuevo: Rangos de la calculadora de presupuesto · social · mercado mínimo: US$100
- Nuevo: Rangos de la calculadora de presupuesto · youtube · máximo: US$850
- Nuevo: Rangos de la calculadora de presupuesto · youtube · mínimo: US$450
- Nuevo: Rangos de la calculadora de presupuesto · youtube · mercado máximo: US$1,500
- Nuevo: Rangos de la calculadora de presupuesto · youtube · mercado mínimo: US$300
- Nuevo: Referencia de mercado: foto de producto · halfDayMax: US$1,000
- Nuevo: Referencia de mercado: foto de producto · halfDayMin: US$300
- Nuevo: Referencia de mercado: foto de producto · miamiEntryPerImage: US$35
- Nuevo: Referencia de mercado: foto de producto · perImageMax: US$50
- Nuevo: Referencia de mercado: foto de producto · perImageMin: US$25

Condiciones y estado (horas, cantidades, unidades, si está confirmado):
- Nuevo: Recargo por entrega express (calculadora) · precio: 1.25
- Nuevo: Multiplicadores por volumen (calculadora) · monthly-15 · multMax: 5.5
- Nuevo: Multiplicadores por volumen (calculadora) · monthly-15 · multMin: 4.5
- Nuevo: Multiplicadores por volumen (calculadora) · monthly-30 · multMax: 9.5
- Nuevo: Multiplicadores por volumen (calculadora) · monthly-30 · multMin: 8
- Nuevo: Multiplicadores por volumen (calculadora) · pack-5 · multMax: 3.9
- Nuevo: Multiplicadores por volumen (calculadora) · pack-5 · multMin: 3.8
