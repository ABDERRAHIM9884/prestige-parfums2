import { useLangue } from "../i18n";

export default function Hero() {
  const { t } = useLangue();
  return (
    <section
      className="relative mx-[3vw] mt-4 overflow-hidden rounded-[28px] bg-nuit text-white"
      style={{ borderBottomLeftRadius: "50% 34px", borderBottomRightRadius: "50% 34px" }}
    >
      {/* Photo : en haut sur mobile, en fond sur grand écran (inversée en arabe pour que le texte reste lisible) */}
      <img
        src="/images/hero.jpg"
        alt={t("hero.alt")}
        className="h-[260px] w-full object-cover object-[80%_center] md:absolute md:inset-0 md:h-full md:object-right rtl:-scale-x-100"
      />
      <div className="absolute inset-x-0 top-0 h-[260px] bg-gradient-to-t from-nuit to-transparent md:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-nuit via-nuit/85 to-transparent to-75% md:block rtl:bg-gradient-to-l" />

      <div className="relative z-1 grid justify-items-start gap-4 px-[6vw] pt-4 pb-16 md:max-w-[56%] md:py-24">
        <h1 className="max-w-[18ch] text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.06] text-white rtl:leading-[1.3]">{t("hero.titre")}</h1>
        <p className="max-w-[44ch] text-[#E6D6CF]">{t("hero.texte")}</p>
        <button
          className="mt-1 rounded-xl bg-or px-7 py-3 font-medium text-nuit hover:bg-or-clair"
          onClick={() => document.getElementById("produits").scrollIntoView({ behavior: "smooth" })}
        >
          {t("hero.bouton")}
        </button>
      </div>
    </section>
  );
}
