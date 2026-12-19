import { useLangue } from "../i18n";

export default function Confiance() {
  const { t } = useLangue();
  return (
    <section className="mx-[3vw] grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 rounded-[28px] bg-rose px-[5vw] py-10 text-center">
      {["1", "2", "3"].map((n) => (
        <div key={n}>
          <h3 className="text-[1.3rem] text-vin">{t(`conf.${n}t`)}</h3>
          <p className="text-[.92rem] text-gris">{t(`conf.${n}d`)}</p>
        </div>
      ))}
    </section>
  );
}
