import type { MetadataRoute } from "next";

const siteUrl = "https://laixehoangviet.io.vn";

const courseIds = ["hang-b-tu-dong", "hang-b-so-san", "hang-c1", "bo-tuc"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/tra-gplx", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/tin-tuc", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/feedback", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/lich-thi-sat-hach", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/thong-bao-chieu-sinh", priority: 0.7, changeFrequency: "weekly" as const },
  ];

  const courseRoutes = courseIds.map((id) => ({
    path: `/khoa-hoc/${id}`,
    priority: 0.9,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...courseRoutes].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
