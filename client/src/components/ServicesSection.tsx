import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/utils";
import { cn } from "@/lib/utils";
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
  gradientFrom: string;
  gradientTo: string;
}

export default function ServicesSection() {
  const { t } = useTranslation("servicesSection");
  const { t: tCommon } = useTranslation("common");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const contactElements = document.querySelectorAll<HTMLElement>(
      ".chat-widget, .contact-icon, .contact-button, [data-contact-icon], [data-contact-button]"
    );

    if (selectedService) {
      document.body.style.overflow = "hidden";
      contactElements.forEach((el) => {
        el.style.visibility = "hidden";
      });
    } else {
      document.body.style.overflow = "";
      contactElements.forEach((el) => {
        el.style.visibility = "";
      });
    }
    return () => {
      document.body.style.overflow = "";
      contactElements.forEach((el) => {
        el.style.visibility = "";
      });
    };
  }, [selectedService]);

  const services: ServiceItem[] = [
    {
      title: "technical_consulting_title",
      description: "technical_consulting_desc",
      image: consultantImg,
      icon: "fas fa-clipboard-check",
      accent: "emerald",
      gradientFrom: "from-emerald-500",
      gradientTo: "to-teal-600",
    },
    {
      title: "food_safety_consulting_title",
      description: "food_safety_consulting_desc",
      image:
        "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      icon: "fas fa-shield-alt",
      accent: "blue",
      gradientFrom: "from-blue-500",
      gradientTo: "to-indigo-600",
    },
    {
      title: "rd_title",
      description: "rd_desc",
      image: r_d,
      icon: "fas fa-flask",
      accent: "violet",
      gradientFrom: "from-violet-500",
      gradientTo: "to-purple-600",
    },
    {
      title: "tech_transfer_title",
      description: "tech_transfer_desc",
      image: teachTransfer,
      icon: "fas fa-cogs",
      accent: "orange",
      gradientFrom: "from-orange-500",
      gradientTo: "to-amber-600",
    },
    {
      title: "training_title",
      description: "training_desc",
      image: daoTaoWorkShop,
      icon: "fas fa-chalkboard-teacher",
      accent: "rose",
      gradientFrom: "from-rose-500",
      gradientTo: "to-pink-600",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  const requestService = (titleKey: string) => {
    smoothScrollTo("contact");
    setTimeout(() => {
      const subject = document.querySelector<HTMLElement>(
        '[data-subject-trigger]'
      );
      if (subject) subject.click();
      const messageEl = document.querySelector<HTMLTextAreaElement>(
        'textarea[name="message"]'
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
    <section
      id="services"
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-gray-50"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-gray-900 mb-6 tracking-tight">
              {t("our_services")}
            </h2>
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-primary rounded-full" />
              <div className="h-2 w-2 bg-primary rounded-full ring-4 ring-primary/20" />
              <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-primary rounded-full" />
            </div>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed px-4">
              {t("our_services_desc")}
            </p>
          </motion.div>
        </div>

        {/* Services grid - RESPONSIVE với auto-fit */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
          className="lg:gap-8"
        >
          {services.map((service, index) => {
            return (
              <motion.article
                key={index}
                variants={item}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group relative flex flex-col bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out border border-gray-100 hover:border-transparent backdrop-blur-sm overflow-hidden"
              >
                {/* Subtle colored border and background tint on hover */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 z-20",
                    service.accent === "emerald"
                      ? "border-emerald-500/50"
                      : service.accent === "blue"
                      ? "border-blue-500/50"
                      : service.accent === "violet"
                      ? "border-violet-500/50"
                      : service.accent === "orange"
                      ? "border-orange-500/50"
                      : "border-rose-500/50"
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none",
                    service.accent === "emerald"
                      ? "bg-emerald-500"
                      : service.accent === "blue"
                      ? "bg-blue-500"
                      : service.accent === "violet"
                      ? "bg-violet-500"
                      : service.accent === "orange"
                      ? "bg-orange-500"
                      : "bg-rose-500"
                  )}
                />

                {/* Image container */}
                <div className="relative w-full h-48 sm:h-56 md:h-60 overflow-hidden rounded-t-3xl">
                  <img
                    src={service.image}
                    alt={t(service.title)}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${service.gradientFrom} to-transparent opacity-60 mix-blend-multiply group-hover:opacity-40 transition-opacity duration-500`}
                  />
                  {/* Number tag */}
                  <div className="absolute top-4 right-4">
                    <div className="backdrop-blur-md bg-white/80 rounded-full px-3 py-1.5 shadow-sm border border-white/30">
                      <span className="text-xs font-mono font-bold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                        0{index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 pt-10 flex-1 flex flex-col relative z-10">
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {t(service.title)}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-800 text-sm sm:text-base leading-relaxed flex-1 transition-colors duration-300 line-clamp-4 overflow-hidden">
                    {t(service.description)}
                  </p>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setSelectedService(service)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-0.5 hover:bg-primary/95"
                  >
                    {tCommon("learnMore")}
                    <i className="fas fa-arrow-right text-[0.7rem]" />
                  </Button>
                </div>

                {/* Decorative corner */}
                <div
                  className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${service.gradientFrom} ${service.gradientTo} opacity-0 group-hover:opacity-10 rounded-bl-3xl transition-opacity duration-500 pointer-events-none`}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {selectedService ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="relative w-full max-w-[min(100vw-1.5rem,56rem)] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-[2rem] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm hover:bg-slate-100"
              >
                <span className="text-xl">×</span>
              </button>
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={selectedService.image}
                  alt={t(selectedService.title)}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${selectedService.gradientFrom} to-transparent opacity-70`} />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
                  {t(selectedService.title)}
                </h3>
                <p className="mt-5 text-gray-700 text-base leading-8 sm:text-lg sm:leading-9">
                  {t(selectedService.description)}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    onClick={() => requestService(selectedService.title)}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition"
                  >
                    {tCommon("contactNow")}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    {tCommon("close") ?? "Close"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center mt-16 md:mt-20"
          >
            <Button
              onClick={() => smoothScrollTo("contact")}
              className="group relative bg-primary hover:bg-primary/90 text-white font-semibold py-3.5 px-8 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 active:translate-y-0 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                {tCommon("contactNow")}
                <i className="fas fa-arrow-right transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}