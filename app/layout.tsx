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
  // [수정사항] 프로젝트 주제에 맞게 타이틀을 '시그니처 광교 2차'로 변경
  title: "시그니처 광교 2차 | 공식 분양 홍보관",
  // [수정사항] 프로젝트 주제(시그니처 광교 2차)에 맞게 설명(description) 문구 변경
  description: "광교의 새로운 랜드마크, 시그니처 광교 2차 지식산업센터. 프리미엄 하이엔드 오피스 분양 정보, 홍보관 위치 및 방문 상담 예약 안내.",
  // icons 설정을 최대한 표준에 맞게 단순화했습니다.
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    // [수정사항] OG 타이틀을 시그니처 광교 2차 특성에 맞게 변경
    title: "시그니처 광교 2차 | 프리미엄 하이엔드 오피스",
    // [수정사항] OG 설명 문구를 완성된 하이엔드 비즈니스 공간 내용으로 변경
    description: "성공 비즈니스를 위한 최적의 공간. 시그니처 광교 2차 프리미엄 비즈니스 공간 분양. 눈으로 직접 확인하고 로열호실을 선점하세요.",
    // [수정사항] 사이트 이름을 시그니처 광교 2차로 변경
    siteName: "시그니처 광교 2차",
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