import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { render } from "../.qa/tests/entry.js";

const marketplaces = [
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
];

test("a página do livro oferece compra direta na abertura e na seção de aquisição", () => {
  const html = render("/livros/ainda-tenho-estradas/");
  const purchaseLinks = [...html.matchAll(/<a class="book-purchase-link"[^>]*>.*?<\/a>/g)];
  assert.equal(purchaseLinks.length, 4);

  for (const { label, href, logo } of marketplaces) {
    const links = purchaseLinks.filter(([link]) => link.includes(`href="${href}"`));
    assert.equal(links.length, 2);
    for (const [link] of links) {
      assert.ok(link.includes('target="_blank"'));
      assert.ok(link.includes('rel="noopener noreferrer"'));
      assert.ok(link.includes(`<span>${label}</span>`));
      assert.ok(link.includes(`src="${logo}" alt=""`));
    }
    assert.ok(statSync(new URL(`../public${logo}`, import.meta.url)).size > 0);
  }

  assert.doesNotMatch(html, /Consultar como adquirir|consultar disponibilidade|Falar pelo WhatsApp/);
  const contact = html.match(/<a class="whatsapp-floating" href="([^"]+)"/);
  assert.ok(contact);
  const message = new URL(contact[1]).searchParams.get("text");
  assert.match(message, /conversar com você sobre Ainda Tenho Estradas/);
  assert.doesNotMatch(message, /disponibilidade|valor|entrega/);
});

test("os links comerciais aparecem somente na página da obra", () => {
  for (const path of ["/", "/sobre/", "/contato/"]) {
    const html = render(path);
    for (const { href } of marketplaces) assert.ok(!html.includes(href));
  }
});
