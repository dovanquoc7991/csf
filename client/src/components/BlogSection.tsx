import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

interface PublicPost {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string | null;
  createdAt: string;
}

export default function BlogSection() {
  const { t } = useTranslation("blogSection");
  const { data: posts = [] } = useQuery<PublicPost[]>({
    queryKey: ["/api/posts"],
  });

  if (posts.length === 0) return null;

  const featured = posts.slice(0, 3);

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            {t("badge", "Tin tức & chia sẻ")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            {t("section_title", "Bài viết mới nhất")}
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            {t(
              "section_subtitle",
              "Cập nhật xu hướng, kiến thức và kinh nghiệm thực tiễn từ các chuyên gia của CSF.",
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((post) => (
            <Link key={post.id} href={`/posts/${post.id}`} className="block h-full">
              <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full hover:-translate-y-1">
                <div className="w-full h-48 overflow-hidden bg-gray-100 relative">
                  {post.imageUrl ? (
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <i className="fas fa-newspaper text-4xl" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-white/95 text-primary text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 text-primary font-semibold inline-flex items-center">
                    {t("read_more", "Đọc tiếp")}{" "}
                    <i className="fas fa-arrow-right ml-2 text-sm group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/posts">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg">
              {t("view_all", "Xem tất cả bài viết")}{" "}
              <i className="fas fa-arrow-right ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
