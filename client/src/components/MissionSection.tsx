import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

export default function MissionSection() {
  const { t } = useTranslation("missonSection");

  const missionPoints = [
    {
      icon: "fas fa-seedling",
      title: "sustainable_development",
      description: "sustainable_development_desc",
      gradient: "from-emerald-500 to-green-500",
    },
    {
      icon: "fas fa-users",
      title: "community_development",
      description: "community_development_desc",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: "fas fa-hand-holding-heart",
      title: "quality_products",
      description: "quality_products_desc",
      gradient: "from-rose-500 to-pink-500",
    },
  ];

  return (
    <section
      id="mission"
      className="relative py-20 md:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #16a34a 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container mx-auto px-4 relative">
        <SectionHeader
          badge={t("our_mission")}
          title={t("our_mission")}
        />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative bg-gradient-to-br from-primary via-emerald-600 to-primary rounded-3xl p-8 md:p-14 shadow-2xl overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />

            <div className="absolute top-6 left-6 text-7xl text-white/15 font-serif leading-none">
              "
            </div>
            <div className="absolute bottom-6 right-6 text-7xl text-white/15 font-serif leading-none rotate-180">
              "
            </div>

            <div className="relative">
              <p className="text-lg md:text-2xl text-white leading-relaxed text-center font-medium px-6 md:px-12">
                {t("our_mission_desc")}
              </p>
            </div>
          </motion.div>

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {missionPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="group relative bg-white p-7 rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              >
                <div
                  className={`absolute inset-x-0 -top-px h-1 bg-gradient-to-r ${point.gradient} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${point.gradient} text-white flex items-center justify-center mb-5 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                >
                  <i className={`${point.icon} text-2xl`} />
                </div>
                <h3 className="text-lg md:text-xl font-bold font-heading text-center mb-3 text-gray-900">
                  {t(point.title)}
                </h3>
                <p className="text-gray-600 text-center text-sm leading-relaxed">
                  {t(point.description)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
