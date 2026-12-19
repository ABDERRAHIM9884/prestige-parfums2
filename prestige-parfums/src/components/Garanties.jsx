import { GARANTIES } from "../data/config";
import { useLangue } from "../i18n";

const ICONES = {
  diamant: <path d="M6 3h12l4 6-10 12L2 9l4-6zM2 9h20M9 3l3 6 3-6M12 21 9 9m3 12 3-12" />,
  camion: <path d="M2 6h11v10H2zM13 9h5l3 3v4h-8M6 19.5a1.5 1.5 0 1 0 0-.01M17 19.5a1.5 1.5 0 1 0 0-.01" />,
  paiement: <path d="M3 6h18v12H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 9v.01M18 15v.01" />,
  verification: <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3zM8.5 12l2.5 2.5 4.5-5" />,
  whatsapp: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20zM9 9.5c.3 2 2.5 4.2 5 5l1.2-1.2-1.8-1-.8.7c-.8-.4-1.6-1.2-2-2l.7-.8-1-1.8L9 9.5z" />,
};

export default function Garanties() {
  const { lang } = useLangue();
  return (
    <ul className="mt-6 grid gap-2.5 rounded-2xl border border-or/40 bg-rose p-4 text-[.95rem] text-vin sm:p-5">
      {GARANTIES.map((g) => (
        <li key={g.fr} className="flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-or2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONES[g.icone] || ICONES.verification}
          </svg>
          <span>{g[lang] || g.fr}</span>
        </li>
      ))}
    </ul>
  );
}
