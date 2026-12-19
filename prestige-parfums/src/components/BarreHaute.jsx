import { useLangue } from "../i18n";

const LANGUES = [
  ["fr", "Français"],
  ["ar", "العربية"],
];

export default function BarreHaute() {
  const { t, lang, setLang } = useLangue();
  return (
    <div className="mx-[3vw] mt-2 flex items-center justify-between gap-3 text-[.78rem] text-vin">
      <span className="min-w-0 truncate">{t("top.livraison")}</span>
      <div role="group" aria-label={t("top.langue")} className="flex shrink-0 overflow-hidden rounded-full border border-vin/30 bg-white">
        {LANGUES.map(([code, label]) => (
          <button
            key={code}
            lang={code}
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`px-3.5 py-1 ${lang === code ? "bg-vin text-white" : "text-vin hover:bg-rose"}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
