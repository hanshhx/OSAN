"use client";

import React, { useEffect, useState, useRef } from "react";

export default function SitePhotos() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  
  // ⭐️ 이미지 라이트박스 (클릭 시 확대 뷰어) 상태
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // ⭐️ 현장사진 카테고리 탭 상태
  const [activeTab, setActiveTab] = useState(0);

  // 스크롤 감지 및 상단 게이지 바
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (progressRef.current) {
        const totalScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = windowHeight > 0 ? totalScroll / windowHeight : 0;
        progressRef.current.style.width = `${scroll * 100}%`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 페이드업 애니메이션 옵저버
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("scroll-anim")) {
              entry.target.classList.remove("opacity-0", "translate-y-10", "scale-95");
              entry.target.classList.add("opacity-100", "translate-y-0", "scale-100");
            }
            if (entry.target.classList.contains("animate-draw-line")) {
              entry.target.classList.remove("w-0");
              entry.target.classList.add("w-full");
            }
            observer.unobserve(entry.target); 
          }
        });
      }, 
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const timer = setTimeout(() => {
      document.querySelectorAll(".scroll-anim, .animate-draw-line").forEach(el => observer.observe(el));
    }, 150);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [activeTab]); // 탭 변경 시 애니메이션 재실행

  const navItems = [
    { 
      name: '분양정보', 
      link: '/overview', 
      subItems: [
        { name: '사업개요', link: '/overview' }, 
        { name: '오시는길', link: '/location' }
      ] 
    },
    { 
      name: '입지환경', 
      link: '/location-map', 
      subItems: [
        { name: '광역위치도', link: '/location-map' }, 
        { name: '미래비전', link: '/vision' }
      ] 
    },
    { 
      name: '단지정보', 
      link: '/special-design', 
      subItems: [
        { name: '특화설계', link: '/special-design' }, 
        { name: '층별계획', link: '/floor-plan' }
      ] 
    },
    { 
      name: '홍보센터', 
      link: '/site-photos', 
      subItems: [
        { name: '현장사진', link: '/site-photos' },
        { name: '관심고객등록', link: '/#contact' }
      ] 
    }
  ];

  // ⭐️ 갤러리 데이터: 전체 복구 및 22장 신규 데이터 완전 수록
  const photoGallery = [
    {
      category: "전경 & 외관 (Exterior)",
      desc: "웅장한 규모와 세련된 커튼월 외관, 주변 녹지가 어우러진 시그니처 광교 2차의 모습입니다.",
      images: [
        { src: "/images/전경-지식산업센터.jpg", title: "지식산업센터 전경", desc: "파란 하늘과 어우러진 시그니처 광교 2차의 웅장한 유리 외관" },
        { src: "/images/KakaoTalk_20260314_130317031_07.jpg", title: "건물 측면 전경", desc: "가산천 산책로에서 바라본 세련된 건물 측면과 테라스" },
        { src: "/images/전경-기숙사.jpg", title: "S.Live 기숙사동", desc: "독립된 동으로 구성되어 프라이버시가 강조된 하이엔드 기숙사 전경" },
        { src: "/images/전경-지식산업센터, 기숙사.jpg", title: "단지 전체 전경", desc: "업무공간(왼쪽)과 주거공간(오른쪽)이 유기적으로 연결된 단지 모습" },
        { src: "/images/KakaoTalk_20260314_130432946_17.jpg", title: "메인 주출입구", desc: "차량 진출입이 용이한 넓은 메인 문주와 조경 공사 완료 모습" },
        { src: "/images/KakaoTalk_20260314_130432946_01.jpg", title: "코너부 외관", desc: "개방감을 극대화한 코너 호실들의 커튼월 마감" },
        { src: "/images/전경- 지식산업센터-1.jpg", title: "공원 조망 전경", desc: "매봉숲과 연결되어 쾌적한 비즈니스 환경을 자랑하는 북측 전경" },
        { src: "/images/KakaoTalk_20260314_130317031_01.jpg", title: "입주사 사명 노출", desc: "CIMON 등 우량 기업이 이미 선택한 건물 외벽 로고 노출 모습" }
      ]
    },
    {
      category: "공용 공간 (Public Space)",
      desc: "호텔급 로비와 쾌적한 복도, 비즈니스의 품격을 높이는 공용 공간들입니다.",
      images: [
        { src: "/images/로비.jpg", title: "메인 로비 홀", desc: "높은 층고와 고급 석재 마감으로 품격을 높인 호텔급 로비" },
        { src: "/images/건물입구-로비.jpg", title: "로비 접견실", desc: "입주사 방문객 미팅 및 휴식이 가능한 쾌적한 로비 라운지" },
        { src: "/images/KakaoTalk_20260314_130317031_03.jpg", title: "공용 계단 및 조명", desc: "개방형 구조와 세련된 LED 조명이 돋보이는 실내 계단" },
        { src: "/images/복도-1.jpg", title: "기준층 복도", desc: "넓은 폭과 깔끔한 마감으로 이동 편의성을 높인 오피스 복도" },
        { src: "/images/건물 내부-공용.jpg", title: "공용 휴게 데크", desc: "근무 중 잠시 휴식을 취할 수 있는 실내 공용 데크 공간" },
        { src: "/images/KakaoTalk_20260314_130820511_06.jpg", title: "엘리베이터 홀", desc: "속도가 빠르고 쾌적한 고급 엘리베이터가 설치된 대기 공간" },
        { src: "/images/KakaoTalk_20260314_130820511_16.jpg", title: "지하 주차장 입구", desc: "대형 차량도 원활하게 진입 가능한 드라이브인 하역 공간 및 주차장 입구" },
        { src: "/images/건물내부-공용1.jpg", title: "내부 복도 마감", desc: "고급 마감재를 사용한 복도 인테리어" },
        { src: "/images/KakaoTalk_20260314_130820511_04.jpg", title: "공용 로비 전경", desc: "쾌적하고 넓은 1층 공용 로비의 모습" }
      ]
    },
    {
      category: "호실 내부 & 테라스 (Interior)",
      desc: "숲세권 조망과 광폭 테라스, 냉난방 시스템이 완비된 혁신적인 호실 내부입니다.",
      images: [
        { src: "/images/호실내부-개별호실.jpg", title: "숲세권 오피스 내부", desc: "통유리창 너머로 매봉숲의 푸르름이 펼쳐지는 쾌적한 사무실" },
        { src: "/images/호실내부-테라스 호실.jpg", title: "광폭 테라스 호실", desc: "나만의 야외 휴게 공간으로 활용 가능한 대형 전용 테라스" },
        { src: "/images/KakaoTalk_20260314_130432946_25.jpg", title: "개방형 오피스", desc: "높은 층고와 기둥 없는 설계로 공간 효율성을 극대화한 내부" },
        { src: "/images/호실내부-코너호실.jpg", title: "2면 개방 코너호실", desc: "파노라마 조망과 풍부한 채광을 자랑하는 프리미엄 코너 호실" },
        { src: "/images/호실내부-냉난방기.jpg", title: "FCU 냉난방 시스템", desc: "전 호실 기본으로 제공되는 고효율 천장형 팬코일유닛 시스템" },
        { src: "/images/KakaoTalk_20260314_130317031_04.jpg", title: "복층형 기숙사 내부", desc: "층고를 활용한 복층 설계로 공간 활용도를 높인 S.Live 주거 공간" },
        { src: "/images/KakaoTalk_20260314_130432946_19.jpg", title: "호실 발코니 마감", desc: "서비스 면적으로 제공되는 깔끔하게 마감된 전용 발코니 공간" },
        { src: "/images/호실내부-배수구.jpg", title: "싱크대 배수 시설", desc: "탕비실 및 씽크대 설치가 용이하도록 전 호실 급배수 설비 완비" },
        { src: "/images/호실내부-개별호실1.jpg", title: "표준형 오피스 내부", desc: "반듯한 구조로 가구 배치가 용이한 오피스 내부" },
        { src: "/images/호실내부-개별호실2.jpg", title: "사무공간 채광", desc: "낮 시간대 별도의 조명 없이도 밝은 채광이 유지되는 업무 공간" }
      ]
    },
    {
      category: "특화 설계 & 디테일 (Special Features)",
      desc: "5.5m의 높은 층고와 하이엔드 마감재, 시그니처 광교 2차만의 차별화된 디테일 입니다.",
      images: [
        { src: "/images/B. [10] conv 0.png", title: "5.5m 압도적 층고", desc: "일반 오피스 대비 약 2배 높은 층고로 압도적인 개방감을 선사합니다." },
        { src: "/images/B. [11] conv 0.png", title: "층고 실측 인증", desc: "정확한 실측을 통해 확인된 5.5m 층고의 공간 효율성" },
        { src: "/images/B. [12] conv 0.png", title: "복층 설계 최적화", desc: "높은 층고를 활용하여 창의적인 복층 오피스 구현이 가능합니다." },
        { src: "/images/B. [13] conv 0.png", title: "내부 공간 볼륨감", desc: "상하부 공간이 여유로워 쾌적한 공기 순환과 개방감을 유지합니다." },
        { src: "/images/B. [15] conv 0.png", title: "하이엔드 수전 시스템", desc: "디자인과 실용성을 겸비한 고급스러운 수전 디테일" },
        { src: "/images/B. [18] conv 0.png", title: "천장 인테리어 마감", desc: "세련된 조명 라인과 깔끔한 천장 공정 마무리" },
        { src: "/images/B. [19] conv 0.png", title: "오피스 테라스 연결", desc: "사무실 내부에서 야외 테라스로 즉시 연결되는 힐링 동선" },
        { src: "/images/B. [21] conv 0.png", title: "전용 실외기실 도어", desc: "소음 차단과 깔끔한 미관을 위한 실외기실 분리 설계" },
        { src: "/images/B. [22] conv 0.png", title: "정밀 전기 설비함", desc: "안전사고 예방을 위해 견고하게 시공된 내부 분전반" },
        { src: "/images/B. [23] conv 0.png", title: "호실별 급수 제어", desc: "독립적인 관리가 가능한 매립형 급수 설비 시스템" },
        { src: "/images/B.[24] conv 0.png", title: "커스텀 탕비 공간", desc: "편의시설 설치가 용이하도록 급배수가 완비된 전용 공간" },
        { src: "/images/B. [26] conv 0.png", title: "시스템 에어컨 배치", desc: "공간 전체에 균일한 온도를 유지하는 천장형 냉난방기" },
        { src: "/images/B. [27] conv 0.png", title: "와이드 숲세권 창호", desc: "매봉숲의 사계절을 가장 넓게 담아내는 고품격 창호 설계" },
        { src: "/images/B. [28] conv 0.png", title: "창호 단열 마감", desc: "결로 방지와 에너지 효율을 높인 정밀한 창호 시공 디테일" },
        { src: "/images/B. [30] conv 0.png", title: "스마트 전력 제어", desc: "호실별 전력 소모를 스마트하게 관리할 수 있는 시스템함" },
        { src: "/images/B. [31] conv 0.png", title: "소방 안전 시스템", desc: "전 호실 화재 감지 및 자동 분무 설비가 촘촘히 배치되었습니다." },
        { src: "/images/B. [32] conv 0.png", title: "고급 도어 하드웨어", desc: "부드러운 개폐감과 보안성을 강화한 하이엔드 도어" },
        { src: "/images/B. [34] conv 0.png", title: "내부 벽체 평활도", desc: "오차 없는 정밀 시공으로 완성된 매끄러운 내부 벽면" },
        { src: "/images/B. [35] conv 0.png", title: "강화 바닥 설계", desc: "하중을 분산시켜 장비 반입 시에도 견고한 바닥 시공" },
        { src: "/images/B. [36] conv 0.png", title: "코너부 정밀 마감", desc: "버려지는 공간 없이 깔끔하게 떨어지는 코너 시공 디테일" },
        { src: "/images/B. [37] conv 0.png", title: "프리미엄 바닥 시공", desc: "내구성과 심미성을 모두 갖춘 시그니처 광교만의 바닥재" }
      ]
    }
  ];

  const currentImages = photoGallery[activeTab].images;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [시그니처 광교 2차] 현장사진 페이지 - 관심고객 등록");
    formData.append("from_name", "시그니처광교2차웹사이트");
    formData.append("template", "box"); 

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json
      });
      const result = await res.json();
      if (result.success) {
        alert("관심고객 등록이 완료되었습니다. 담당자가 곧 연락드리겠습니다.");
        formRef.current?.reset(); 
      } else alert("전송에 실패했습니다. 다시 시도해 주세요.");
    } catch (error) {
      alert("통신 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f2fcfc] text-[#004445] font-sans tracking-tight overflow-x-hidden selection:bg-[#00b3b5]/30 selection:text-[#002223] break-keep relative">
      
      {/* 플로팅 앵커 */}
      <a href="tel:1533-2151" className="hidden md:flex fixed top-1/2 right-4 md:right-8 -translate-y-1/2 z-[90] bg-[#002223]/80 backdrop-blur-md rounded-2xl shadow-[0_10px_30px_rgba(0,179,181,0.3)] p-3 md:p-5 flex-col items-center justify-center border border-[#00b3b5]/30 hover:-translate-y-[calc(50%+5px)] transition-transform duration-300 group">
        <span className="text-[#00b3b5] text-[10px] md:text-xs font-bold tracking-widest mb-1">분양홍보관</span>
        <span className="text-[#e6f9f9] text-base md:text-xl font-black tracking-tighter">1533-2151</span>
      </a>

      {/* 라이트박스 뷰어 모달 */}
      <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImageIndex !== null ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#001717]/95 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImageIndex(null)}></div>
        <button onClick={() => setSelectedImageIndex(null)} className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-[#00b3b5] hover:text-[#e6f9f9] hover:rotate-90 transition-all duration-300">
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        {selectedImageIndex !== null && selectedImageIndex > 0 && (
          <button onClick={() => setSelectedImageIndex(selectedImageIndex - 1)} className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-10 text-[#00b3b5] hover:text-[#e6f9f9] transition-colors p-4">
            <svg className="w-10 h-10 md:w-14 md:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
        )}
        {selectedImageIndex !== null && selectedImageIndex < currentImages.length - 1 && (
          <button onClick={() => setSelectedImageIndex(selectedImageIndex + 1)} className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-10 text-[#00b3b5] hover:text-[#e6f9f9] transition-colors p-4">
            <svg className="w-10 h-10 md:w-14 md:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        )}

        <div className={`relative z-10 w-full max-w-[1600px] h-[90vh] px-4 md:px-12 flex flex-col items-center justify-center transition-transform duration-500 ease-out ${selectedImageIndex !== null ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImageIndex !== null && (
            <>
              <img src={currentImages[selectedImageIndex].src} alt={currentImages[selectedImageIndex].title} className="max-w-full max-h-[70vh] object-contain shadow-2xl rounded-lg bg-white p-2" onClick={(e) => e.stopPropagation()} />
              <div className="mt-8 bg-[#e6f9f9] p-6 rounded-2xl max-w-2xl text-center shadow-lg border border-[#bfeaea]">
                <h4 className="text-xl font-black text-[#002223] mb-2">{currentImages[selectedImageIndex].title}</h4>
                <p className="text-base text-[#006668] font-medium leading-relaxed break-keep">{currentImages[selectedImageIndex].desc}</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div ref={progressRef} className="fixed top-0 left-0 h-[2px] bg-[#00b3b5] z-[100] w-0 transition-none"></div>

      {/* 헤더 */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? "bg-[#f2fcfc]/95 backdrop-blur-md border-[#bfeaea] shadow-sm py-4" : "bg-transparent border-transparent py-8"}`}>
        <header className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="/" className="z-50 flex items-center group relative overflow-hidden">
            <img src="/images/logo.png" alt="SIGNATURE GWANGGYO II Logo" className={`object-contain transition-all duration-500 ${isScrolled ? "h-10 brightness-0" : "h-12 brightness-0 invert"}`} />
          </a>

          <nav className={`hidden lg:flex space-x-12 text-lg xl:text-xl font-bold tracking-[0.1em] uppercase transition-colors ${isScrolled ? "text-[#004445]" : "text-[#e6f9f9]"}`}>
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group py-2">
                <a href={item.link} className="hover:text-[#00b3b5] transition-colors relative block pb-1">
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00b3b5] transition-all duration-300 group-hover:w-full"></span>
                </a>
                {item.subItems && item.subItems.length > 0 && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-[#f2fcfc] rounded-2xl border border-[#bfeaea] shadow-[0_20px_40px_rgba(0,179,181,0.1)] p-4 flex flex-col gap-2 relative overflow-hidden">
                      {item.subItems.map((sub, j) => (
                        <a key={j} href={sub.link} className="text-[#00888a] hover:text-[#004445] hover:bg-[#e6f9f9] p-2 rounded-xl text-center text-base font-bold transition-all z-10">
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-6 z-50">
            <a href="tel:1533-2151" className={`hidden lg:flex items-center gap-2 font-black text-xl xl:text-2xl transition-colors hover:text-[#00b3b5] ${isScrolled ? "text-[#004445]" : "text-[#e6f9f9]"}`}>
              <svg className="w-5 h-5 xl:w-6 xl:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              1533-2151
            </a>
            <a href="/#contact" className={`hidden md:flex relative items-center justify-center px-8 py-3.5 text-sm font-black tracking-widest uppercase rounded-full transition-all duration-300 ${isScrolled ? "bg-[#002223] text-[#e6f9f9] hover:bg-[#00b3b5]" : "bg-[#e6f9f9] text-[#002223] hover:bg-[#00b3b5] hover:text-[#e6f9f9]"}`}>
              관심고객등록
            </a>
            <button className={`lg:hidden transition-colors ${isScrolled ? "text-[#004445]" : "text-[#e6f9f9]"}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </header>
      </div>

      {/* 히어로 섹션 */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 overflow-hidden bg-[#002223]">
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#001717] to-[#002223] opacity-90"></div>
        <img src="/images/전경-지식산업센터.jpg" alt="시그니처 광교 2차 현장 전경" className="absolute inset-0 z-0 w-full h-full object-cover opacity-15 blur-[3px] transform scale-105" />
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 tracking-tight">
          <div className="flex items-center gap-4 mb-4 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="w-12 h-[1px] bg-[#00b3b5]"></span>
            <span className="text-[#00b3b5] font-bold tracking-[0.3em] text-sm uppercase">Site Gallery</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-[5rem] font-black text-[#e6f9f9] leading-[1.1] tracking-tighter scroll-anim opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: "0.2s" }}>
            현장사진
          </h1>
          <p className="text-lg md:text-xl text-[#80dfdf] font-medium mt-6 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 max-w-2xl break-keep" style={{ transitionDelay: "0.3s" }}>
            완공을 향해 달려가는 시그니처 광교 2차의<br className="hidden md:block"/>
            활기찬 현장 모습과 압도적인 시공 퀄리티를 확인하세요.
          </p>
        </div>
      </section>

      {/* ⭐️ 메인 갤러리 섹션 */}
      <main className="py-24 md:py-32 bg-[#f2fcfc] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="flex overflow-x-auto hide-scrollbar gap-3 md:gap-5 mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 pb-3 justify-center">
            {photoGallery.map((cat, idx) => (
              <button key={idx} onClick={() => setActiveTab(idx)} className={`whitespace-nowrap px-8 py-3.5 rounded-full font-bold text-sm md:text-base tracking-widest transition-all duration-300 border-2 shadow-inner ${activeTab === idx ? "bg-[#004445] text-[#e6f9f9] border-[#004445] shadow-lg scale-105" : "bg-[#e6f9f9] text-[#00888a] border-[#bfeaea] hover:border-[#00b3b5] hover:text-[#004445]"}`}>
                {cat.category}
              </button>
            ))}
          </div>

          <div className="text-center mb-16 max-w-2xl mx-auto scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-100">
            <h2 className="text-3xl md:text-4xl font-black text-[#002223] tracking-tighter mb-4 break-keep">
              {photoGallery[activeTab].category} 사진
            </h2>
            <div className="w-16 h-[2px] bg-[#00b3b5] mx-auto mb-5 animate-draw-line"></div>
            <p className="text-lg text-[#006668] font-medium leading-relaxed break-keep">{photoGallery[activeTab].desc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            {currentImages.map((img, idx) => (
              <div key={idx} className="bg-[#e6f9f9] rounded-[2rem] border border-[#bfeaea] shadow-[0_10px_30px_rgba(0,179,181,0.05)] overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,179,181,0.15)] hover:-translate-y-2 flex flex-col" onClick={() => setSelectedImageIndex(idx)}>
                <div className="w-full aspect-[4/3] bg-white flex items-center justify-center p-3 relative overflow-hidden">
                  <img src={img.src} alt={img.title} className="w-full h-full object-contain transition-transform duration-[3000ms] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-[#e6f9f9]/90 text-[#004445] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-sm">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center border-t border-[#bfeaea] flex-1 flex flex-col justify-center">
                  <h4 className="text-lg font-bold text-[#002223] mb-1.5 break-keep group-hover:text-[#00b3b5] transition-colors">{img.title}</h4>
                  <p className="text-sm text-[#00888a] font-medium leading-relaxed break-keep line-clamp-2">{img.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>

      {/* 관심고객 등록 폼 */}
      <section id="contact" className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6 break-keep">관심고객 등록</h2>
            <p className="text-[#00888a] font-medium text-lg leading-relaxed break-keep">생생한 현장 실물 투어 예약 및<br/>최신 분양 정보를 빠르게 안내해 드립니다.</p>
            <div className="w-12 h-[2px] bg-[#00b3b5] mt-10"></div>
          </div>
          <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative">
              <div className="relative"><select name="문의유형" defaultValue="" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] pb-4 appearance-none cursor-pointer focus:border-[#00b3b5] transition-colors" required><option value="" disabled className="text-[#00888a]">문의 유형을 선택해주세요</option><option value="현장 실물 투어 신청" className="bg-[#e6f9f9]">현장 실물 투어 신청</option><option value="오피스(공장) 분양가 문의" className="bg-[#e6f9f9]">오피스(공장) 분양가 문의</option><option value="라이브형(기숙사) 분양가 문의" className="bg-[#e6f9f9]">라이브형(기숙사) 분양가 문의</option><option value="세제 혜택 및 대출 상담" className="bg-[#e6f9f9]">세제 혜택 및 대출 상담</option></select><span className="absolute right-0 top-1/2 -translate-y-1/2 text-[#00a0a2] pointer-events-none">▼</span></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8"><input name="성함" type="text" placeholder="성함" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors" required /><input name="연락처" type="tel" placeholder="연락처 (- 없이)" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors" required /></div>
              <textarea name="문의사항" rows={2} placeholder="필요하신 평수 또는 현장 방문 희망 일시를 남겨주세요" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors resize-none" required />
              <div className="flex items-start gap-3 pt-4"><input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-4 h-4 accent-[#00b3b5] cursor-pointer shrink-0 border-[#bfeaea]" /><label htmlFor="privacy" className="text-[#00888a] text-xs md:text-sm leading-relaxed cursor-pointer break-keep">개인정보 수집 및 이용에 동의합니다. (수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처 / 보유기간: 목적 달성 후 즉시 파기)</label></div>
              <button type="submit" className="w-full bg-[#004445] text-[#e6f9f9] py-5 text-sm md:text-base font-bold tracking-widest uppercase rounded-full hover:bg-[#00b3b5] transition-colors mt-4">현장 투어 및 상담 신청하기</button>
            </form>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#002223] py-16 md:py-24 text-[#80dfdf] text-xs md:text-sm border-t border-[#004445]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12 overflow-hidden">
          <div className="flex flex-col gap-4">
            <img src="/images/logo.png" alt="SIGNATURE GWANGGYO II Footer Logo" className="h-8 md:h-10 object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-opacity duration-300" />
            <span className="font-medium break-keep">경기도 용인시 수지구 포은대로59번길 40 (분양홍보관 위치)</span>
            <div className="text-[#e6f9f9] mt-4 flex items-center gap-4"><span className="font-bold tracking-widest text-xs uppercase text-[#00a0a2]">분양홍보관</span><strong className="font-black text-2xl tracking-tighter text-[#00b3b5]">1533-2151</strong></div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-6 max-w-md text-left md:text-right pt-2">
            <p className="leading-relaxed break-keep text-[#80dfdf]/60">본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br className="hidden md:block"/>모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.</p>
            <p className="text-[10px] tracking-widest uppercase font-bold text-[#006668]">© SIGNATURE GWANGGYO II. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .scroll-anim { transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-draw-line { transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        html { scroll-behavior: smooth; scroll-padding-top: 100px; }
      `}} />
    </div>
  );
}