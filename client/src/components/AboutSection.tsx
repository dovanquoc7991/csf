import { motion } from "framer-motion";
import companyIntroduce from "@/imgs/companyIntroduce.jpg";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  const { t: tAbout } = useTranslation("aboutSection");

  const features = [
    {
      icon: "fas fa-check-circle",
      title: tAbout("quality"),
      desc: tAbout("quality_desc"),
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: "fas fa-leaf",
      title: tAbout("sustainability"),
      desc: tAbout("sustainability_desc"),
      gradient: "from-green-500 to-lime-500",
    },
    {
      icon: "fas fa-handshake",
      title: tAbout("trusted_partner"),
      desc: tAbout("trusted_partner_desc"),
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <SectionHeader
          badge={tAbout("aboutUs")}
          title={tAbout("aboutUs")}
          subtitle={tAbout("company_description")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-gradient-to-br from-primary to-emerald-500 -z-10" />
            <img
              src={companyIntroduce}
              alt="CSF Solution"
              className="relative rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100 max-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white">
                  <i className="fas fa-award text-xl" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">10+</div>
                  <div className="text-xs text-gray-500 font-medium">
                    {tAbout("stat_label", "Năm kinh nghiệm")}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-gray-900 mb-4">
              {tAbout("basic_information")}
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {tAbout("company_info")}
            </p>

            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i, duration: 0.5 }}
                  className="group flex items-start gap-4 p-4 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 bg-white"
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <i className={`${f.icon} text-lg`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base md:text-lg font-bold text-gray-900 mb-1">
                      {f.title}
                    </h4>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
