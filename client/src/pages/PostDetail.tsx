import { useQuery } from "@tanstack/react-query";
import { Link, useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

interface PublicPost {
  id: number;
  title: string;
  excerpt: string;
  fullContent: string;
  image: string | null;
  created_at: string;
}

export default function PostDetail() {
  const [, params] = useRoute("/posts/:id");
  const id = params?.id;

  const { data: post, isLoading, isError } = useQuery<PublicPost>({
    queryKey: [`http://localhost:8000/api/posts/${id}`],
    enabled: !!id,
  });

  return (
    <>
      <Header />
      <main className="bg-white min-h-[60vh]">
        {isLoading && (
          <div className="container mx-auto px-4 py-20 text-center text-gray-500">
            Đang tải...
          </div>
        )}

        {!isLoading && (isError || !post) && (
          <div className="container mx-auto px-4 py-20 text-center">
            <p className="text-gray-500 mb-4">Không tìm thấy bài viết.</p>
            <Link href="/posts">
              <Button>Quay lại danh sách</Button>
            </Link>
          </div>
        )}

        {post && (
          <>
            <section className="relative bg-gradient-to-br from-primary via-emerald-700 to-primary text-white py-20 md:py-24 overflow-hidden">
              <div className="absolute -top-32 -right-20 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
              <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
              <div className="container mx-auto px-4 max-w-4xl relative">
                <Link
                  href="/posts"
                  className="text-white/85 hover:text-white text-sm inline-flex items-center mb-6 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full hover:bg-white/20 transition-all"
                >
                  <i className="fas fa-arrow-left mr-2" /> Tất cả bài viết
                </Link>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-heading mb-5 leading-tight">
                  {post.title}
                </h1>
                <div className="flex items-center gap-3 text-white/85 text-sm">
                  <i className="fas fa-calendar-alt text-accent" />
                  {new Date(post.created_at).toLocaleDateString("vi-VN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </section>

            <article className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 md:h-[420px] object-cover rounded-3xl shadow-2xl mb-10 -mt-20 md:-mt-24 relative z-10 border-4 border-white"
                />
              )}
              <p className="text-lg text-gray-700 italic border-l-4 border-primary pl-5 mb-10 bg-gradient-to-r from-primary/5 to-transparent py-4 rounded-r-lg">
                {post.excerpt}
              </p>
              <div 
                className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.fullContent }}
              />
            </article>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
