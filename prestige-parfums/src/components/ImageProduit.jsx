import { useState } from "react";
import Bouteille from "./Bouteille";

/* Si la photo est introuvable, on affiche le visuel dessiné à la place (jamais d'image cassée) */
export default function ImageProduit({ p, src, grand = false }) {
  const image = src ?? p.images[0];
  const [ko, setKo] = useState(null);
  const [charge, setCharge] = useState(false);

  return image && ko !== image ? (
    <img
      src={image}
      alt={p.nom}
      loading="lazy"
      decoding="async"
      ref={(el) => { if (el?.complete && el.naturalWidth) setCharge(true); }}
      onLoad={() => setCharge(true)}
      onError={() => setKo(image)}
      className={`h-full w-full object-contain p-4 mix-blend-multiply transition duration-500 group-hover:scale-105 motion-reduce:transition-none ${charge ? "opacity-100" : "opacity-0"}`}
    />
  ) : (
    <Bouteille couleur={p.couleur} famille={p.famille} className={grand ? "h-[70%]" : "h-[62%]"} />
  );
}
