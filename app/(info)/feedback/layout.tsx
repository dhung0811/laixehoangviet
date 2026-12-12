import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phản hồi học viên",
  description:
    "Cảm nhận và đánh giá thực tế từ học viên đã học lái xe tại Trung tâm Đào tạo Lái xe Hoàng Việt, Lâm Đồng.",
  keywords: "phản hồi học viên, đánh giá trung tâm lái xe Hoàng Việt, cảm nhận học lái xe Lâm Đồng",
  alternates: { canonical: "/feedback" },
  openGraph: {
    title: "Phản hồi học viên – Hoàng Việt",
    description: "Cảm nhận và đánh giá thực tế từ học viên đã học lái xe tại Trung tâm Hoàng Việt.",
    url: "/feedback",
    type: "website",
  },
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
