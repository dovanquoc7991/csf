import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
  rating: number;
}

const AVATAR_GRADIENTS = [
  "from-emerald-500 to-teal-500",
  "from-blue-500 to-indigo-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-purple-500 to-fuchsia-500",
];

export default function TestimonialsSection() {
  const { t } = useTranslation("testimonnialsSection");
  const { data: testimonials = [] } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials/xxx"],
  });

  const fallback: Testimonial[] = [
    {
      id: 1,
      name: t("users.name.1"),
      position: t("users.pos.1"),
      content: t("users.comment.1"),
      rating: 5,
    },
    {
      id: 2,
      name: t("users.name.2"),
      position: t("users.pos.2"),
      content: t("users.comment.2"),
      rating: 5,
    },
    {
      id: 3,
      name: t("users.name.3"),
      position: t("users.pos.3"),
      content: t("users.comment.3"),
      rating: 4.5,
    },
  ];

  const list = testimonials.length > 0 ? testimonials : fallback;

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <SectionHeader
          badge={t("testimonial_title")}
          title={t("testimonial_title")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {list.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              position={testimonial.position}
              content={testimonial.content}
              rating={testimonial.rating}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  name: string;
  position: string;
  content: string;
  rating: number;
  index: number;
}

function TestimonialCard({
  name,
  position,
  content,
  rating,
  index,
}: TestimonialCardProps) {
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`star-${i}`} className="fas fa-star" />);
    }
    if (hasHalfStar) {
      stars.push(<i key="half-star" className="fas fa-star-half-alt" />);
    }
    return stars;
  };

  const initials = name
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      <Card className="relative bg-white p-7 rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-300 border border-gray-100 h-full overflow-hidden group">
        <div className="absolute top-4 right-4 text-5xl text-primary/10 group-hover:text-primary/20 transition-colors">
          <i className="fas fa-quote-right" />
        </div>
        <CardContent className="p-0 relative">
          <div className="flex items-center gap-1 text-accent mb-4 text-sm">
            {renderStars()}
          </div>
          <p className="text-gray-700 mb-6 leading-relaxed text-sm md:text-base min-h-[80px]">
            "{content}"
          </p>
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center font-bold shadow-md`}
            >
              {initials || <i className="fas fa-user" />}
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">
                {name}
              </h4>
              <p className="text-xs md:text-sm text-gray-500">{position}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
