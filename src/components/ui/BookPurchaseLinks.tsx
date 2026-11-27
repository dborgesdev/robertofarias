import { aindaTenhoEstradas } from "../../data/books";

export default function BookPurchaseLinks() {
  return (
    <div className="book-purchase-links">
      {aindaTenhoEstradas.purchaseLinks.map(({ label, href, logo }) => (
        <a
          key={href}
          className="book-purchase-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (abre em nova aba)`}
        >
          <img src={logo} alt="" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
