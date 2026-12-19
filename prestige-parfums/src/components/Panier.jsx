import { useLangue } from "../i18n";

export default function Panier({ ouvert, items, total, onFermer, onChanger, onCommander }) {
  const { t, champ, prix } = useLangue();
  return (
    <>
      <div onClick={onFermer} className={`fixed inset-0 z-8 bg-texte/45 ${ouvert ? "block" : "hidden"}`} />
      <aside
        aria-label={t("panier.titre")}
        className={`fixed top-0 end-0 z-9 flex h-full w-[min(420px,100%)] flex-col overflow-auto bg-white p-[22px] transition-transform duration-300 motion-reduce:transition-none ${
          ouvert ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <button onClick={onFermer} aria-label={t("panier.fermer")} className="self-end text-[1.6rem] text-gris">×</button>
        <h2 className="text-[2.2rem] text-vin">{t("panier.titre")}</h2>

        <div>
          {items.length === 0 ? (
            <p className="py-[30px] text-center text-gris">{t("panier.vide")}</p>
          ) : (
            items.map(({ p, q }) => (
              <div key={p.id} className="flex justify-between gap-2.5 border-b border-ligne py-3 text-[.95rem]">
                <div>
                  <b>{champ(p, "nom")}</b>
                  <br />
                  <small>{prix(p.prix)}</small>
                </div>
                <div>
                  <button onClick={() => onChanger(p.id, -1)} aria-label={t("btn.moins")} className="h-9 w-9 rounded-full border border-ligne bg-white">−</button>
                  <span className="mx-2">{q}</span>
                  <button onClick={() => onChanger(p.id, 1)} aria-label={t("btn.plus")} className="h-9 w-9 rounded-full border border-ligne bg-white">+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div>
            <div className="flex justify-between py-4 text-[1.15rem] text-vin">
              <span>{t("panier.total")}</span>
              <b>{prix(total)}</b>
            </div>
            <button onClick={onCommander} className="w-full rounded-full bg-or px-7 py-[13px] font-medium text-white hover:bg-or2">
              {t("panier.passer")}
            </button>
            <p className="mt-2 text-[.8rem] text-gris">{t("panier.note")}</p>
          </div>
        )}
      </aside>
    </>
  );
}
