import type { Metadata } from "next";
import { Inter, Abril_Fatface } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const abrilFatface = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-abril",
  display: "swap",
});

const siteUrl = "https://laixehoangviet.io.vn";
const logoUrl =
  "https://res.cloudinary.com/dsun7efy3/image/upload/f_auto,q_auto/v1780841121/logo_lydtft.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trung tâm Đào tạo Lái xe Hoàng Việt – Vững tay lái, Sáng tương lai",
    template: "%s – Hoàng Việt",
  },
  description:
    "Trung tâm Đào tạo Lái xe Hoàng Việt tại Lâm Đồng. Đào tạo bằng lái B tự động, B số sàn, C1 và bổ túc tay lái. Tỷ lệ đậu 90%. Hotline: 0399.893.290",
  keywords:
    "học lái xe Lâm Đồng, học lái xe Đơn Dương, học lái xe Đức Trọng, bằng lái xe B, bằng lái xe C1, trung tâm đào tạo lái xe Hoàng Việt, sát hạch lái xe Lâm Đồng",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: logoUrl,
    apple: logoUrl,
  },
  openGraph: {
    title: "Trung tâm Đào tạo Lái xe Hoàng Việt",
    description: "Vững tay lái – Sáng tương lai. Đào tạo lái xe uy tín tại Lâm Đồng, Đơn Dương, Đức Trọng.",
    url: siteUrl,
    siteName: "Trung tâm Đào tạo Lái xe Hoàng Việt",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: logoUrl,
        width: 800,
        height: 800,
        alt: "Trung tâm Đào tạo Lái xe Hoàng Việt",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Trung tâm Đào tạo Lái xe Hoàng Việt",
    description: "Vững tay lái – Sáng tương lai. Đào tạo lái xe uy tín tại Lâm Đồng.",
    images: [logoUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "Trung tâm Đào tạo Lái xe Hoàng Việt",
      url: siteUrl,
      logo: logoUrl,
      image: logoUrl,
      telephone: "+84399893290",
      description:
        "Trung tâm Đào tạo Lái xe Hoàng Việt tại Lâm Đồng, đào tạo bằng lái B tự động, B số sàn, C1 và bổ túc tay lái.",
    },
    {
      "@type": "EducationalOrganization",
      name: "Trung tâm Đào tạo Lái xe Hoàng Việt – Văn phòng Đơn Dương",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      telephone: "+84399893290",
      address: {
        "@type": "PostalAddress",
        streetAddress: "50 đường 2 tháng 4, Thạnh Mỹ",
        addressLocality: "Đơn Dương",
        addressRegion: "Lâm Đồng",
        addressCountry: "VN",
      },
    },
    {
      "@type": "EducationalOrganization",
      name: "Trung tâm Đào tạo Lái xe Hoàng Việt – Văn phòng Đức Trọng",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      telephone: "+84399893290",
      address: {
        "@type": "PostalAddress",
        streetAddress: "47E Cù Chính Lan",
        addressLocality: "Đức Trọng",
        addressRegion: "Lâm Đồng",
        addressCountry: "VN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${abrilFatface.variable}`}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
