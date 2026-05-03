import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/utils";
import companyIntroduce from "@/imgs/companyIntroduce.jpg";
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t: tHero } = useTranslation("heroSection");
  const { t: tCommon } = useTranslation("common");

  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{ minHeight: "85vh" }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${companyIntroduce})` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-primary/70"></div>

      <div className="relative z-10 container mx-auto px-4 h-full min-h-[85vh] flex items-center py-20">
        <div className="max-w-3xl text-white">
          {/* <span className="inline-flex items-center bg-white/15 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <i className="fas fa-leaf text-accent mr-2"></i>
            CSF Solution · Food Tech Consulting
          </span> */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 leading-tight">
            {tHero("company_full_name")}
          </h1>
          <p className="text-lg md:text-2xl mb-8 text-white/90 leading-relaxed">
            {tHero("tagline")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              className="bg-accent hover:bg-accent/90 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              onClick={() => smoothScrollTo("about")}
            >
              {tCommon("learnMore")} <i className="fas fa-arrow-right ml-2"></i>
            </Button>
            <Button
              variant="outline"
              className="bg-transparent hover:bg-white/15 text-white border-2 border-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
              onClick={() => smoothScrollTo("contact")}
            >
              {tCommon("contactNow")}
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl">
            {[
              { value: "10+", label: tHero("stat_experience", "Năm kinh nghiệm") },
              { value: "100+", label: tHero("stat_clients", "Khách hàng tin dùng") },
              { value: "50+", label: tHero("stat_projects", "Dự án triển khai") },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-4 text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-accent">
                  {s.value}
                </div>
                <div className="text-xs md:text-sm text-white/80 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => smoothScrollTo("about")}
        aria-label="Scroll down"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 hover:text-white flex-col items-center animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest mb-1">Scroll</span>
        <i className="fas fa-chevron-down"></i>
      </button>
    </section>
  );
}
