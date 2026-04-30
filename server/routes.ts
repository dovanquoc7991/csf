import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { db } from "@db";
import {
  services,
  testimonials,
  contactSubmissions,
  contactSubmissionInsertSchema,
  posts,
  postsInsertSchema,
  postsUpdateSchema,
  users,
  newsletterSubscribers,
  newsletterInsertSchema,
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";
import { verifyPassword, requireAdmin } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  const apiPrefix = "/api";

  // ---------- Auth ----------
  app.post(`${apiPrefix}/auth/login`, async (req: Request, res: Response) => {
    try {
      const schema = z.object({
        username: z.string().min(1),
        password: z.string().min(1),
      });
      const { username, password } = schema.parse(req.body);

      const user = await db.query.users.findFirst({
        where: eq(users.username, username),
      });
      if (!user) {
        return res.status(401).json({ error: "Sai tên đăng nhập hoặc mật khẩu" });
      }
      const ok = await verifyPassword(user.password, password);
      if (!ok) {
        return res.status(401).json({ error: "Sai tên đăng nhập hoặc mật khẩu" });
      }

      req.session.userId = user.id;
      req.session.username = user.username;
      req.session.role = user.role;
      return res.json({
        id: user.id,
        username: user.username,
        role: user.role,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Dữ liệu không hợp lệ" });
      }
      console.error(error);
      return res.status(500).json({ error: "Lỗi máy chủ" });
    }
  });

  app.post(`${apiPrefix}/auth/logout`, (req, res) => {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ ok: true });
    });
  });

  app.get(`${apiPrefix}/auth/me`, (req, res) => {
    if (!req.session?.userId) return res.status(401).json({ error: "Unauthorized" });
    res.json({
      id: req.session.userId,
      username: req.session.username,
      role: req.session.role,
    });
  });

  // ---------- Services ----------
  app.get(`${apiPrefix}/services`, async (_req, res) => {
    try {
      const all = await db.query.services.findMany({
        orderBy: (s, { asc }) => [asc(s.id)],
      });
      return res.json(all);
    } catch (error) {
      console.error("Error fetching services:", error);
      return res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.get(`${apiPrefix}/services/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "Invalid service ID" });
      const service = await db.query.services.findFirst({ where: eq(services.id, id) });
      if (!service) return res.status(404).json({ error: "Service not found" });
      return res.json(service);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to fetch service" });
    }
  });

  // ---------- Testimonials ----------
  app.get(`${apiPrefix}/testimonials`, async (_req, res) => {
    try {
      const all = await db.query.testimonials.findMany({
        orderBy: (t, { desc }) => [desc(t.rating)],
      });
      return res.json(all);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  // ---------- Contact ----------
  app.post(`${apiPrefix}/contact`, async (req, res) => {
    try {
      const data = contactSubmissionInsertSchema.parse(req.body);
      const [submission] = await db.insert(contactSubmissions).values(data).returning();
      return res.status(201).json({ message: "Submitted", submission });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid form data", details: error.errors });
      }
      console.error(error);
      return res.status(500).json({ error: "Failed to submit contact form" });
    }
  });

  // ---------- Newsletter ----------
  app.post(`${apiPrefix}/newsletter`, async (req, res) => {
    try {
      const data = newsletterInsertSchema.parse(req.body);
      const existing = await db.query.newsletterSubscribers.findFirst({
        where: eq(newsletterSubscribers.email, data.email),
      });
      if (existing) {
        return res.status(200).json({
          ok: true,
          alreadySubscribed: true,
          message: "Bạn đã đăng ký nhận tin trước đó. Cảm ơn bạn!",
        });
      }
      const [created] = await db
        .insert(newsletterSubscribers)
        .values(data)
        .returning();
      return res.status(201).json({ ok: true, subscriber: created });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res
          .status(400)
          .json({ error: "Dữ liệu không hợp lệ", details: error.errors });
      }
      console.error(error);
      return res.status(500).json({ error: "Không đăng ký được" });
    }
  });

  app.get(
    `${apiPrefix}/admin/newsletter`,
    requireAdmin,
    async (_req, res) => {
      const all = await db.query.newsletterSubscribers.findMany({
        orderBy: [desc(newsletterSubscribers.createdAt)],
      });
      res.json(all);
    },
  );

  // ---------- Posts (public) ----------
  app.get(`${apiPrefix}/posts`, async (_req, res) => {
    try {
      const all = await db.query.posts.findMany({
        where: eq(posts.published, true),
        orderBy: [desc(posts.createdAt)],
      });
      return res.json(all);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get(`${apiPrefix}/posts/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
      const post = await db.query.posts.findFirst({ where: eq(posts.id, id) });
      if (!post) return res.status(404).json({ error: "Not found" });
      return res.json(post);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to fetch post" });
    }
  });

  // ---------- Posts (admin) ----------
  app.get(`${apiPrefix}/admin/posts`, requireAdmin, async (_req, res) => {
    const all = await db.query.posts.findMany({
      orderBy: [desc(posts.createdAt)],
    });
    res.json(all);
  });

  app.post(`${apiPrefix}/admin/posts`, requireAdmin, async (req, res) => {
    try {
      const data = postsInsertSchema.parse({
        ...req.body,
        authorId: req.session.userId,
      });
      const [created] = await db.insert(posts).values(data).returning();
      return res.status(201).json(created);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Dữ liệu không hợp lệ", details: error.errors });
      }
      console.error(error);
      return res.status(500).json({ error: "Không tạo được bài viết" });
    }
  });

  app.put(`${apiPrefix}/admin/posts/:id`, requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
      const data = postsUpdateSchema.parse(req.body);
      const [updated] = await db
        .update(posts)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(posts.id, id))
        .returning();
      if (!updated) return res.status(404).json({ error: "Không tìm thấy" });
      return res.json(updated);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Dữ liệu không hợp lệ", details: error.errors });
      }
      console.error(error);
      return res.status(500).json({ error: "Không cập nhật được" });
    }
  });

  app.delete(`${apiPrefix}/admin/posts/:id`, requireAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
      await db.delete(posts).where(eq(posts.id, id));
      return res.json({ ok: true });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Không xoá được" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
