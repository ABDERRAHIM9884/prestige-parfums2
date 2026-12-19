import { useLangue } from "../i18n";

export default function Coeur({ actif, onClick, className = "" }) {
  const { t } = useLangue();
  return (
    <button
      onClick={onClick}
      aria-label={actif ? t("fav.retirer") : t("fav.ajouter")}
      aria-pressed={actif}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/90 text-vin ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={actif ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
      </svg>
    </button>
  );
}
