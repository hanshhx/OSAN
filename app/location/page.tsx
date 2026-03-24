"use client";

import React, { useEffect, useState } from "react";

// 서브 메뉴 데이터 (메인과 동일한 글로벌 네비게이션용)
const navItems = [
  { name: '분양정보', link: '/overview', subItems: [{ name: '사업개요', link: '/overview' }, { name: '오시는길', link: '/location' }] },
  { name: '입지환경', link: '/location-map', subItems: [{ name: '광역위치도', link: '/location-map' }, { name: '미래비전', link: '/vision' }] },
  { name: '단지정보', link: '/special-design', subItems: [{ name: '특화설계', link: '/special-design' }, { name: '층별계획', link: '/floor-plan' }] },
  { name: '홍보센터', link: '/site-photos', subItems: [{ name: '현장사진', link: '/site-photos' }, { name: '관심고객등록', link: '/#contact' }] }
];

// 전역 window 인터페이스에 kakao 추가
declare global {
  interface Window {
    kakao: any;
  }
}

export default function LocationPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3500);
  };

  // 스크롤 감지 및 스마트 헤더 로직
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 40); 

      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setHeaderHidden(true);
      } else {
        setHeaderHidden(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // 카카오맵 동적 로드 및 렌더링 로직
  useEffect(() => {
    const scriptId = "kakao-map-script";
    
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      // [수정사항] 발급받은 API 키(ed46603fb133bbedb6eb40c5fe4b0278) 적용 유지
      script.src = "//dapi.kakao.com/v2/maps/sdk.js?appkey=ed46603fb133bbedb6eb40c5fe4b0278&autoload=false";
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        if (window.kakao && window.kakao.maps) {
          window.kakao.maps.load(() => {
            const container = document.getElementById("kakao-map-container");
            if (container) {
              // 해당 주소(포은대로59번길 40)의 임시 위경도 좌표 설정
              const options = {
                center: new window.kakao.maps.LatLng(37.3218, 127.0967), 
                level: 3, // 확대 레벨
              };
              const map = new window.kakao.maps.Map(container, options);
              
              // 마커 생성
              const markerPosition  = new window.kakao.maps.LatLng(37.3218, 127.0967); 
              const marker = new window.kakao.maps.Marker({ position: markerPosition });
              marker.setMap(map);
            }
          });
        }
      };
    }
  }, []);

  const copyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("경기도 용인시 수지구 포은대로59번길 40");
      showToast("홍보관 주소가 복사되었습니다.");
    } else {
      showToast("주소 복사 기능이 지원되지 않는 환경입니다.");
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-[#f2fcfc] text-[#004445] font-sans tracking-tight overflow-x-hidden selection:bg-[#00b3b5]/30 selection:text-[#002223] break-keep relative pb-16 md:pb-0">
      
      {/* 토스트 알림 */}
      <div className={`fixed left-1/2 -translate-x-1/2 z-[1000] bg-[#001717]/95 backdrop-blur-xl border border-[#00b3b5] text-[#e6f9f9] px-8 py-4 rounded-full font-bold shadow-[0_20px_40px_rgba(0,34,35,0.5)] transition-all duration-500 flex items-center gap-3 ${toast.show ? "top-24 opacity-100 translate-y-0 scale-100" : "top-20 opacity-0 -translate-y-10 scale-95 pointer-events-none"} w-[90%] sm:w-auto max-w-md`}>
        <div className="w-6 h-6 rounded-full bg-[#00b3b5] flex items-center justify-center text-[#e6f9f9] flex-shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
        </div>
        <span className="tracking-wide text-sm sm:text-base text-center w-full">{toast.message}</span>
      </div>

      {/* 헤더 */}
      {/* [수정사항] 헤더의 상하 패딩(py)을 줄여 메인페이지 네비게이션바 크기와 유사하게 맞춤 (py-4 sm:py-6 md:py-8 -> py-2 sm:py-3 md:py-4) */}
      <div className={`fixed left-0 right-0 z-[100] transition-all duration-500 ease-out ${isScrolled ? "top-0 bg-[#002223]/90 backdrop-blur-2xl border-b border-[#00888a]/50 py-2 shadow-[0_20px_40px_rgba(0,34,35,0.4)]" : "top-0 bg-[#002223] py-2 sm:py-3 md:py-4 border-b border-[#00888a]/30"} px-4 sm:px-6 md:px-12 lg:px-16 ${headerHidden && isScrolled ? "-translate-y-full" : "translate-y-0"}`}>
        <header className="relative w-full flex justify-between items-center max-w-[1600px] mx-auto">
          <a href="/" className="z-50 flex items-center group cursor-pointer" aria-label="메인으로 가기">
            {/* [수정사항] 로고 이미지 크기(h) 축소 (h-14 md:h-16 lg:h-20 -> h-8 md:h-10 lg:h-12) */}
            <img src="/images/logo.png" alt="시그니처 광교 2차 로고" className="h-8 md:h-10 lg:h-12 object-contain opacity-95 group-hover:scale-105 transition-all duration-500" style={{ filter: "brightness(0) saturate(100%) invert(95%) sepia(12%) saturate(301%) hue-rotate(134deg) brightness(106%) contrast(96%)" }} />
          </a>

          {/* [수정사항] 네비게이션 메뉴 폰트 크기 및 간격 축소 (text-[18px] xl:text-[20px] -> text-[14px] xl:text-[16px], space-x-12 xl:space-x-20 -> space-x-8 xl:space-x-12) */}
          <nav className="hidden lg:flex space-x-8 xl:space-x-12 text-[14px] xl:text-[16px] font-bold tracking-[0.25em] uppercase text-[#e6f9f9] h-full items-center">
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group cursor-pointer py-4">
                <a href={item.link} className="hover:text-[#00b3b5] transition-colors duration-300 relative z-10 block group-hover:-translate-y-1">
                  {item.name}
                </a>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00b3b5] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_0_10px_#00b3b5]"></span>
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="bg-[#f2fcfc] rounded-2xl border border-[#bfeaea] shadow-[0_20px_40px_rgba(0,179,181,0.1)] p-4 flex flex-col gap-2 min-w-[140px]">
                    {item.subItems.map((sub, j) => (
                      <a key={j} href={sub.link} className="text-[#00888a] hover:text-[#004445] hover:bg-[#e6f9f9] p-2 rounded-xl text-center text-sm font-bold transition-all">
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-10 z-50">
            <a href="tel:15332151" className="hidden md:flex items-center gap-3 group cursor-pointer relative" aria-label="전화 상담 연결">
              <div className="w-10 h-10 rounded-full border border-[#00b3b5]/50 bg-[#004445]/50 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#00b3b5] transition-all duration-500">
                <svg className="w-4 h-4 text-[#e6f9f9] group-hover:text-[#001717] transition-colors animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <span className="text-[#e6f9f9] font-black text-lg xl:text-xl tracking-wider group-hover:text-[#00b3b5] transition-colors duration-300">
                1533-2151
              </span>
            </a>

            <a href="/#contact" className="hidden md:flex relative items-center justify-center px-6 py-2.5 text-xs font-black tracking-[0.2em] uppercase overflow-hidden group bg-[#00b3b5] text-[#e6f9f9] rounded-full transition-all">
              <span className="absolute inset-0 bg-[#e6f9f9] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></span>
              <span className="relative z-10 group-hover:text-[#002223] transition-colors duration-500 flex items-center gap-2">
                관심고객등록 <svg className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
              </span>
            </a>
            
            <button className="lg:hidden text-[#e6f9f9] hover:text-[#00b3b5] transition-transform hover:rotate-90 duration-300 p-1 sm:p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </header>
      </div>

      {/* 모바일 메뉴 오버레이 */}
      <div className={`fixed inset-0 z-[1001] bg-[#001717]/95 backdrop-blur-3xl transition-all duration-700 flex flex-col justify-center px-6 sm:px-10 overflow-y-auto ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <button className="absolute top-6 right-6 sm:top-8 sm:right-8 p-3 bg-[#004445]/50 rounded-full text-[#e6f9f9] hover:bg-[#00b3b5] hover:text-[#e6f9f9] transition-all hover:rotate-90 duration-500 border border-[#00888a]" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <nav className="flex flex-col space-y-8 sm:space-y-10 text-left py-10 sm:py-20 mt-10 w-full max-w-sm mx-auto">
          {navItems.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-3 sm:gap-4 border-b border-[#00888a]/50 pb-4 sm:pb-6">
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-3xl sm:text-4xl font-serif font-black text-[#e6f9f9] hover:text-[#00b3b5] transition-all duration-300" style={{ transitionDelay: `${idx * 0.1}s`, transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(40px)', opacity: isMobileMenuOpen ? 1 : 0 }}>
                {item.name}<span className="text-[#00b3b5]">.</span>
              </a>
              <div className="flex flex-wrap gap-2 sm:gap-3" style={{ transitionDelay: `${idx * 0.1 + 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0 }}>
                {item.subItems.map((sub, sIdx) => (
                  <a key={sIdx} href={sub.link} onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 sm:px-5 sm:py-3 bg-[#004445]/30 rounded-full text-xs sm:text-sm font-bold tracking-widest text-[#80dfdf] hover:bg-[#00b3b5] hover:text-[#e6f9f9] transition-colors border border-[#00888a]">
                    {sub.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <a href="tel:15332151" className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4 text-[#002223] bg-[#00b3b5] py-4 sm:py-6 rounded-2xl text-2xl sm:text-3xl font-black shadow-[0_10px_30px_rgba(0,179,181,0.4)]" style={{ transitionDelay: '0.5s', transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(40px)', opacity: isMobileMenuOpen ? 1 : 0 }}>
            <svg className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            1533-2151
          </a>
        </nav>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <main className="pt-32 sm:pt-40 pb-20 sm:pb-32 bg-[#f2fcfc] relative z-10">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-12 sm:gap-20 items-stretch">
          
          {/* 좌측: 타이틀 및 오피스 투어 안내 영역 */}
          <div className="lg:w-5/12 flex flex-col justify-center">
            <span className="inline-block px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#00b3b5]/50 bg-[#00b3b5]/10 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-[0.2em] mb-4 sm:mb-6 self-start uppercase">
              Location & Tour
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-[4rem] font-serif font-black text-[#004445] tracking-tighter mb-6 sm:mb-8 leading-[1.2] sm:leading-[1.1] break-keep">
              오시는 길 및<br/>
              <span className="text-[#00b3b5]">오피스 투어</span>
            </h1>
            <p className="text-[#00888a] font-medium text-sm sm:text-base md:text-lg leading-relaxed mb-10 break-keep">
              시그니처 광교 2차 분양홍보관으로 오시는 길을 안내해 드립니다.<br className="hidden md:block"/>
              방문 전 현장의 모습을 오피스 투어로 확인하고 최적의 공간을 선점하십시오.
            </p>

            <div className="flex flex-col gap-6">
              
              {/* 오피스 투어 안내 패널 */}
              <div className="bg-[#e6f9f9] p-6 sm:p-8 rounded-3xl border border-[#bfeaea] shadow-lg group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b3b5]/5 rounded-full blur-2xl group-hover:bg-[#00b3b5]/10 transition-colors"></div>
                <h4 className="text-xl sm:text-2xl font-black text-[#004445] mb-4 relative z-10">시그니처 광교 2차<br/>프리미엄 오피스 투어</h4>
                <p className="text-[#00888a] text-sm sm:text-base leading-relaxed mb-6 relative z-10 break-keep font-medium">
                  조감도나 사진이 아닌, 실제 완성된 하이엔드 비즈니스 공간에서 기업의 새로운 가능성을 발견하십시오.<br/><br/>
                  불확실성 없이 눈으로 직접 모든 것을 확인하여 최적의 로열호실을 선점하실 수 있습니다.
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-[#00b3b5]/20 relative z-10">
                  <span className="inline-block px-4 py-1.5 bg-[#002223] text-[#e6f9f9] text-xs font-bold rounded-lg tracking-widest shadow-md">
                    100% 사전예약제 운영
                  </span>
                  <div className="text-[#004445] font-bold text-sm sm:text-base flex items-center gap-2">
                    투어 예약 문의: <a href="tel:15332151" className="text-xl sm:text-2xl font-black text-[#00b3b5] hover:text-[#002223] transition-colors tracking-wider">1533-2151</a>
                  </div>
                </div>
              </div>

              {/* 지도 퀵링크 버튼 */}
              <div className="flex gap-2 sm:gap-4 mt-2">
                <a href="https://map.naver.com/p/search/경기도%20용인시%20수지구%20포은대로59번길%2040" target="_blank" rel="noreferrer" className="flex-1 py-3.5 bg-white text-[#03c75a] text-center font-bold rounded-xl border border-[#03c75a]/30 shadow-sm hover:bg-[#03c75a] hover:text-white transition-all text-xs sm:text-sm flex items-center justify-center gap-2">
                  네이버 지도로 보기
                </a>
                <a href="https://map.kakao.com/link/search/경기도 용인시 수지구 포은대로59번길 40" target="_blank" rel="noreferrer" className="flex-1 py-3.5 bg-white text-[#3c1e1e] text-center font-bold rounded-xl border border-[#fee500]/50 shadow-sm hover:bg-[#fee500] transition-all text-xs sm:text-sm flex items-center justify-center gap-2">
                  카카오맵으로 보기
                </a>
              </div>
            </div>
          </div>
          
          {/* 우측: 프리미엄 카카오맵 컨테이너 */}
          <div className="lg:w-7/12">
            <div className="relative w-full h-[400px] sm:h-[500px] md:h-[650px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-[0_30px_60px_rgba(0,179,181,0.2)] border-4 border-[#00b3b5]/20 group bg-[#e6f9f9]">
              
              {/* 스크립트 로드 후 지도가 렌더링 될 영역 */}
              <div id="kakao-map-container" className="w-full h-full z-0"></div>
              
              {/* 지도 위 데코레이션 오버레이 (고급스러운 커스텀 정보창) */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-[#002223]/95 backdrop-blur-xl px-5 sm:px-8 py-4 sm:py-6 rounded-2xl border border-[#00b3b5]/50 shadow-2xl transition-transform duration-500 hover:scale-105">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00b3b5] animate-ping-slow shadow-[0_0_10px_#00b3b5]"></div>
                  <h3 className="text-[#e6f9f9] text-base sm:text-xl font-black tracking-wide">시그니처 광교 2차 분양홍보관</h3>
                </div>
                <div className="flex items-start gap-2 mt-2">
                  <svg className="w-4 h-4 text-[#00b3b5] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <p className="text-[#80dfdf] text-xs sm:text-sm font-medium leading-relaxed">
                    경기도 용인시 수지구 포은대로59번길 40
                  </p>
                </div>
                <button onClick={copyAddress} className="mt-4 w-full bg-[#00b3b5]/10 hover:bg-[#00b3b5] border border-[#00b3b5]/30 text-[#00b3b5] hover:text-[#e6f9f9] transition-colors py-2 rounded-lg text-xs font-bold tracking-widest flex justify-center items-center gap-2">
                  주소 복사하기
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                </button>
              </div>

              {/* 하단 그라데이션 장식 */}
              <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-[#002223]/50 to-transparent pointer-events-none z-10"></div>
            </div>
          </div>

        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-[#001717] pt-16 sm:pt-20 pb-24 sm:pb-28 md:pb-20 text-[#80dfdf] text-sm border-t border-[#004445] relative z-10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-12">
          <div className="flex flex-col gap-4 sm:gap-5">
            <img 
              src="/images/logo.png" 
              alt="SIGNATURE GWANGGYO II 로고" 
              className="h-8 sm:h-10 object-contain opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer origin-left" 
              onClick={scrollToTop}
              style={{ filter: "brightness(0) saturate(100%) invert(95%) sepia(12%) saturate(301%) hue-rotate(134deg) brightness(106%) contrast(96%)" }}
            />
            <button onClick={copyAddress} className="font-medium text-sm sm:text-base tracking-wide text-left hover:text-[#00b3b5] transition-colors flex items-start sm:items-center gap-2 group mt-1 sm:mt-2 break-keep">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 opacity-50 group-hover:opacity-100 transition-all mt-0.5 sm:mt-0 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              경기도 용인시 수지구 포은대로59번길 40 (분양홍보관)
            </button>
            <div className="text-[#e6f9f9] flex flex-row items-center gap-3 sm:gap-4 mt-1 sm:mt-2">
              <span className="font-bold tracking-widest text-[10px] sm:text-[12px] text-[#00b3b5] border border-[#00b3b5] px-2 py-0.5 sm:px-3 sm:py-1 rounded-sm">전화상담</span>
              <a href="tel:15332151" className="font-black text-2xl sm:text-3xl tracking-tighter hover:text-[#00b3b5] transition-colors">
                1533-2151
              </a>
            </div>
            <p className="text-[10px] sm:text-xs text-[#80dfdf]/80 font-bold tracking-widest">상담시간: 09:00 ~ 18:00 (연중무휴)</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 sm:gap-4 max-w-md text-left md:text-right pt-2">
            <p className="leading-relaxed font-medium break-keep text-xs sm:text-sm md:text-base text-[#80dfdf]">
              본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br className="hidden md:block"/>
              모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.
            </p>
            <p className="text-[10px] sm:text-[11px] tracking-widest font-bold text-[#00888a] mt-2 sm:mt-4 uppercase">
              © {new Date().getFullYear()} Signature Gwanggyo 2. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 액션 바 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#002223]/95 backdrop-blur-lg border-t border-[#00888a] z-[100] flex h-16 sm:h-20 pb-safe shadow-[0_-10px_30px_rgba(0,34,35,0.6)]">
        <a href="tel:15332151" className="flex-1 flex justify-center items-center gap-2 sm:gap-3 text-[#e6f9f9] font-bold text-base sm:text-lg bg-transparent active:bg-[#004445] transition-colors relative group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00b3b5]/20 flex items-center justify-center group-active:bg-[#00b3b5]">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#00b3b5] group-active:text-[#002223] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </div>
          전화상담
          <div className="absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-[#00888a]"></div>
        </a>
        <a href="/#contact" className="flex-1 flex justify-center items-center gap-2 text-[#002223] font-black text-base sm:text-lg bg-[#00b3b5] active:bg-[#009da0] transition-colors shadow-[0_0_20px_rgba(0,179,181,0.5)]">
          관심고객등록
        </a>
      </div>

    </div>
  );
}