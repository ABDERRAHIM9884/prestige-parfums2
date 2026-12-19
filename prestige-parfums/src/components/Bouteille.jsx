/* Visuel dessiné par défaut, selon la famille du produit */
export default function Bouteille({ couleur = "#6A2C58", famille = "Parfum", className = "" }) {
  return (
    <svg viewBox="0 0 100 130" className={className} aria-hidden="true">
      {famille === "Coffret" ? (
        <>
          <rect x="14" y="52" width="72" height="68" rx="8" fill="#fff" stroke="#E3CFD5" strokeWidth="1.5" />
          <rect x="10" y="38" width="80" height="22" rx="6" fill={couleur} opacity=".8" />
          <rect x="46" y="38" width="8" height="82" fill="#B48A4A" />
          <ellipse cx="37" cy="30" rx="13" ry="8" fill="none" stroke="#B48A4A" strokeWidth="5" />
          <ellipse cx="63" cy="30" rx="13" ry="8" fill="none" stroke="#B48A4A" strokeWidth="5" />
        </>
      ) : famille === "Maquillage" ? (
        <>
          <rect x="38" y="72" width="24" height="50" rx="5" fill="#B48A4A" />
          <rect x="35" y="50" width="30" height="26" rx="4" fill="#fff" stroke="#E3CFD5" strokeWidth="1.5" />
          <rect x="40" y="14" width="20" height="38" rx="9" fill={couleur} opacity=".9" />
        </>
      ) : famille === "Stick" ? (
        <>
          <rect x="30" y="8" width="40" height="30" rx="8" fill="#B48A4A" />
          <rect x="28" y="34" width="44" height="90" rx="12" fill="#fff" stroke="#E3CFD5" strokeWidth="1.5" />
          <rect x="34" y="60" width="32" height="50" rx="6" fill={couleur} opacity=".75" />
          <rect x="38" y="44" width="24" height="8" rx="3" fill={couleur} opacity=".25" />
        </>
      ) : famille === "Déodorant" ? (
        <>
          <rect x="36" y="6" width="28" height="26" rx="5" fill="#B48A4A" />
          <rect x="30" y="30" width="40" height="94" rx="9" fill="#fff" stroke="#E3CFD5" strokeWidth="1.5" />
          <rect x="35" y="58" width="30" height="50" rx="5" fill={couleur} opacity=".75" />
          <rect x="38" y="40" width="24" height="10" rx="3" fill={couleur} opacity=".25" />
        </>
      ) : (
        <>
          <rect x="40" y="6" width="20" height="16" rx="3" fill="#B48A4A" />
          <rect x="44" y="22" width="12" height="8" fill="#fff" opacity=".9" />
          <rect x="18" y="30" width="64" height="94" rx="14" fill="#fff" stroke="#E3CFD5" strokeWidth="1.5" />
          <rect x="26" y="62" width="48" height="54" rx="8" fill={couleur} opacity=".75" />
          <rect x="34" y="42" width="32" height="14" rx="3" fill={couleur} opacity=".25" />
        </>
      )}
    </svg>
  );
}
