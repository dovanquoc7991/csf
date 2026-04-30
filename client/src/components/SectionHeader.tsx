import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  light = false,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {badge && (
        <span
          className={cn(
            "inline-flex items-center text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-4",
            light
              ? "bg-white/15 text-white border border-white/30 backdrop-blur-sm"
              : "bg-primary/10 text-primary border border-primary/20",
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full mr-2",
              light ? "bg-accent" : "bg-primary",
            )}
          />
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-5 leading-tight",
          light ? "text-white" : "text-gray-900",
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "h-1 w-16 rounded-full bg-gradient-to-r mb-6",
          light
            ? "from-accent to-yellow-300"
            : "from-primary to-emerald-400",
          align === "center" ? "mx-auto" : "",
        )}
      />
      {subtitle && (
        <p
          className={cn(
            "max-w-3xl text-base md:text-lg leading-relaxed",
            light ? "text-white/85" : "text-gray-600",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
