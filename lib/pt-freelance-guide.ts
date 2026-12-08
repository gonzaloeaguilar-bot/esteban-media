import { FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

/**
 * Portuguese (pt-BR) twin of the Spanish freelance-vs-agency guide
 * (lib/guides.ts, id "freelance-vs-post-agency-guide"), added 2026-12-07.
 *
 * Demand evidence (Search Console, read 2026-12-07; vault client-esteban-media
 * wiki/esteban-56-lateral-opportunities-and-24h-roadmap-2026-12-07.md, item 12):
 * the query "editora vídeo freelance" had 16 impressions at average position
 * 47.6 and was landing on the Spanish guide. There was no Portuguese page.
 *
 * Claim discipline. Every fact below is already on the site: the per-video
 * starting price and the filming rates come from lib/pricing.ts, the
 * "$100 to $149 an hour" agency range is Clutch's published figure already
 * cited in lib/guide-comparisons.ts, and the structure mirrors the Spanish
 * guide section by section. Esteban's working languages are Spanish (native)
 * and English (fluent), so this page says plainly that the work is done in
 * Spanish or English; it does not claim Portuguese service.
 */

export const PT_FREELANCE_GUIDE_PATH =
  "/pt/guias/editor-de-video-freelance-vs-agencia-de-pos-producao";
export const PT_FREELANCE_GUIDE_EN_PATH = "/guides/freelance-video-editor-vs-post-agency";
export const PT_FREELANCE_GUIDE_ES_PATH =
  "/es/guias/editor-de-video-freelance-vs-agencia-de-postproduccion";
export const PT_GUIDE_CLUTCH_URL = "https://clutch.co/agencies/video-production/pricing";

const perVideo = usd(SHORT_FORM.perVideoFrom);

function filmingPriceTextPt(): string {
  return `a partir de ${usd(FILMING_RATES.halfDay)} por meio período (até ${FILMING_RATES.halfDayHours} horas de gravação), ${usd(FILMING_RATES.fullDay)} por dia inteiro (até ${FILMING_RATES.fullDayHours} horas) e ${usd(FILMING_RATES.extraHour)} por hora adicional`;
}

export const ptFreelanceGuide = {
  slug: "editor-de-video-freelance-vs-agencia-de-pos-producao",
  metaTitle: "Editor de vídeo freelancer ou agência de pós-produção",
  metaDescription: `Editor de vídeo freelancer a partir de ${perVideo} por vídeo ou agência de pós-produção (US$ 100 a 149 por hora): quando cada um serve melhor.`,
  breadcrumbHome: "Início",
  breadcrumbGuides: "Guias",
  breadcrumbLabel: "Trilha de navegação",
  eyebrow: "Contratação / Guia de decisão",
  h1: "Editor ou editora de vídeo freelancer vs agência de pós-produção: qual escolher?",
  answerLabel: "Resposta rápida:",
  answer:
    "Escolha um editor freelancer especializado se você quer conversa direta, entregas rápidas e menos custo fixo; contrate uma agência de pós-produção quando o projeto precisa de vários especialistas ao mesmo tempo.",
  languageNote:
    "Esta página está em português para facilitar a comparação. A Esteban Moreno Media atende em espanhol e em inglês, e os preços são em dólares americanos (USD).",
  contentsLabel: "Nesta página",
  sections: [
    {
      heading: "Quando um editor freelancer serve melhor do que uma agência de pós-produção?",
      paragraphs: [
        "Quando o projeto precisa de uma mão constante e de conversa direta mais do que de uma equipe grande. Com um editor freelancer, quem lê as suas notas é quem faz a alteração, então nada se perde entre um gerente de contas, um produtor e um editor. Isso funciona bem para conteúdo recorrente de redes sociais, um vídeo institucional pontual ou um negócio que quer o mesmo olhar em cada vídeo, mês após mês.",
        "A contrapartida é a capacidade. Um editor sozinho tem a agenda limitada, então grandes volumes, vários projetos ao mesmo tempo ou um prazo repentino podem demorar mais do que numa equipe. Pergunte a qualquer freelancer como organiza a agenda, o que acontece se ele não estiver disponível e como guarda os arquivos e faz o backup. A relação direta é a vantagem, desde que essas respostas estejam claras antes do primeiro projeto.",
      ],
    },
    {
      heading: "Quando uma agência de pós-produção é a melhor opção?",
      paragraphs: [
        "Quando o trabalho exige vários especialistas ao mesmo tempo ou um volume que uma pessoa sozinha não consegue levar. Uma agência pode colocar um colorista, um mixador de som, um designer de animação e vários editores na mesma campanha, trabalhar em paralelo e cobrir férias e ausências sem que o cliente perceba. Entregas para televisão, campanhas grandes em vários idiomas e projetos com especificações técnicas rígidas costumam aproveitar essa estrutura.",
        "O custo dessa estrutura é a distância e as despesas gerais. As notas geralmente passam por um produtor, então vale combinar como os comentários são reunidos e quantas rodadas de alteração estão incluídas. Ao comparar orçamentos, compare o que cada um inclui (edição, cor, som, gráficos, revisões, formatos) e não apenas o total. A pergunta que decide é quantas habilidades diferentes o projeto precisa ao mesmo tempo.",
      ],
    },
    {
      heading: "Quanto cobra um editor de vídeo freelancer?",
      paragraphs: [
        `Depende de como ele cobra: por vídeo, por hora ou por projeto. A Esteban Moreno Media, um pequeno estúdio de Fort Lauderdale com foco em IA onde o próprio Esteban edita, edita um Reel, TikTok ou Short com os seus próprios clipes a partir de ${perVideo} por vídeo (pacote Arranque, ou Starter), então o preço fica fixo antes de a edição começar. As agências costumam cobrar por hora: o [guia de preços de produção de vídeo da Clutch](${PT_GUIDE_CLUTCH_URL}) diz que a maioria cobra entre US$ 100 e US$ 149 por hora.`,
        "Antes de comparar orçamentos, faça a cada editor as mesmas três perguntas: quantas rodadas de alterações estão incluídas, quem fica com os arquivos do projeto e se legendas e formatos extras, como 9:16 e 1:1, custam mais.",
      ],
    },
    {
      heading: "Quanto cobra um editor de vídeo por hora?",
      paragraphs: [
        `Muitos editores e agências cobram a edição por hora, mas a Esteban Moreno Media não. A edição é cobrada por vídeo, a partir de ${perVideo} no pacote Arranque, e não por hora, então você sabe o preço antes de o trabalho começar; só a gravação é cobrada por tempo, ${filmingPriceTextPt()}. Com tarifa por hora o total fica em aberto até o fim: depende de quantas horas a edição levou, e uma sessão lenta ou uma rodada extra de alterações aumenta a conta. Com preço por vídeo, o que você paga por um vídeo pronto fica fixo antes de editar, e o orçamento por escrito informa quantas rodadas de alterações estão incluídas.`,
      ],
    },
  ],
  fold: {
    summary: "Como comparar uma cotação por hora com uma cotação por vídeo?",
    paragraphs: [
      "Pergunte ao editor que cobra por hora quantas horas um vídeo como o seu costuma levar, multiplique pela tarifa dele e some aos dois os mesmos extras: legendas, formatos adicionais e rodadas de alteração. Assim você tem dois números para o mesmo vídeo pronto, e só então a comparação é justa.",
      "Esteban trabalha à distância, em espanhol ou em inglês, e os preços são em dólares americanos (USD). Se você precisa de gravação no sul da Flórida, ele também filma no local; as tarifas estão na seção anterior e todo projeto recebe um orçamento por escrito.",
    ],
  },
  proof: {
    href: "/portfolio/my-dler",
    title: "My D'ler",
    label: "Exemplo publicado (página em inglês)",
    description:
      "Os créditos aprovados do portfólio incluem edição remota especializada. O link é um exemplo publicado; nada publicado confirma entregas idênticas em cada projeto.",
  },
  versionsHeading: "Este guia em outros idiomas",
  versions: [
    { href: PT_FREELANCE_GUIDE_ES_PATH, label: "Editor de video freelance vs agencia de posproducción (espanhol)", lang: "es" },
    { href: PT_FREELANCE_GUIDE_EN_PATH, label: "Freelance video editor vs post-production agency (inglês)", lang: "en" },
  ],
  nextHeading: "Quer um orçamento por escrito?",
  nextText: `Escreva para ${site.email} ou ligue para ${site.phone.display}, em espanhol ou em inglês. Você também pode usar o formulário de contato, que está em inglês.`,
  nextEmailLabel: "Enviar e-mail",
  nextPhoneLabel: "Ligar",
  nextFormLabel: "Abrir o formulário de contato (em inglês)",
} as const;
