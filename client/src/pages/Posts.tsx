import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

interface PublicPost {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string | null;
  createdAt: string;
}

export default function Posts() {
  const { t } = useTranslation("blogSection");
  const { data: posts = [], isLoading } = useQuery<PublicPost[]>({
    queryKey: ["/api/posts"],
  });

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-[60vh]">
        <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-5xl font-bold font-heading mb-3">
              {t("page_title", "Bài chia sẻ")}
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto">
              {t(
                "page_subtitle",
                "Cập nhật kiến thức, kinh nghiệm và xu hướng mới nhất về công nghệ thực phẩm.",
              )}
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          {isLoading ? (
            <div className="text-center text-gray-500 py-20">Đang tải...</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              {t("empty", "Chưa có bài viết nào.")}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`} className="block h-full">
                  <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full">
                    <div className="w-full h-48 overflow-hidden bg-gray-100">
                      {post.imageUrl ? (
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <i className="fas fa-newspaper text-4xl" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <p className="text-xs text-gray-500 mb-2">
                        {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                      </p>
                      <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
                      <div className="mt-4 text-primary font-semibold inline-flex items-center">
                        {t("read_more", "Đọc tiếp")}{" "}
                        <i className="fas fa-arrow-right ml-2 text-sm" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
