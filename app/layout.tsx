import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "오산 현대 테라타워 CMC | 공식 분양 홍보관",
  description: "경기 남부 최대 랜드마크 지식산업센터. 오산 현대 테라타워 CMC 특별 할인 분양, 기숙사, 상가 공식 분양 정보 및 방문 상담 안내.",
  // icons 설정을 최대한 표준에 맞게 단순화했습니다.
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "오산 현대 테라타워 CMC | 압도적 스케일, 파격 할인 분양",
    description: "즉시입주 가능! 연면적 10만평 메머드급 프리미엄 복합 지식산업센터. 성공 비즈니스를 위한 최적의 선택.",
    siteName: "오산 현대 테라타워 CMC",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}