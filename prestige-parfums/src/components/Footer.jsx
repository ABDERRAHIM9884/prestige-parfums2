import { A_PROPOS, CONTACT, MARQUE, WHATSAPP } from "../data/config";
import { useLangue } from "../i18n";

const Icone = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONES = {
  instagram: (<Icone><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></Icone>),
  facebook: (<Icone><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" /></Icone>),
  whatsapp: (<Icone><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20zM9 9.5c.3 2 2.5 4.2 5 5l1.2-1.2-1.8-1-.8.7c-.8-.4-1.6-1.2-2-2l.7-.8-1-1.8L9 9.5z" /></Icone>),
  tiktok: (<Icone><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.4 2 4 4.5 4.2" /></Icone>),
  telephone: (<Icone><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icone>),
};

function Lien({ href, icone, children, externe = true }) {
  return (
    <a href={href} {...(externe ? { target: "_blank", rel: "noopener" } : {})} className="flex items-center gap-3 text-[#E6D6CF] hover:text-or-clair">
      {ICONES[icone]}
      <span>{children}</span>
    </a>
  );
}

export default function Footer() {
  const { t, lang } = useLangue();
  return (
    <footer id="apropos" className="mx-[3vw] mt-6 mb-4 scroll-mt-40 rounded-[28px] bg-nuit px-[6vw] pt-12 pb-6 text-white">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src="/images/logo.png" alt={MARQUE} className="h-32 w-auto sm:h-36" />
          <p className="mt-3 max-w-[52ch] text-[.95rem] text-[#E6D6CF]">{A_PROPOS[lang]}</p>
        </div>

        <div>
          <h3 className="mb-3 text-[1.2rem] text-or-clair">{t("foot.contact")}</h3>
          <div className="grid gap-3 text-[.95rem]">
            <Lien href={`tel:+${WHATSAPP}`} icone="telephone" externe={false}><bdi dir="ltr">{CONTACT.telephone}</bdi></Lien>
            <Lien href={`https://wa.me/${WHATSAPP}`} icone="whatsapp">{t("foot.whatsapp")}</Lien>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-[1.2rem] text-or-clair">{t("foot.suivez")}</h3>
          <div className="grid gap-3 text-[.95rem]">
            {CONTACT.instagram && <Lien href={CONTACT.instagram} icone="instagram">Instagram</Lien>}
            {CONTACT.facebook && <Lien href={CONTACT.facebook} icone="facebook">Facebook</Lien>}
            {CONTACT.tiktok && <Lien href={CONTACT.tiktok} icone="tiktok">TikTok</Lien>}
          </div>
        </div>
      </div>

      <p className="mt-10 border-t border-white/10 pt-5 text-center text-[.85rem] text-[#B9A3AE]">{t("foot.bas", { marque: MARQUE })}</p>
    </footer>
  );
}
