import { useQuery } from "@tanstack/react-query";
import { Link, useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

interface PublicPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
}

export default function PostDetail() {
  const [, params] = useRoute("/posts/:id");
  const id = params?.id;

  const { data: post, isLoading, isError } = useQuery<PublicPost>({
    queryKey: [`/api/posts/${id}`],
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
            <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
              <div className="container mx-auto px-4 max-w-4xl">
                <Link
                  href="/posts"
                  className="text-white/80 hover:text-white text-sm inline-flex items-center mb-4"
                >
                  <i className="fas fa-arrow-left mr-2" /> Tất cả bài viết
                </Link>
                <h1 className="text-3xl md:text-5xl font-bold font-heading mb-4">
                  {post.title}
                </h1>
                <p className="text-white/80">
                  {new Date(post.createdAt).toLocaleDateString("vi-VN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </section>

            <article className="container mx-auto px-4 py-12 max-w-4xl">
              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg mb-8"
                />
              )}
              <p className="text-lg text-gray-600 italic border-l-4 border-primary pl-4 mb-8">
                {post.excerpt}
              </p>
              <div className="prose prose-lg max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed">
                {post.content}
              </div>
            </article>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
