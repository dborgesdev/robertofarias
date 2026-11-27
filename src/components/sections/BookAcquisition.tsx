import BookCover from "../ui/BookCover";
import BookPurchaseLinks from "../ui/BookPurchaseLinks";
import { Eyebrow } from "../ui/Editorial";
export default function BookAcquisition() {
  return (
    <section id="contato" className="section book-acquisition">
      <div className="container">
        <header data-reveal="rise">
          <Eyebrow>Uma conversa que continua</Eyebrow>
          <h2>
            Ainda Tenho{" "}
            <br />
            <em>Estradas.</em>
          </h2>
          <p>
            Experiências de vida, memória e reflexões sobre continuar
            descobrindo novos caminhos.
          </p>
          <p>Autor: Roberto Farias</p>
          <a className="text-link" href="/#livros">
            Ver todos os livros ↗
          </a>
        </header>
        <div data-reveal="cover">
          <BookCover />
        </div>
        <div className="acquisition-copy" data-reveal="rise">
          <h3>Escolha onde comprar seu exemplar</h3>
          <BookPurchaseLinks />
          <a className="text-link" href="/contato/">
            Fale com Roberto ↗
          </a>
        </div>
      </div>
    </section>
  );
}
