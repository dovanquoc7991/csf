import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useTranslation } from "react-i18next";

export default function NewsletterSection() {
  const { t } = useTranslation("newsletterSection");
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      const res = await apiRequest("POST", "/api/newsletter", { email, name });
      const json = await res.json();
      if (json.alreadySubscribed) {
        toast({
          title: t("already_subscribed_title", "Bạn đã đăng ký rồi"),
          description: t(
            "already_subscribed_desc",
            "Email này đã có trong danh sách nhận tin của chúng tôi.",
          ),
        });
      } else {
        toast({
          title: t("success_title", "Đăng ký thành công"),
          description: t(
            "success_desc",
            "Cảm ơn bạn đã đăng ký nhận tin từ CSF Solution.",
          ),
        });
      }
      setDone(true);
      setEmail("");
      setName("");
    } catch (err: any) {
      toast({
        title: t("error_title", "Có lỗi xảy ra"),
        description:
          err.message ?? t("error_desc", "Vui lòng kiểm tra email và thử lại."),
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative py-16 overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/80 text-white">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-accent blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 items-center"
        >
          <div className="md:col-span-2 text-center md:text-left">
            <div className="inline-flex h-14 w-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/30 items-center justify-center mb-4">
              <i className="fas fa-paper-plane text-accent text-2xl"></i>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">
              {t("title", "Nhận bản tin từ CSF")}
            </h2>
            <p className="text-white/80 text-sm md:text-base">
              {t(
                "subtitle",
                "Nhận sớm các bài viết, kiến thức và xu hướng mới nhất về công nghệ thực phẩm.",
              )}
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            className="md:col-span-3 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("name_placeholder", "Họ tên (tuỳ chọn)")}
                className="bg-white text-gray-900 border-0 placeholder:text-gray-400"
              />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("email_placeholder", "Email của bạn")}
                required
                className="bg-white text-gray-900 border-0 placeholder:text-gray-400"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-accent hover:bg-accent/90 text-gray-900 font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              {done && !submitting ? (
                <>
                  <i className="fas fa-check mr-2" />{" "}
                  {t("done", "Đã đăng ký")}
                </>
              ) : submitting ? (
                t("submitting", "Đang gửi...")
              ) : (
                <>
                  {t("submit", "Đăng ký nhận tin")}{" "}
                  <i className="fas fa-arrow-right ml-2" />
                </>
              )}
            </Button>
            <p className="text-xs text-white/70 mt-3 text-center">
              <i className="fas fa-lock mr-1" />{" "}
              {t(
                "privacy",
                "Chúng tôi tôn trọng quyền riêng tư. Bạn có thể huỷ đăng ký bất kỳ lúc nào.",
              )}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
