import { Link } from "wouter";
import { smoothScrollTo } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import logo from "@/imgs/log.png";

export default function Footer() {
  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    smoothScrollTo(id);
  };
  const { t } = useTranslation("footerSection");

  const socials = [
    { icon: "fab fa-facebook-f", href: "#" },
    { icon: "fab fa-twitter", href: "#" },
    { icon: "fab fa-linkedin-in", href: "#" },
    { icon: "fab fa-youtube", href: "#" },
  ];

  const quickLinks = [
    { label: t("home"), id: "home" },
    { label: t("about_us"), id: "about" },
    { label: t("mission"), id: "mission" },
    { label: t("services"), id: "services" },
    { label: t("vision"), id: "vision" },
    { label: t("contact"), id: "contact" },
  ];

  const services = [
    t("technical_consulting"),
    t("food_safety_consulting"),
    t("product_rd"),
    t("technology_transfer"),
    t("training_workshop"),
  ];

  const contactItems = [
    { icon: "fas fa-map-marker-alt", value: t("address") },
    { icon: "fas fa-phone-alt", value: t("phone") },
    { icon: "fas fa-envelope", value: t("email") },
    { icon: "fas fa-clock", value: t("working_hours") },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black text-white pt-20 pb-8 overflow-hidden">
      <div className="absolute -top-32 -right-20 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="CSF" className="h-10 w-auto bg-white/95 p-1 rounded-lg" />
              <div>
                <div className="font-extrabold text-lg leading-tight">CSF SOLUTION</div>
                <div className="text-[10px] uppercase tracking-widest text-primary font-semibold">
                  Food Tech Consulting
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t("about_csf_desc")}
            </p>
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:-translate-y-0.5"
                >
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold font-heading mb-5 relative inline-block pb-2">
              {t("quick_links")}
              <span className="absolute -bottom-px left-0 w-10 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full" />
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300 inline-flex items-center group"
                    onClick={(e) => handleLinkClick(l.id, e)}
                  >
                    <i className="fas fa-chevron-right text-[9px] mr-2 text-primary opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/posts"
                  className="text-gray-400 hover:text-white text-sm transition-colors duration-300 inline-flex items-center group"
                >
                  <i className="fas fa-chevron-right text-[9px] mr-2 text-primary opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {t("posts", "Bài viết")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold font-heading mb-5 relative inline-block pb-2">
              {t("services")}
              <span className="absolute -bottom-px left-0 w-10 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full" />
            </h3>
            <ul className="space-y-2.5">
              {services.map((s, i) => (
                <li key={i}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                    onClick={(e) => handleLinkClick("services", e)}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold font-heading mb-5 relative inline-block pb-2">
              {t("contact")}
              <span className="absolute -bottom-px left-0 w-10 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full" />
            </h3>
            <ul className="space-y-3">
              {contactItems.map((c, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center mt-0.5">
                    <i className={c.icon} />
                  </div>
                  <span className="text-gray-400 leading-relaxed">{c.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs md:text-sm text-center md:text-left">
            © {new Date().getFullYear()} {t("company_name")}
          </p>
          <p className="text-gray-500 text-xs md:text-sm">
            <i className="fas fa-heart text-rose-500 mx-1" />
            {t("crafted_with", "Made with care for Vietnamese food businesses")}
          </p>
        </div>
      </div>
    </footer>
  );
}
