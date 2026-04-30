import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import logo from "@/imgs/log.png";

interface AdminPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string | null;
  published: boolean;
  createdAt: string;
}

export default function Admin() {
  const { user, loading, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [editing, setEditing] = useState<AdminPost | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      setLocation("/admin/login");
    }
  }, [user, loading, setLocation]);

  const { data: posts = [], isLoading } = useQuery<AdminPost[]>({
    queryKey: ["/api/admin/posts"],
    enabled: !!user && user.role === "admin",
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({ title: "Đã xoá bài viết" });
    },
  });

  const togglePublish = useMutation({
    mutationFn: async (post: AdminPost) => {
      await apiRequest("PUT", `/api/admin/posts/${post.id}`, {
        published: !post.published,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Đang tải…</div>
      </div>
    );
  }

  const handleEdit = (p: AdminPost) => {
    setEditing(p);
    setShowForm(true);
  };

  const handleNew = () => {
    setEditing(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="CSF" className="h-9 w-auto" />
            <div>
              <div className="font-bold text-gray-900">Bảng quản trị CSF</div>
              <div className="text-xs text-gray-500">Xin chào, {user.username}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setLocation("/")}>
              Về trang chủ
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                await logout();
                setLocation("/admin/login");
              }}
            >
              Đăng xuất
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bài viết chia sẻ</h1>
            <p className="text-sm text-gray-500">
              Quản lý các bài chia sẻ hiển thị trên trang chủ và mục blog.
            </p>
          </div>
          <Button onClick={handleNew}>
            <i className="fas fa-plus mr-2" /> Tạo bài viết
          </Button>
        </div>

        {showForm && (
          <PostEditor
            initial={editing}
            onClose={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        )}

        <Card>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 text-center text-gray-500">Đang tải…</div>
            ) : posts.length === 0 ? (
              <div className="p-10 text-center text-gray-500">
                Chưa có bài viết nào. Bấm <strong>Tạo bài viết</strong> để bắt đầu.
              </div>
            ) : (
              <div className="divide-y">
                {posts.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 flex flex-col md:flex-row md:items-center gap-4"
                  >
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="w-full md:w-32 h-24 object-cover rounded-md"
                      />
                    ) : (
                      <div className="w-full md:w-32 h-24 bg-gray-100 rounded-md flex items-center justify-center text-gray-300">
                        <i className="fas fa-image text-2xl" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {p.title}
                        </h3>
                        {!p.published && (
                          <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                            Nháp
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2">{p.excerpt}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(p.createdAt).toLocaleString("vi-VN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 mr-2">
                        <span className="text-xs text-gray-500">Hiển thị</span>
                        <Switch
                          checked={p.published}
                          onCheckedChange={() => togglePublish.mutate(p)}
                        />
                      </div>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(p)}>
                        <i className="fas fa-edit mr-1" /> Sửa
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (confirm("Xoá bài viết này?")) {
                            deleteMutation.mutate(p.id);
                          }
                        }}
                      >
                        <i className="fas fa-trash mr-1 text-red-600" /> Xoá
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function PostEditor({
  initial,
  onClose,
}: {
  initial: AdminPost | null;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [published, setPublished] = useState(initial?.published ?? true);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = {
        title: title.trim(),
        excerpt: excerpt.trim(),
        content: content.trim(),
        imageUrl: imageUrl.trim() || null,
        published,
      };
      if (initial) {
        await apiRequest("PUT", `/api/admin/posts/${initial.id}`, body);
        toast({ title: "Đã cập nhật bài viết" });
      } else {
        await apiRequest("POST", "/api/admin/posts", body);
        toast({ title: "Đã tạo bài viết" });
      }
      queryClient.invalidateQueries({ queryKey: ["/api/admin/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      onClose();
    } catch (err: any) {
      toast({
        title: "Có lỗi xảy ra",
        description: err.message ?? "Vui lòng thử lại",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="mb-6 border-primary/30">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">
            {initial ? "Cập nhật bài viết" : "Tạo bài viết mới"}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <i className="fas fa-times" />
          </Button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tiêu đề
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Nhập tiêu đề bài viết"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ảnh đại diện (URL)
            </label>
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tóm tắt
            </label>
            <Textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
              rows={2}
              placeholder="Tóm tắt ngắn gọn nội dung bài viết"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nội dung
            </label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={10}
              placeholder="Viết nội dung bài chia sẻ tại đây..."
            />
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={published} onCheckedChange={setPublished} />
            <span className="text-sm text-gray-700">
              {published ? "Hiển thị công khai" : "Lưu nháp"}
            </span>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Huỷ
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Đang lưu..." : initial ? "Cập nhật" : "Đăng bài"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
