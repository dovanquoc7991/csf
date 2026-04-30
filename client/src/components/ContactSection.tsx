import { z } from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";

export default function ContactSection() {
  const { t } = useTranslation("contactSection");
  const contactFormSchema = z.object({
    name: z.string().min(2, t("error_full_name_required")).max(100),
    email: z.string().email(t("error_invalid_email")),
    phone: z.string().min(10, t("error_invalid_phone")),
    subject: z.string().min(1, t("error_subject_required")),
    message: z.string().min(10, t("error_message_too_short")).max(1000),
  });

  type ContactFormValues = z.infer<typeof contactFormSchema>;
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("subject", data.subject);
    formData.append("message", data.message);

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/thanhduydang97@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        },
      );

      const result = await res.json();

      if (res.ok) {
        toast({
          title: t("request_sent"),
          description: t("we_will_contact"),
        });
        form.reset();
      } else {
        throw new Error(result.message || t("error_occurred"));
      }
    } catch (error: any) {
      toast({
        title: t("error_occurred"),
        description: error.message || t("please_try_again"),
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  }

  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: t("address"),
      details: [t("address_detail")],
      gradient: "from-rose-500 to-pink-500",
    },
    {
      icon: "fas fa-phone-alt",
      title: t("phone"),
      details: ["0395782954"],
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: "fas fa-envelope",
      title: t("email"),
      details: ["thanhduydang97@gmail.com"],
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: "fas fa-clock",
      title: t("working_hours"),
      details: [t("working_hours_weekdays"), t("working_hours_saturday")],
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <SectionHeader
          badge={t("contact_us")}
          title={t("contact_us")}
          subtitle={t("contact_us_desc")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <Card className="relative h-full bg-gradient-to-br from-primary via-emerald-700 to-primary text-white p-7 rounded-3xl shadow-xl overflow-hidden border-0">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/15 blur-3xl" />

              <CardContent className="p-0 relative">
                <h3 className="text-xl md:text-2xl font-bold font-heading mb-2">
                  {t("contact_info")}
                </h3>
                <p className="text-white/80 text-sm mb-6">
                  {t(
                    "contact_info_subtitle",
                    "Liên hệ ngay với chúng tôi để được tư vấn miễn phí.",
                  )}
                </p>

                <div className="space-y-5">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                      className="flex items-start gap-4"
                    >
                      <div
                        className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <i className={`${info.icon} text-white`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-white/95 uppercase tracking-wider mb-1">
                          {info.title}
                        </h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-white/85 text-sm break-words">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <h4 className="text-sm font-bold text-white/95 uppercase tracking-wider mb-4">
                    {t("connect_with_us")}
                  </h4>
                  <div className="flex gap-3">
                    {[
                      { icon: "fab fa-facebook-f", href: "#" },
                      { icon: "fab fa-twitter", href: "#" },
                      { icon: "fab fa-linkedin-in", href: "#" },
                      { icon: "fab fa-youtube", href: "#" },
                    ].map((s, i) => (
                      <a
                        key={i}
                        href={s.href}
                        className="w-10 h-10 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center hover:bg-accent hover:text-gray-900 hover:border-accent transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <i className={s.icon} />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <Card className="bg-white p-7 md:p-8 rounded-3xl shadow-xl border border-gray-100">
              <CardContent className="p-0">
                <h3 className="text-xl md:text-2xl font-bold font-heading text-gray-900 mb-1">
                  {t("send_consulting_request")}
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  {t(
                    "form_subtitle",
                    "Điền thông tin và chúng tôi sẽ liên hệ lại trong vòng 24h.",
                  )}
                </p>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("full_name")}</FormLabel>
                            <FormControl>
                              <Input
                                placeholder={t("enter_full_name")}
                                {...field}
                                className="h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder={t("enter_email")}
                                {...field}
                                className="h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("phone_number")}</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder={t("enter_phone")}
                                {...field}
                                className="h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("subject")}</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger
                                  data-subject-trigger
                                  className="h-11 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                >
                                  <SelectValue placeholder={t("select_subject")} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="product">
                                  {t("product_info")}
                                </SelectItem>
                                <SelectItem value="service">
                                  {t("consulting_service")}
                                </SelectItem>
                                <SelectItem value="support">
                                  {t("technical_support")}
                                </SelectItem>
                                <SelectItem value="other">
                                  {t("other")}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("content")}</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={5}
                              placeholder={t("enter_message")}
                              {...field}
                              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-gradient-to-r from-primary to-emerald-600 hover:from-primary hover:to-emerald-700 text-white font-bold rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2" />
                          {t("send_request_small")}
                        </>
                      ) : (
                        <>
                          {t("send_request")}
                          <i className="fas fa-paper-plane ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
