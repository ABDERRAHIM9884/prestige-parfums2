import { useLangue } from "../i18n";

export default function BoutonAjout({ q, onChange, className = "" }) {
  const { t } = useLangue();
  if (q === 0) {
    return (
      <button
        onClick={() => onChange(1)}
        aria-label={t("btn.ajouter")}
        className={`w-full rounded-xl bg-rose py-2.5 text-2xl leading-none text-vin hover:bg-[#efd5da] ${className}`}
      >
        +
      </button>
    );
  }
  return (
    <div className={`flex w-full items-center justify-between rounded-xl bg-or px-2 py-1.5 text-white ${className}`}>
      <button onClick={() => onChange(-1)} aria-label={t("btn.moins")} className="grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xl leading-none">
        −
      </button>
      <span className="text-lg font-medium">{q}</span>
      <button onClick={() => onChange(1)} aria-label={t("btn.plus")} className="grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xl leading-none">
        +
      </button>
    </div>
  );
}
