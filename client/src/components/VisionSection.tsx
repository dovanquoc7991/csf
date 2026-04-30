import { motion } from "framer-motion";
import suMenh from "@/imgs/suMenh.jpg";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

export default function VisionSection() {
  const visionPoints = ["goal_1", "goal_2", "goal_3", "goal_4"];
  const { t } = useTranslation("visionSection");

  return (
    <section
      id="vision"
      className="relative py-20 md:py-28 bg-gradient-to-br from-primary via-emerald-700 to-primary text-white overflow-hidden"
    >
      <div className="absolute -top-32 -right-20 w-[500px] h-[500px] rounded-full bg-accent/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-4 relative">
        <SectionHeader
          badge={t("vision")}
          title={t("vision")}
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h3 className="text-2xl md:text-3xl font-bold font-heading mb-6">
              {t("future_heading")}
            </h3>
            <p className="text-base md:text-lg mb-5 leading-relaxed text-white/90">
              {t("future_desc1")}
            </p>
            <p className="text-base md:text-lg mb-8 leading-relaxed text-white/90">
              {t("future_desc2")}
            </p>

            <div className="space-y-3">
              {visionPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-3 hover:bg-white/15 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-yellow-300 text-gray-900 flex items-center justify-center shadow-md">
                    <i className="fas fa-check font-bold" />
                  </div>
                  <p className="text-white/95 font-medium">{t(point)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-accent/30 -z-10" />
            <img
              src={suMenh}
              alt="Tầm nhìn CSF Solution"
              className="rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white text-gray-900 rounded-2xl shadow-2xl p-5 max-w-[260px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-emerald-500 text-white flex items-center justify-center">
                  <i className="fas fa-bullseye" />
                </div>
                <div className="font-bold text-sm">
                  {t("vision_card_title", "Mục tiêu 2030")}
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {t(
                  "vision_card_desc",
                  "Trở thành đối tác tin cậy hàng đầu về tư vấn công nghệ thực phẩm tại Việt Nam.",
                )}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
