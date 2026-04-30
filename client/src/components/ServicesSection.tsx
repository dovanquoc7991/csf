import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/utils";
import consultantImg from "@/imgs/consultant2.jpg";
import teachTransfer from "@/imgs/teachTransfer.jpg";
import r_d from "@/imgs/R_D1.jpg";
import daoTaoWorkShop from "@/imgs/daoTaoWorkShop.jpg";
import { useTranslation } from "react-i18next";

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  icon: string;
  accent: string;
}

export default function ServicesSection() {
  const { t } = useTranslation("servicesSection");
  const { t: tCommon } = useTranslation("common");

  const services: ServiceItem[] = [
    {
      title: "technical_consulting_title",
      description: "technical_consulting_desc",
      image: consultantImg,
      icon: "fas fa-clipboard-check",
      accent: "from-emerald-500 to-emerald-700",
    },
    {
      title: "food_safety_consulting_title",
      description: "food_safety_consulting_desc",
      image:
        "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      icon: "fas fa-shield-alt",
      accent: "from-blue-500 to-blue-700",
    },
    {
      title: "rd_title",
      description: "rd_desc",
      image: r_d,
      icon: "fas fa-flask",
      accent: "from-violet-500 to-violet-700",
    },
    {
      title: "tech_transfer_title",
      description: "tech_transfer_desc",
      image: teachTransfer,
      icon: "fas fa-cogs",
      accent: "from-orange-500 to-orange-700",
    },
    {
      title: "training_title",
      description: "training_desc",
      image: daoTaoWorkShop,
      icon: "fas fa-chalkboard-teacher",
      accent: "from-rose-500 to-rose-700",
    },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  const requestService = (titleKey: string) => {
    smoothScrollTo("contact");
    setTimeout(() => {
      const subject = document.querySelector<HTMLElement>(
        '[data-subject-trigger]',
      );
      if (subject) subject.click();
      const messageEl = document.querySelector<HTMLTextAreaElement>(
        'textarea[name="message"]',
      );
      if (messageEl) {
        const tl = t(titleKey);
        messageEl.value = `Tôi quan tâm đến dịch vụ: ${tl}\n\n`;
        messageEl.dispatchEvent(new Event("input", { bubbles: true }));
        messageEl.focus();
      }
    }, 700);
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            {t("our_services")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            {t("our_services")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            {t("our_services_desc")}
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.article
              key={index}
              variants={item}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-300 flex flex-col"
            >
              <div className="relative w-full h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={t(service.title)}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${service.accent} opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
                ></div>
                <div className="absolute -bottom-6 left-5">
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center shadow-lg ring-4 ring-white`}
                  >
                    <i className={`${service.icon} text-lg`}></i>
                  </div>
                </div>
                <span className="absolute top-3 right-3 bg-white/95 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-full shadow">
                  0{index + 1}
                </span>
              </div>

              <div className="p-6 pt-9 flex-1 flex flex-col">
                <h3 className="text-lg font-bold font-heading text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {t(service.title)}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                  {t(service.description)}
                </p>
                <button
                  onClick={() => requestService(service.title)}
                  className="inline-flex items-center text-primary font-semibold text-sm group/btn"
                >
                  {tCommon("learnMore")}
                  <i className="fas fa-arrow-right ml-2 text-xs transition-transform group-hover/btn:translate-x-1"></i>
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button
            className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            onClick={() => smoothScrollTo("contact")}
          >
            {tCommon("contactNow")} <i className="fas fa-arrow-right ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
