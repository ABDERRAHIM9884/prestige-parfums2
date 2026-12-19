import { useLangue } from "../i18n";

export default function Prix({ valeur, className = "" }) {
  const { devise } = useLangue();
  return (
    <b className={`font-medium text-vin ${className}`}>
      {valeur.toLocaleString("fr-FR")}
      <sup className="ms-0.5 text-[.55em]">{devise}</sup>
    </b>
  );
}
