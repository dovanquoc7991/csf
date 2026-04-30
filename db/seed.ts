import { db } from "./index";
import * as schema from "@shared/schema";
import { eq } from "drizzle-orm";
import { hashPassword } from "../server/auth";

async function seed() {
  try {
    console.log("Starting to seed database...");

    // ----- Admin user -----
    const adminUsername = "admin";
    const existingAdmin = await db.query.users.findFirst({
      where: eq(schema.users.username, adminUsername),
    });
    if (!existingAdmin) {
      console.log("Seeding admin user (admin / admin123)…");
      const password = await hashPassword("admin123");
      await db.insert(schema.users).values({
        username: adminUsername,
        password,
        role: "admin",
      });
      console.log("Admin user created.");
    } else {
      console.log("Admin user already exists, skipping.");
    }

    // ----- Services -----
    const services = [
      {
        title: "Tư vấn Kỹ thuật và Quy trình Sản xuất",
        description:
          "Cung cấp các loại giống cây trồng chất lượng cao, đảm bảo năng suất và khả năng chống chịu với điều kiện thời tiết khắc nghiệt.",
        imageUrl:
          "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      },
      {
        title: "Tư vấn An toàn Thực phẩm và Hệ thống Quản lý Chất lượng",
        description:
          "Đội ngũ chuyên gia giàu kinh nghiệm của chúng tôi sẽ tư vấn, hỗ trợ kỹ thuật trong suốt quá trình canh tác.",
        imageUrl:
          "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      },
      {
        title: "Cung Cấp Nông Sản",
        description:
          "Sản xuất và phân phối các loại nông sản sạch, an toàn theo tiêu chuẩn VietGAP và hữu cơ.",
        imageUrl:
          "https://images.unsplash.com/photo-1488459716781-31db52582fe9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      },
    ];
    const existingServices = await db.query.services.findMany();
    if (existingServices.length === 0) {
      console.log("Seeding services...");
      for (const service of services) {
        const v = schema.servicesInsertSchema.parse(service);
        await db.insert(schema.services).values(v);
      }
      console.log("Services seeded.");
    } else {
      console.log("Services already exist, skipping.");
    }

    // ----- Testimonials -----
    const testimonials = [
      {
        name: "Nguyễn Văn Vĩnh",
        position: "Chủ hộ kinh doanh bánh tráng phơi sương",
        content:
          "Tôi đã sử dụng dịch vụ tư vấn kỹ thuật và chuyển giao công nghệ của CSF cho cơ sở sản xuất thực phẩm của mình. Đội ngũ chuyên gia rất chuyên nghiệp và tận tâm, giúp quy trình sản xuất được tối ưu hóa rõ rệt, chất lượng sản phẩm cũng được nâng cao đáng kể.",
        rating: 5,
      },
      {
        name: "Trần Thị Mậu Thanh",
        position: "Chủ Doanh nghiệp Sản Xuất Hạt điều",
        content:
          "Tôi đã sử dụng dịch vụ tư vấn và chuyển giao công nghệ của CSF cho doanh nghiệp sản xuất thực phẩm của mình. Đội ngũ chuyên gia rất chuyên nghiệp và am hiểu sâu sắc, giúp chúng tôi tối ưu hóa quy trình và nâng cao chất lượng sản phẩm.",
        rating: 5,
      },
      {
        name: "Lê Văn Quý",
        position: "Hợp tác xã Nông nghiệp Sạch",
        content:
          "Công ty CSF đã giúp chúng tôi phát triển sản phẩm thực phẩm mới, từ việc nghiên cứu công thức đến thử nghiệm sản xuất. Đây là đối tác chiến lược quan trọng cho sự phát triển của chúng tôi.",
        rating: 4,
      },
    ];
    const existingTestimonials = await db.query.testimonials.findMany();
    if (existingTestimonials.length === 0) {
      console.log("Seeding testimonials...");
      for (const t of testimonials) {
        const v = schema.testimonialsInsertSchema.parse(t);
        await db.insert(schema.testimonials).values(v);
      }
      console.log("Testimonials seeded.");
    } else {
      console.log("Testimonials already exist, skipping.");
    }

    // ----- Sample posts -----
    const existingPosts = await db.query.posts.findMany();
    if (existingPosts.length === 0) {
      console.log("Seeding sample posts...");
      const adminUser = await db.query.users.findFirst({
        where: eq(schema.users.username, adminUsername),
      });
      const samples = [
        {
          title: "Xu hướng công nghệ thực phẩm 2026",
          excerpt:
            "Tổng hợp những xu hướng nổi bật trong ngành công nghệ thực phẩm năm 2026 mà các doanh nghiệp cần lưu ý.",
          content:
            "Năm 2026 chứng kiến sự bùng nổ của các giải pháp tự động hoá trong nhà máy thực phẩm, ứng dụng AI trong kiểm soát chất lượng và xu hướng phát triển sản phẩm xanh – sạch. CSF Solution đồng hành cùng doanh nghiệp Việt trong việc tiếp cận và ứng dụng các xu hướng này một cách hiệu quả.",
          imageUrl:
            "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
          authorId: adminUser?.id ?? null,
          published: true,
        },
        {
          title: "Áp dụng HACCP cho doanh nghiệp vừa và nhỏ",
          excerpt:
            "Hướng dẫn từng bước giúp doanh nghiệp vừa và nhỏ triển khai hệ thống HACCP hiệu quả, tiết kiệm chi phí.",
          content:
            "HACCP là hệ thống quản lý an toàn thực phẩm đã được công nhận rộng rãi. Trong bài viết này, đội ngũ CSF chia sẻ lộ trình 7 bước thực tế giúp doanh nghiệp vừa và nhỏ xây dựng và duy trì hệ thống HACCP một cách bền vững, kèm theo các mẹo giảm chi phí triển khai.",
          imageUrl:
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
          authorId: adminUser?.id ?? null,
          published: true,
        },
      ];
      for (const p of samples) {
        await db.insert(schema.posts).values(p);
      }
      console.log("Posts seeded.");
    } else {
      console.log("Posts already exist, skipping.");
    }

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
}

seed();
