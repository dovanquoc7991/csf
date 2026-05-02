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
import { cn } from "@/lib/utils";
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

interface Subscriber {
  id: number;
  email: string;
  name: string | null;
  createdAt: string;
}

type View = "dashboard" | "posts" | "new-post" | "edit-post" | "subscribers";

const NAV_ITEMS = [
  {
    label: "Tổng quan",
    icon: "fas fa-th-large",
    view: "dashboard" as View,
    group: "main",
  },
  {
    label: "Danh sách bài viết",
    icon: "fas fa-newspaper",
    view: "posts" as View,
    group: "posts",
  },
  {
    label: "Tạo bài viết mới",
    icon: "fas fa-plus-circle",
    view: "new-post" as View,
    group: "posts",
  },
  {
    label: "Người đăng ký newsletter",
    icon: "fas fa-envelope-open-text",
    view: "subscribers" as View,
    group: "newsletter",
  },
];

export default function Admin() {
  const { user, loading, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [view, setView] = useState<View>("dashboard");
  const [editingPost, setEditingPost] = useState<AdminPost | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      setLocation("/admin/login");
    }
  }, [user, loading, setLocation]);

  const { data: posts = [], isLoading: postsLoading } = useQuery<AdminPost[]>({
    queryKey: ["/api/admin/posts"],
    enabled: !!user && user.role === "admin",
  });

  const { data: subscribers = [], isLoading: subLoading } = useQuery<Subscriber[]>({
    queryKey: ["/api/admin/newsletter"],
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center gap-3 text-gray-500">
          <i className="fas fa-spinner fa-spin" />
          Đang tải…
        </div>
      </div>
    );
  }

  const handleEdit = (p: AdminPost) => {
    setEditingPost(p);
    setView("edit-post");
  };

  const handleNavClick = (v: View) => {
    if (v !== "edit-post") setEditingPost(null);
    setView(v);
    setSidebarOpen(false);
  };

  const publishedCount = posts.filter((p) => p.published).length;
  const draftCount = posts.filter((p) => !p.published).length;

  return (
    <div className="min-h-screen flex bg-gray-100 font-sans">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-200 z-30 flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
          <img
            src={logo}
            alt="CSF"
            className="h-10 w-auto bg-primary/5 rounded-lg p-1"
          />
          <div>
            <div className="font-extrabold text-gray-900 text-sm leading-tight">
              CSF SOLUTION
            </div>
            <div className="text-xs text-primary font-semibold">Admin</div>
          </div>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          <NavGroup label="Tổng quan" />
          {NAV_ITEMS.filter((n) => n.group === "main").map((item) => (
            <NavItem
              key={item.view}
              item={item}
              active={view === item.view}
              onClick={() => handleNavClick(item.view)}
            />
          ))}

          <NavGroup label="Bài viết" />
          {NAV_ITEMS.filter((n) => n.group === "posts").map((item) => (
            <NavItem
              key={item.view}
              item={item}
              active={view === item.view || (item.view === "posts" && view === "edit-post")}
              onClick={() => handleNavClick(item.view)}
            />
          ))}

          <NavGroup label="Newsletter" />
          {NAV_ITEMS.filter((n) => n.group === "newsletter").map((item) => (
            <NavItem
              key={item.view}
              item={item}
              active={view === item.view}
              onClick={() => handleNavClick(item.view)}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-2">
          <button
            onClick={() => setLocation("/")}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            <i className="fas fa-home w-4 text-center" />
            Về trang chủ
          </button>
          <button
            onClick={async () => {
              await logout();
              setLocation("/admin/login");
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <i className="fas fa-sign-out-alt w-4 text-center" />
            Đăng xuất
          </button>
        </div>
      </aside>

      <div className="lg:ml-60 flex-1 flex flex-col min-h-screen">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-gray-600 hover:text-primary"
              onClick={() => setSidebarOpen(true)}
            >
              <i className="fas fa-bars text-xl" />
            </button>
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">
                Khu vực Admin
              </div>
              <div className="text-sm font-semibold text-gray-800">
                Xin chào, {user.username}
              </div>
            </div>
          </div>
          {(view === "posts" || view === "dashboard") && (
            <Button
              onClick={() => handleNavClick("new-post")}
              className="bg-primary hover:bg-primary/90 text-white rounded-xl text-sm"
            >
              <i className="fas fa-plus mr-2" />
              Tạo bài viết
            </Button>
          )}
        </header>

        <main className="flex-1 p-5 md:p-8">
          {view === "dashboard" && (
            <DashboardView
              posts={posts}
              publishedCount={publishedCount}
              draftCount={draftCount}
              subscriberCount={subscribers.length}
              loading={postsLoading}
              onGoToPosts={() => handleNavClick("posts")}
              onGoToNew={() => handleNavClick("new-post")}
              onGoToSubs={() => handleNavClick("subscribers")}
            />
          )}

          {view === "posts" && (
            <PostsView
              posts={posts}
              loading={postsLoading}
              onEdit={handleEdit}
              onDelete={(id) => {
                if (confirm("Xoá bài viết này?")) deleteMutation.mutate(id);
              }}
              onToggle={(p) => togglePublish.mutate(p)}
            />
          )}

          {(view === "new-post" || view === "edit-post") && (
            <PostEditor
              initial={view === "edit-post" ? editingPost : null}
              onClose={() => handleNavClick("posts")}
              toast={toast}
            />
          )}

          {view === "subscribers" && (
            <SubscribersView
              subscribers={subscribers}
              loading={subLoading}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function NavGroup({ label }: { label: string }) {
  return (
    <div className="px-4 pt-5 pb-1.5">
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
        {label}
      </span>
    </div>
  );
}

function NavItem({
  item,
  active,
  onClick,
}: {
  item: (typeof NAV_ITEMS)[0];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl text-sm font-medium transition-all duration-150",
        "w-[calc(100%-16px)]",
        active
          ? "bg-primary text-white shadow-md shadow-primary/30"
          : "text-gray-600 hover:bg-gray-50 hover:text-primary",
      )}
    >
      <i className={cn(item.icon, "w-4 text-center flex-shrink-0")} />
      {item.label}
    </button>
  );
}

function StatCard({
  label,
  value,
  icon,
  sub,
  color,
  onClick,
}: {
  label: string;
  value: number | string;
  icon: string;
  sub?: string;
  color: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start justify-between",
        onClick && "cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all",
      )}
    >
      <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className={cn("text-3xl font-bold", color)}>{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-white",
          color === "text-gray-900" ? "bg-gray-200" : "",
          color === "text-primary" ? "bg-primary/10" : "",
          color === "text-emerald-600" ? "bg-emerald-100" : "",
          color === "text-amber-600" ? "bg-amber-100" : "",
          color === "text-blue-600" ? "bg-blue-100" : "",
          color === "text-red-600" ? "bg-red-100" : "",
        )}
      >
        <i className={cn(icon, "text-xl",
          color === "text-primary" ? "text-primary" : "",
          color === "text-emerald-600" ? "text-emerald-600" : "",
          color === "text-amber-600" ? "text-amber-600" : "",
          color === "text-blue-600" ? "text-blue-600" : "",
          color === "text-red-600" ? "text-red-600" : "",
        )} />
      </div>
    </div>
  );
}

function DashboardView({
  posts,
  publishedCount,
  draftCount,
  subscriberCount,
  loading,
  onGoToPosts,
  onGoToNew,
  onGoToSubs,
}: {
  posts: AdminPost[];
  publishedCount: number;
  draftCount: number;
  subscriberCount: number;
  loading: boolean;
  onGoToPosts: () => void;
  onGoToNew: () => void;
  onGoToSubs: () => void;
}) {
  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Tổng quan</h1>
        <p className="text-gray-500 text-sm mt-1">Thống kê hệ thống CSF Solution</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Tổng bài viết"
          value={loading ? "…" : posts.length}
          icon="fas fa-newspaper"
          color="text-primary"
          onClick={onGoToPosts}
        />
        <StatCard
          label="Đã đăng"
          value={loading ? "…" : publishedCount}
          icon="fas fa-check-circle"
          color="text-emerald-600"
          onClick={onGoToPosts}
        />
        <StatCard
          label="Bản nháp"
          value={loading ? "…" : draftCount}
          icon="fas fa-pencil-alt"
          color="text-amber-600"
          onClick={onGoToPosts}
        />
        <StatCard
          label="Người đăng ký"
          value={loading ? "…" : subscriberCount}
          icon="fas fa-users"
          color="text-blue-600"
          onClick={onGoToSubs}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Bài viết gần đây</h2>
            <button
              onClick={onGoToPosts}
              className="text-xs text-primary hover:underline font-medium"
            >
              Xem tất cả →
            </button>
          </div>
          {posts.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <i className="fas fa-inbox text-4xl mb-3 block" />
              Chưa có bài viết nào
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {posts.slice(0, 5).map((p) => (
                <div key={p.id} className="py-3 flex items-center gap-3">
                  <div className={cn(
                    "flex-shrink-0 w-2 h-2 rounded-full",
                    p.published ? "bg-emerald-500" : "bg-amber-400",
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800 truncate">
                      {p.title}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "text-[11px] font-semibold px-2.5 py-0.5 rounded-full",
                      p.published
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700",
                    )}
                  >
                    {p.published ? "Đã đăng" : "Nháp"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-bold text-gray-900 mb-4">Thao tác nhanh</h2>
          <div className="space-y-3">
            <button
              onClick={onGoToNew}
              className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-primary/30 text-primary hover:bg-primary/5 transition-colors text-sm font-medium"
            >
              <i className="fas fa-plus-circle text-lg" />
              Tạo bài viết mới
            </button>
            <button
              onClick={onGoToPosts}
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              <i className="fas fa-list-ul text-gray-400" />
              Quản lý bài viết
            </button>
            <button
              onClick={onGoToSubs}
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              <i className="fas fa-envelope text-gray-400" />
              Xem người đăng ký
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              <i className="fas fa-external-link-alt text-gray-400" />
              Xem trang web
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function PostsView({
  posts,
  loading,
  onEdit,
  onDelete,
  onToggle,
}: {
  posts: AdminPost[];
  loading: boolean;
  onEdit: (p: AdminPost) => void;
  onDelete: (id: number) => void;
  onToggle: (p: AdminPost) => void;
}) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Danh sách bài viết
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Quản lý các bài chia sẻ hiển thị trên website.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-400">
            <i className="fas fa-spinner fa-spin text-2xl mb-2 block" />
            Đang tải…
          </div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center">
            <i className="fas fa-inbox text-5xl text-gray-200 mb-3 block" />
            <p className="text-gray-500 mb-1">Chưa có bài viết nào.</p>
            <p className="text-sm text-gray-400">
              Sử dụng nút "Tạo bài viết" để bắt đầu.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {posts.map((p) => (
              <div
                key={p.id}
                className="flex flex-col md:flex-row md:items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors"
              >
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full md:w-28 h-20 object-cover rounded-xl flex-shrink-0"
                  />
                ) : (
                  <div className="w-full md:w-28 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-300 flex-shrink-0">
                    <i className="fas fa-image text-2xl" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 truncate text-sm">
                      {p.title}
                    </h3>
                    <span
                      className={cn(
                        "flex-shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full",
                        p.published
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700",
                      )}
                    >
                      {p.published ? "Đã đăng" : "Nháp"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1 mb-1">
                    {p.excerpt}
                  </p>
                  <p className="text-xs text-gray-400">
                    <i className="fas fa-clock mr-1" />
                    {new Date(p.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 hidden sm:block">
                      Hiển thị
                    </span>
                    <Switch
                      checked={p.published}
                      onCheckedChange={() => onToggle(p)}
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-lg text-xs"
                    onClick={() => onEdit(p)}
                  >
                    <i className="fas fa-edit mr-1" />
                    Sửa
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-lg text-xs text-red-600 hover:text-red-700 hover:border-red-300"
                    onClick={() => onDelete(p.id)}
                  >
                    <i className="fas fa-trash mr-1" />
                    Xoá
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PostEditor({
  initial,
  onClose,
  toast,
}: {
  initial: AdminPost | null;
  onClose: () => void;
  toast: ReturnType<typeof useToast>["toast"];
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [published, setPublished] = useState(initial?.published ?? true);
  const [submitting, setSubmitting] = useState(false);

  const isEdit = !!initial;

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
      if (isEdit) {
        await apiRequest("PUT", `/api/admin/posts/${initial!.id}`, body);
        toast({ title: "Đã cập nhật bài viết" });
      } else {
        await apiRequest("POST", "/api/admin/posts", body);
        toast({ title: "Đã tạo bài viết mới" });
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
    <div>
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors"
        >
          <i className="fas fa-arrow-left" />
          Danh sách bài viết
        </button>
        <span className="text-gray-300">/</span>
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          {isEdit ? "Cập nhật bài viết" : "Tạo bài viết mới"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
              Nội dung bài viết
            </h2>
            <form id="post-form" onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Tiêu đề <span className="text-red-500">*</span>
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="Nhập tiêu đề bài viết"
                  className="h-11 rounded-xl border-gray-200 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Tóm tắt <span className="text-red-500">*</span>
                </label>
                <Textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  required
                  rows={2}
                  placeholder="Tóm tắt ngắn gọn nội dung bài viết (hiển thị trên danh sách)"
                  className="rounded-xl border-gray-200 focus:ring-primary/30 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nội dung đầy đủ <span className="text-red-500">*</span>
                </label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={14}
                  placeholder="Viết nội dung bài chia sẻ tại đây..."
                  className="rounded-xl border-gray-200 focus:ring-primary/30"
                />
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
              Cài đặt đăng bài
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  URL ảnh đại diện
                </label>
                <Input
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="h-11 rounded-xl border-gray-200 focus:ring-primary/30"
                />
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="preview"
                    className="mt-2 w-full h-32 object-cover rounded-xl border border-gray-100"
                    onError={(e) =>
                      ((e.target as HTMLImageElement).style.display = "none")
                    }
                  />
                )}
              </div>

              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-700">
                      Trạng thái
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {published ? "Hiển thị công khai" : "Lưu nháp"}
                    </div>
                  </div>
                  <Switch
                    checked={published}
                    onCheckedChange={setPublished}
                  />
                </div>
              </div>

              <div
                className={cn(
                  "text-xs px-3 py-2 rounded-lg font-medium",
                  published
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700",
                )}
              >
                <i
                  className={cn(
                    "mr-2",
                    published
                      ? "fas fa-globe"
                      : "fas fa-file-alt",
                  )}
                />
                {published
                  ? "Bài viết sẽ hiển thị ngay sau khi lưu"
                  : "Bài viết sẽ được lưu dưới dạng nháp"}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              form="post-form"
              disabled={submitting}
              className="h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-md"
            >
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2" /> Đang lưu...
                </>
              ) : isEdit ? (
                <>
                  <i className="fas fa-save mr-2" /> Cập nhật bài viết
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane mr-2" /> Đăng bài
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-xl"
              onClick={onClose}
            >
              Huỷ bỏ
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubscribersView({
  subscribers,
  loading,
}: {
  subscribers: Subscriber[];
  loading: boolean;
}) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Người đăng ký Newsletter
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Danh sách {subscribers.length} email đã đăng ký nhận tin từ CSF Solution.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-400">
            <i className="fas fa-spinner fa-spin text-2xl mb-2 block" />
            Đang tải…
          </div>
        ) : subscribers.length === 0 ? (
          <div className="p-12 text-center">
            <i className="fas fa-envelope-open text-5xl text-gray-200 mb-3 block" />
            <p className="text-gray-500">Chưa có người đăng ký nào.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-12 text-xs font-bold text-gray-400 uppercase tracking-wider px-5 py-3 bg-gray-50 border-b border-gray-100">
              <div className="col-span-1">#</div>
              <div className="col-span-4">Email</div>
              <div className="col-span-3">Họ tên</div>
              <div className="col-span-4">Ngày đăng ký</div>
            </div>
            <div className="divide-y divide-gray-50">
              {subscribers.map((s, idx) => (
                <div
                  key={s.id}
                  className="grid grid-cols-12 items-center px-5 py-3.5 text-sm hover:bg-gray-50/50 transition-colors"
                >
                  <div className="col-span-1 text-gray-400 text-xs">{idx + 1}</div>
                  <div className="col-span-4 font-medium text-gray-800 truncate pr-4">
                    {s.email}
                  </div>
                  <div className="col-span-3 text-gray-600 truncate pr-4">
                    {s.name || <span className="text-gray-300 italic">—</span>}
                  </div>
                  <div className="col-span-4 text-gray-400 text-xs">
                    <i className="fas fa-calendar-alt mr-1 text-primary/60" />
                    {new Date(s.createdAt).toLocaleDateString("vi-VN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
