"use client";

import React, { useEffect, useState, useRef } from "react";

export default function Overview() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  
  // 이미지 라이트박스 (클릭 시 확대 뷰어) 상태
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [시그니처 광교 2차] 분양정보(사업개요) 페이지 - 관심고객 등록");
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

      {/* 라이트박스 모달 (이미지 클릭 시 확대) */}
      <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#001717]/90 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImage(null)}></div>
        <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-[#00b3b5] hover:text-[#e6f9f9] hover:rotate-90 transition-all duration-300">
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className={`relative z-10 w-full max-w-[1600px] h-[90vh] px-4 md:px-12 flex items-center justify-center transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && (
            <img src={selectedImage} alt="확대 이미지" className="max-w-full max-h-full object-contain shadow-[0_20px_50px_rgba(0,34,35,0.5)]" onClick={(e) => e.stopPropagation()} />
          )}
        </div>
      </div>

      <div ref={progressRef} className="fixed top-0 left-0 h-[2px] bg-[#00b3b5] z-[100] w-0 transition-none"></div>

      {/* 헤더 */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? "bg-[#f2fcfc]/95 backdrop-blur-md border-[#bfeaea] shadow-sm py-4" : "bg-transparent border-transparent py-8"}`}>
        <header className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="/" className="z-50 flex items-center">
            {/* 로고 색상 필터링 (밝은테마/어두운테마) */}
            <img 
              src="/images/logo.png" 
              alt="SIGNATURE GWANGGYO II Logo" 
              className={`object-contain transition-all duration-500 ${isScrolled ? "h-10" : "h-12"}`}
              style={{ filter: isScrolled ? "brightness(0) saturate(100%) invert(18%) sepia(51%) saturate(2891%) hue-rotate(162deg) brightness(96%) contrast(101%)" : "brightness(0) saturate(100%) invert(95%) sepia(12%) saturate(301%) hue-rotate(134deg) brightness(106%) contrast(96%)" }}
            />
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
            <a href="/#contact" className={`hidden md:flex items-center justify-center px-8 py-3.5 text-sm font-black tracking-widest uppercase rounded-full transition-all duration-300 ${isScrolled ? "bg-[#002223] text-[#e6f9f9] hover:bg-[#00b3b5]" : "bg-[#e6f9f9] text-[#002223] hover:bg-[#00b3b5] hover:text-[#e6f9f9]"}`}>
              관심고객등록
            </a>
            <button className={`lg:hidden transition-colors ${isScrolled ? "text-[#004445]" : "text-[#e6f9f9]"}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </header>
      </div>

      {/* 모바일 메뉴 오버레이 */}
      <div 
        className="fixed inset-0 z-[60] bg-[#e6f9f9] transition-all duration-700 ease-in-out flex flex-col justify-center px-8 overflow-y-auto"
        style={{ 
          clipPath: isMobileMenuOpen ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
          pointerEvents: isMobileMenuOpen ? 'auto' : 'none' 
        }}
      >
        <button className="absolute top-8 right-6 p-4 text-[#004445] hover:rotate-90 transition-transform" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="absolute top-8 left-6 z-50 flex items-center">
          <img src="/images/logo.png" alt="SIGNATURE GWANGGYO II Logo" className="h-10 object-contain" style={{ filter: "brightness(0) saturate(100%) invert(18%) sepia(51%) saturate(2891%) hue-rotate(162deg) brightness(96%) contrast(101%)" }} />
        </div>
        <nav className="flex flex-col space-y-8 text-left py-20 mt-10 tracking-tight">
          {navItems.map((item, idx) => (
            <div key={idx} className="flex flex-col transition-all duration-500" style={{ transitionDelay: `${idx * 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0, transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)' }}>
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-black text-[#002223] hover:text-[#00b3b5] transition-colors inline-block w-fit">
                {item.name}
              </a>
              {item.subItems && item.subItems.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-4 pl-1">
                  {item.subItems.map((sub, j) => (
                    <a key={j} href={sub.link} onClick={() => setIsMobileMenuOpen(false)} className="text-[#00888a] hover:text-[#004445] text-sm font-medium border-b border-transparent hover:border-[#004445] pb-1 break-keep">
                      {sub.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* ⭐️ 히어로 섹션 (분양정보 및 사업개요) */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 overflow-hidden bg-[#002223]">
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#001717] to-[#002223]"></div>
        {/* A.3 (건물 투시도)를 어둡게 배경으로 활용 */}
        <img src="/images/A.3 conv 0.png" alt="시그니처 광교 2차 투시도" className="absolute inset-0 z-0 w-full h-full object-cover opacity-20 blur-[2px] transform scale-105" />
        
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 tracking-tight">
          <div className="flex items-center gap-4 mb-4 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="w-12 h-[1px] bg-[#00b3b5]"></span>
            <span className="text-[#00b3b5] font-bold tracking-[0.3em] text-sm uppercase">Overview</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-[5rem] font-black text-[#e6f9f9] leading-[1.1] tracking-tighter scroll-anim opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: "0.2s" }}>
            분양정보 및 사업개요
          </h1>
          <p className="text-lg md:text-xl text-[#80dfdf] font-medium mt-6 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 max-w-2xl break-keep" style={{ transitionDelay: "0.3s" }}>
            시그니처 광교 2차 지식산업센터의<br className="hidden md:block"/>
            상세한 건축 규모와 층별 구성을 안내해 드립니다.
          </p>
        </div>
      </section>

      {/* ⭐️ 1. 사업개요 테이블 및 투시도 (A.3 적용) */}
      <section className="py-24 md:py-32 bg-[#f2fcfc] relative tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="flex flex-col xl:flex-row gap-16 items-start scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <div className="xl:w-1/3">
              <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">01. Project Summary</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter leading-tight mb-8">사업개요</h2>
              
              <ul className="flex flex-col gap-6 text-[#004445] border-t border-[#bfeaea] pt-8">
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">사업명</strong>
                  <span className="font-black text-lg">시그니처광교 2 지식산업센터<br/><span className="text-sm font-medium text-[#00888a]">(광교지구 택지개발사업 도시지원시설 14-2-1BL)</span></span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">대지위치</strong>
                  <span className="font-bold text-lg">경기도 용인시 수지구 상현동 1187</span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">대지면적</strong>
                  <span className="font-bold text-lg">7,968.30㎡ <span className="text-[#00888a] font-medium">(2,410.41평)</span></span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">건축규모</strong>
                  <span className="font-bold text-lg">지하 4층 ~ 지상 10층 <span className="text-[#00888a] font-medium">(높이: 49.87m)</span></span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">연면적</strong>
                  <span className="font-bold text-lg">31,966.29㎡ <span className="text-[#00888a] font-medium">(9,669.80평)</span></span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b border-[#bfeaea]/50 pb-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">용도</strong>
                  <span className="font-bold text-lg">공장(지식산업센터, 기숙사), 근린생활시설</span>
                </li>
                <li className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                  <strong className="sm:w-28 text-[#00888a] font-bold tracking-widest text-sm">주차대수</strong>
                  <span className="font-bold text-lg">225대 <span className="text-[#00888a] font-medium">(법정대비 193.97%)</span></span>
                </li>
              </ul>
            </div>

            <div 
              className="xl:w-2/3 w-full bg-[#e6f9f9] rounded-[2rem] p-4 md:p-8 shadow-[0_20px_50px_rgba(0,179,181,0.08)] cursor-pointer group border border-[#bfeaea]"
              onClick={() => setSelectedImage("/images/A.3 conv 0.png")}
            >
              {/* 이미지 원본 비율 보호 (잘림 방지) */}
              <div className="relative w-full h-full overflow-hidden bg-[#f2fcfc] rounded-xl flex items-center justify-center">
                <img 
                  src="/images/A.3 conv 0.png" 
                  alt="사업개요 및 투시도" 
                  className="w-full h-auto max-h-[800px] object-contain transform group-hover:scale-[1.02] transition-transform duration-[3000ms] ease-out" 
                />
                <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                  <div className="bg-[#e6f9f9] text-[#004445] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ⭐️ 2. 캠퍼스 타운 형성 (A.11 적용) */}
      <section className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">02. Master Plan</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-4">시그니처 광교 Campus Town</h2>
            <p className="text-xl md:text-2xl text-[#006668] font-medium max-w-3xl mx-auto break-keep">시그니처 광교 1차와 2차가 만나 거대한 비즈니스 캠퍼스 타운을 형성합니다.</p>
          </div>

          <div 
            className="w-full bg-[#f2fcfc] rounded-[2rem] shadow-[0_20px_50px_rgba(0,179,181,0.08)] cursor-pointer group scroll-anim opacity-0 translate-y-10 transition-all duration-1000 overflow-hidden border border-[#bfeaea] p-4 md:p-8"
            onClick={() => setSelectedImage("/images/A.11 conv 0.png")}
          >
            {/* 이미지 원본 비율 보호 */}
            <div className="relative w-full overflow-hidden bg-[#e6f9f9] rounded-xl flex justify-center">
              <img 
                src="/images/A.11 conv 0.png" 
                alt="시그니처 광교 Campus Town 조감도" 
                className="w-full h-auto max-h-[800px] object-contain transform group-hover:scale-[1.02] transition-transform duration-[3000ms] ease-out shadow-sm" 
              />
              <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-[#e6f9f9] text-[#004445] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                </div>
              </div>
            </div>
            <div className="pt-8 text-center px-4">
              <p className="text-[#006668] text-lg font-bold">단일 지식산업센터를 넘어선 대규모 비즈니스 클러스터의 시너지 효과를 누리십시오.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ⭐️ 3. 반도체기업 맞춤형 사옥 제안 (B.1 적용) */}
      <section className="py-24 md:py-32 bg-[#f2fcfc] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col xl:flex-row items-center gap-16">
          
          <div className="xl:w-1/3 space-y-6 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">03. Custom Space</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6 break-keep">반도체/IT 기업 최상의<br/>입지 거점 맞춤형 사옥</h2>
            <div className="w-16 h-[2px] bg-[#00b3b5] mb-8"></div>

            <ul className="space-y-6 text-[#004445]">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-sm font-bold shadow-md">✓</div>
                <div className="break-keep">
                  <strong className="block text-xl font-black mb-1 text-[#002223]">전국 사통팔달 교통망</strong>
                  <span className="text-sm font-medium text-[#00888a] leading-relaxed">동서남북 전국 이동이 편리한 최고의 물류/출퇴근 요지</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-sm font-bold shadow-md">✓</div>
                <div className="break-keep">
                  <strong className="block text-xl font-black mb-1 text-[#002223]">신축 즉시 입주 가능</strong>
                  <span className="text-sm font-medium text-[#00888a] leading-relaxed">성장관리권역 혜택과 함께 2025년 즉시 입주가 가능한 신축 물건</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-sm font-bold shadow-md">✓</div>
                <div className="break-keep">
                  <strong className="block text-xl font-black mb-1 text-[#002223]">우량 기업 맞춤 설계</strong>
                  <span className="text-sm font-medium text-[#00888a] leading-relaxed">4개층 통매입 사옥 배치, 대형 로비, 테라스 등 실입주 기업의 다양한 요구 설계 반영</span>
                </div>
              </li>
            </ul>

            <div className="mt-8 p-6 bg-[#e6f9f9] rounded-2xl border border-[#bfeaea]">
              <p className="text-[#00888a] text-sm font-bold leading-relaxed break-keep">
                <strong className="text-[#00b3b5]">대규모 실수요 기업 유치:</strong> 반도체, 공장제어, 정보통신, 제약 등 맞춤 공간 구성을 위한 반층, 층단위 위주 분양 가능
              </p>
            </div>
          </div>

          <div 
            className="xl:w-2/3 w-full bg-[#e6f9f9] rounded-[2rem] p-4 md:p-8 shadow-[0_20px_50px_rgba(0,179,181,0.06)] border border-[#bfeaea] cursor-pointer group scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200"
            onClick={() => setSelectedImage("/images/B.1 conv 0.png")}
          >
            <div className="relative w-full h-full overflow-hidden bg-[#f2fcfc] rounded-xl flex items-center justify-center">
              <img 
                src="/images/B.1 conv 0.png" 
                alt="맞춤형 사옥 제안 (전층/반층)" 
                className="w-full h-auto max-h-[700px] object-contain transform group-hover:scale-[1.02] transition-transform duration-[3000ms] ease-out" 
              />
              <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-[#e6f9f9] text-[#004445] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ⭐️ 4. S.Work, S.Avenue, S.Live 구역 안내 (A.12 적용) */}
      <section className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">04. Space Zoning</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-4">기능별로 특화된 완벽한 공간 분리</h2>
            <p className="text-xl md:text-2xl text-[#006668] font-medium max-w-3xl mx-auto break-keep">업무, 상업, 생활 공간이 유기적으로 연계되면서도 완벽히 분리되어 쾌적함을 극대화합니다.</p>
          </div>

          <div 
            className="w-full bg-[#f2fcfc] rounded-[2rem] shadow-[0_20px_50px_rgba(0,179,181,0.08)] cursor-pointer group scroll-anim opacity-0 translate-y-10 transition-all duration-1000 overflow-hidden border border-[#bfeaea] p-4 md:p-8"
            onClick={() => setSelectedImage("/images/A.12 conv 0.png")}
          >
            <div className="relative w-full overflow-hidden bg-[#e6f9f9] rounded-xl flex items-center justify-center">
              <img 
                src="/images/A.12 conv 0.png" 
                alt="단지 영역별 구분 조감도" 
                className="w-full h-auto max-h-[800px] object-contain transform group-hover:scale-[1.02] transition-transform duration-[3000ms] ease-out shadow-sm" 
              />
              <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-[#e6f9f9] text-[#004445] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#bfeaea] text-center">
              <div className="px-4">
                <h4 className="text-xl font-black text-[#002223] mb-2">S.Work <span className="text-sm font-medium text-[#00b3b5]">(업무공간)</span></h4>
                <p className="text-sm text-[#00888a] font-medium break-keep">첨단 시스템과 높은 층고를 자랑하는 메인 비즈니스 타워</p>
              </div>
              <div className="px-4 md:border-l md:border-r border-[#bfeaea]">
                <h4 className="text-xl font-black text-[#002223] mb-2">S.Live <span className="text-sm font-medium text-[#00b3b5]">(생활공간)</span></h4>
                <p className="text-sm text-[#00888a] font-medium break-keep">풀옵션 빌트인과 테라스를 갖춘 독립된 하이엔드 기숙사동</p>
              </div>
              <div className="px-4">
                <h4 className="text-xl font-black text-[#002223] mb-2">S.Avenue <span className="text-sm font-medium text-[#00b3b5]">(상업공간)</span></h4>
                <p className="text-sm text-[#00888a] font-medium break-keep">입주민과 유동인구를 모두 흡수하는 트렌디한 상업/편의 시설</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 관심고객 등록 폼 영역 */}
      <section id="contact" className="py-24 md:py-32 bg-[#f2fcfc] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6 break-keep">관심고객 등록</h2>
            <p className="text-[#00888a] font-medium text-lg leading-relaxed break-keep">
              상세한 분양가 및 잔여 호실 정보를<br/>가장 빠르게 안내해 드립니다.
            </p>
            <div className="w-12 h-[2px] bg-[#00b3b5] mt-10"></div>
          </div>
          
          <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative">
              <div className="relative">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] pb-4 appearance-none cursor-pointer focus:border-[#00b3b5] transition-colors" required>
                  <option value="" disabled className="text-[#00888a]">문의 유형을 선택해주세요</option>
                  <option value="분양정보 및 잔여호실 문의" className="bg-[#e6f9f9]">분양정보 및 잔여호실 문의</option>
                  <option value="사옥 이전 및 통매입 상담" className="bg-[#e6f9f9]">사옥 이전 및 통매입 상담</option>
                  <option value="정책자금 및 대출 상담" className="bg-[#e6f9f9]">정책자금 및 대출 상담</option>
                  <option value="기숙사/상가 분양 문의" className="bg-[#e6f9f9]">기숙사/상가 분양 문의</option>
                  <option value="홍보관 방문 예약" className="bg-[#e6f9f9]">홍보관 방문 예약</option>
                </select>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[#00a0a2] pointer-events-none">▼</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input name="성함" type="text" placeholder="성함" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors" required />
                </div>
                <div className="relative">
                  <input name="연락처" type="tel" placeholder="연락처 (- 없이)" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors" required />
                </div>
              </div>

              <div className="relative">
                <input name="업체명" type="text" placeholder="업체명 (선택)" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors" />
              </div>

              <div className="relative">
                <textarea name="문의사항" rows={2} placeholder="필요하신 평수 또는 궁금하신 점을 남겨주세요" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors resize-none" required />
              </div>

              <div className="flex items-start gap-3 pt-4">
                <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-4 h-4 accent-[#00b3b5] cursor-pointer shrink-0 border-[#bfeaea]" />
                <label htmlFor="privacy" className="text-[#00888a] text-xs md:text-sm leading-relaxed cursor-pointer break-keep">
                  개인정보 수집 및 이용에 동의합니다. (수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처, 업체명 / 보유기간: 목적 달성 후 즉시 파기)
                </label>
              </div>

              <button type="submit" className="w-full bg-[#004445] text-[#e6f9f9] py-5 text-sm md:text-base font-bold tracking-widest uppercase rounded-full hover:bg-[#00b3b5] transition-colors flex justify-center items-center gap-3 mt-4">
                <span>관심고객 등록하기</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#002223] py-16 md:py-24 text-[#80dfdf] text-xs md:text-sm border-t border-[#004445] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12 overflow-hidden">
          <div className="flex flex-col gap-4">
            <div className="flex items-center mb-2 group cursor-pointer relative">
              <img 
                src="/images/logo.png" 
                alt="SIGNATURE GWANGGYO II Footer Logo" 
                className="h-8 md:h-10 object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-opacity duration-300" 
              />
            </div>
            <span className="font-medium break-keep">경기도 용인시 수지구 포은대로59번길 40 (분양홍보관 위치)</span>
            <div className="text-[#e6f9f9] mt-4 flex items-center gap-4">
              <span className="font-bold tracking-widest text-xs uppercase text-[#00a0a2]">분양홍보관</span>
              <strong className="font-black text-2xl tracking-tighter text-[#00b3b5]">1533-2151</strong>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-6 max-w-md text-left md:text-right pt-2">
            <p className="leading-relaxed break-keep">
              본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br className="hidden md:block"/>
              모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.
            </p>
            <p className="text-[10px] tracking-widest uppercase font-bold text-[#006668]">
              © SIGNATURE GWANGGYO II. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      {/* 글로벌 CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scroll-anim { 
          transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-draw-line {
          transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        html { scroll-behavior: smooth; scroll-padding-top: 100px; }
      `}} />
    </div>
  );
}