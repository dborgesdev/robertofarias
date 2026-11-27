import { acquisitionLink } from "./contact";
export interface Book {
  slug: string;
  title: string;
  description: string;
  cover: string;
  href: string;
  action: string;
  status: string;
}
export const aindaTenhoEstradas = {
  slug: "ainda-tenho-estradas",
  title: "Ainda Tenho Estradas",
  description:
    "Experiências de vida, memória e reflexões sobre continuar descobrindo novos caminhos.",
  cover: "/images/capa-ainda-tenho-estradas.webp",
  href: "/livros/ainda-tenho-estradas/",
  action: "Explorar este livro",
  status: "Obra em destaque",
  purchaseLinks: [
    {
      label: "Comprar na Amazon",
      href: "https://www.amazon.com.br/Ainda-estradas-Roberto-Farias-Azev%C3%AAdo/dp/656158712X",
      logo: "/images/marketplaces/amazon.png",
    },
    {
      label: "Comprar no Mercado Livre",
      href: "https://www.mercadolivre.com.br/ainda-tenho-estradas/up/MLBU6008426645",
      logo: "/images/marketplaces/mercado-livre.png",
    },
  ],
} satisfies Book & { purchaseLinks: { label: string; href: string; logo: string }[] };

export const books: Book[] = [
  aindaTenhoEstradas,
  {
    slug: "viva-seus-60",
    title: "Viva Seus 60+ com Saúde e Propósito",
    description:
      "Uma proposta voltada ao público 60+, com atenção à alimentação, ao movimento e à fé nesta fase da vida.",
    cover: "/images/capa-viva-seus-60.webp",
    href: acquisitionLink("viva"),
    action: "Consultar sobre esta obra",
    status: "Outra obra do autor",
  },
];
