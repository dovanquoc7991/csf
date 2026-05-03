import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import suMenh from "@/imgs/suMenh.jpg";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

export default function VisionSection() {
  const visionPoints = ["goal_1", "goal_2", "goal_3", "goal_4"];
  const { t } = useTranslation("visionSection");
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax cho background và ảnh
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], ["5%", "0%", "5%"]);

  // Animation variants cho danh sách mục tiêu – hiệu ứng tuần tự rất mượt
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40, filter: "blur(8px)" },
    show: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  // Hiệu ứng hover cho từng mục tiêu
  const itemHover = {
    scale: 1.02,
    x: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255,255,255,0.4)",
    transition: { type: "spring", stiffness: 400, damping: 15 },
  };

  return (
    <section
      ref={containerRef}
      id="vision"
      className="relative py-24 md:py-32 bg-gradient-to-br from-primary via-emerald-800 to-primary text-white overflow-hidden"
    >
      {/* Background animated particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/10 rounded-full"
            style={{
              width: Math.random() * 6 + 2 + "px",
              height: Math.random() * 6 + 2 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Blur light orbs chuyển động chậm */}
      <motion.div
        className="absolute -top-40 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Lưới pattern di chuyển parallax */}
      <motion.div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ y: bgY }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeader badge={t("vision")} title={t("vision")} light />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Cột nội dung */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h3
              className="text-3xl md:text-4xl font-bold font-heading mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {t("future_heading")}
            </motion.h3>

            <motion.p
              className="text-base md:text-lg mb-5 leading-relaxed text-white/90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {t("future_desc1")}
            </motion.p>

            <motion.p
              className="text-base md:text-lg mb-10 leading-relaxed text-white/90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {t("future_desc2")}
            </motion.p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-4"
            >
              {visionPoints.map((point, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={itemHover}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-5 py-4 transition-all duration-300 cursor-default group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-yellow-300 text-gray-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-check text-lg font-bold" />
                  </div>
                  <p className="text-white/95 font-medium text-base md:text-lg">
                    {t(point)}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Cột hình ảnh với hiệu ứng nổi bật */}
          <motion.div
            style={{ scale: imageScale, y: imageY }}
            className="relative"
          >
            {/* Khung viền gradient động */}
            <motion.div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-accent via-yellow-300 to-accent opacity-70 blur-lg"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={suMenh}
                alt="Tầm nhìn CSF Solution"
                className="w-full h-auto object-cover aspect-[4/3] rounded-3xl"
              />
              {/* Overlay chuyển động nhẹ */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
              />
            </div>

            {/* Card nổi lơ lửng với hiệu ứng bay */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8, type: "spring", stiffness: 200 }}
              className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 z-20"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white/95 backdrop-blur-md text-gray-900 rounded-2xl shadow-2xl p-5 max-w-[280px] border border-white/30"
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-emerald-500 text-white flex items-center justify-center shadow-lg"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <i className="fas fa-bullseye text-xl" />
                  </motion.div>
                  <div className="font-bold text-base tracking-tight">
                    {t("vision_card_title", "Mục tiêu 2030")}
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {t(
                    "vision_card_desc",
                    "Trở thành đối tác tin cậy hàng đầu về tư vấn công nghệ thực phẩm tại Việt Nam."
                  )}
                </p>
                {/* Dấu gạch chân động */}
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-r from-accent to-transparent mt-3"
                  animate={{ width: ["0%", "50%", "0%"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}