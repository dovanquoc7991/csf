import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

interface PublicPost {
  id: number;
  title: string;
  excerpt: string;
  image: string | null;
  created_at: string;
}

export default function Posts() {
  const { t } = useTranslation("blogSection");
  const { data: posts = [], isLoading } = useQuery<PublicPost[]>({
    queryKey: ["http://localhost:8000/api/posts"],
  });

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-[60vh]">
        <section className="relative bg-gradient-to-br from-primary via-emerald-700 to-primary text-white py-20 md:py-24 overflow-hidden">
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="container mx-auto px-4 text-center relative">
            <span className="inline-flex items-center text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-5 bg-white/15 text-white border border-white/30 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
              CSF Blog
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
              {t("page_title", "Bài chia sẻ")}
            </h1>
            <p className="text-white/85 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              {t(
                "page_subtitle",
                "Cập nhật kiến thức, kinh nghiệm và xu hướng mới nhất về công nghệ thực phẩm.",
              )}
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          {isLoading ? (
            <div className="text-center text-gray-500 py-20">
              <i className="fas fa-spinner fa-spin text-3xl text-primary" />
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              <i className="fas fa-inbox text-5xl text-gray-300 mb-4 block" />
              {t("empty", "Chưa có bài viết nào.")}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: (idx % 6) * 0.08, duration: 0.5 }}
                >
                  <Link href={`/posts/${post.id}`} className="block h-full">
                    <Card className="group overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full border border-gray-100 rounded-2xl">
                      <div className="relative w-full h-52 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <i className="fas fa-newspaper text-5xl" />
                          </div>
                        )}
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                          <i className="fas fa-calendar-alt text-primary mr-1" />
                          {new Date(post.created_at).toLocaleDateString("vi-VN")}
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg md:text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                          {post.excerpt}
                        </p>
                        <div className="text-primary font-semibold inline-flex items-center text-sm group-hover:gap-3 gap-2 transition-all">
                          {t("read_more", "Đọc tiếp")}
                          <i className="fas fa-arrow-right text-xs" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
