import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  weight: "45 920",
  display: "swap",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: {
    default: "(주)성원기업사 - 산업용 단열재 전문기업",
    template: "%s | (주)성원기업사",
  },
  description:
    "보일러 단열재 전문 가공업체. CR, NBR, SPONGE, CERAMIC PAPER, INSULATION, MICA 등 산업용 단열재를 30년 경험으로 맞춤 가공합니다.",
  keywords: [
    "단열재",
    "보일러 단열재",
    "CR",
    "NBR",
    "CERAMIC PAPER",
    "MICA",
    "단열재 가공",
    "(주)성원기업사",
  ],
  authors: [{ name: "(주)성원기업사" }],
  creator: "(주)성원기업사",
  publisher: "(주)성원기업사",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.sungwonweb.com"),
  openGraph: {
    title: "(주)성원기업사 - 보일러 단열재 전문 가공",
    description: "보일러 단열재 전문 가공업체. CR, NBR, SPONGE, CERAMIC PAPER, INSULATION, MICA 맞춤 가공.",
    url: "https://www.sungwonweb.com",
    siteName: "(주)성원기업사",
    locale: "ko_KR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="min-h-screen bg-slate-50 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
