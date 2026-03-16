"use client";

import React, { useEffect, useState } from "react";

export default function Overview() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      }, 
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    
    const timer = setTimeout(() => {
      document.querySelectorAll(".scroll-anim").forEach(el => observer.observe(el));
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

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      {/* 라이트박스 모달 */}
      <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#0A1628]/90 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImage(null)}></div>
        <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-white/50 hover:text-white hover:rotate-90 transition-all duration-300">
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className={`relative z-10 w-full max-w-[1400px] max-h-[90vh] px-4 md:px-12 transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && (
            <img src={selectedImage} alt="확대 이미지" className="w-full h-full object-contain max-h-[85vh] mx-auto rounded-xl md:rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
          )}
        </div>
      </div>

      <div className="fixed top-0 left-0 h-1 bg-[#60A5FA] z-[100] transition-all duration-150 ease-out" style={{ width: `${scrollProgress * 100}%` }}></div>

      <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/>
            <feColorMatrix type="saturate" values="0"/>
            <feBlend in2="SourceGraphic" mode="multiply"/>
          </filter>
        </defs>
      </svg>
      <div className="fixed inset-0 z-[999] pointer-events-none opacity-[0.03] mix-blend-multiply" style={{ filter: "url(#noise)" }}></div>

      {/* 헤더 */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-4 md:px-8 ${isScrolled ? "pt-3" : "pt-6"}`}>
        <header className={`max-w-[1600px] mx-auto flex justify-between items-center transition-all duration-500 rounded-full ${isScrolled ? "bg-[#0A1628]/90 backdrop-blur-xl shadow-2xl px-6 md:px-10 py-3 border border-[#60A5FA]/20" : "bg-transparent px-2 md:px-6 py-2"}`}>
          <a href="/" className="z-50 flex items-center group relative overflow-hidden">
            <img src="/images/logo3.png" alt="현대 테라타워 CMC" className={`object-contain transition-all duration-500 h-10 md:h-12 lg:h-14 brightness-0 invert`} />
            <span className="absolute inset-0 -translate-x-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"></span>
          </a>

          <nav className={`hidden lg:flex space-x-12 text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 text-white`}>
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group py-2">
                <a href={item.link} className="hover:text-[#60A5FA] transition-colors relative pb-1 block">
                  {item.name}
                  <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </a>
                {item.subItems && item.subItems.length > 0 && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <div className="bg-[#0B1E36]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-3 flex flex-col gap-2 relative overflow-hidden">
                      <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#60A5FA]/20 rounded-full blur-xl pointer-events-none"></div>
                      {item.subItems.map((sub, j) => (
                        <a key={j} href={sub.link} className="text-white/70 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-xl text-center text-xs font-bold transition-all whitespace-nowrap z-10">
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-4 z-50">
            <a href="/#contact" className={`hidden md:flex relative items-center gap-2 px-8 py-3.5 text-sm font-black tracking-widest rounded-full transition-all duration-500 overflow-hidden group ${isScrolled ? "bg-white text-[#0A1628]" : "bg-[#60A5FA] text-white"}`}>
              <span className={`relative z-10 transition-colors duration-300 ${isScrolled ? "group-hover:text-white" : "group-hover:text-[#0A1628]"}`}>상담예약</span>
              <span className={`absolute inset-0 translate-y-[100%] rounded-full group-hover:translate-y-0 transition-transform duration-500 ease-out ${isScrolled ? "bg-[#60A5FA]" : "bg-white"}`}></span>
            </a>
            <button className={`lg:hidden transition-colors p-2 text-white hover:text-[#60A5FA]`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </button>
          </div>
        </header>
      </div>

      {/* 모바일 메뉴 */}
      <div className={`fixed inset-0 z-[60] bg-[#0B1E36] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMobileMenuOpen ? "clip-circle-full" : "clip-circle-zero"} flex flex-col justify-center px-8 overflow-y-auto`}>
        <button className="absolute top-10 right-8 text-white hover:rotate-90 transition-transform duration-500" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <nav className="flex flex-col space-y-8 text-left text-white/70 py-20">
          {navItems.map((item, idx) => (
            <div key={idx} className="mobile-menu-item flex flex-col" style={{ transitionDelay: `${idx * 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0, transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-30px)' }}>
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-4xl sm:text-5xl font-black text-[#F4F2EA]/30 hover:text-[#60A5FA] transition-colors duration-500 inline-block w-fit">
                {item.name}<span className="text-[#60A5FA]">.</span>
              </a>
              {item.subItems && item.subItems.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-4 pl-2">
                  {item.subItems.map((sub, j) => (
                    <a key={j} href={sub.link} onClick={() => setIsMobileMenuOpen(false)} className="text-[#F4F2EA]/50 hover:text-white text-sm font-bold bg-white/5 px-4 py-2 rounded-full">
                      {sub.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-8 mt-4 border-t border-white/10 w-full mobile-menu-item" style={{ transitionDelay: '0.4s', opacity: isMobileMenuOpen ? 1 : 0 }}>
            <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center justify-center w-full bg-[#60A5FA] text-white text-xl font-bold py-5 rounded-full shadow-lg hover:shadow-[#60A5FA]/50 transition-shadow">
              고객상담 접수
            </a>
          </div>
        </nav>
      </div>

      {/* 서브페이지 타이틀 섹션 (네이비 바탕 + 흰색 타이포그래피) */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 flex flex-col items-center justify-center overflow-hidden bg-[#0B1E36]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.2] z-[5] pointer-events-none" style={{ background: "conic-gradient(from 180deg at 50% 50%, #60A5FA, #0B1E36, #1A365D, #60A5FA)", borderRadius: "50%", filter: "blur(120px)" }} />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
          <span className="font-black text-[15vw] leading-none tracking-tighter whitespace-nowrap text-white font-serif">OVERVIEW</span>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-3 mb-6 scroll-anim" style={{ animationDelay: "0.1s" }}>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
            <span className="text-[#60A5FA] font-bold tracking-[0.3em] text-sm uppercase">Project Information</span>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter scroll-anim" style={{ transitionDelay: "0.2s" }}>사업개요</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 font-medium mt-6 scroll-anim tracking-wide max-w-2xl mx-auto" style={{ transitionDelay: "0.3s" }}>
            비즈니스의 압도적 가치, 성공을 향한 최적의 플랫폼
          </p>
        </div>
      </section>

      {/* 메인 콘텐츠: 사업개요 설명 및 화보형 갤러리 */}
      <main className="py-20 md:py-32 bg-[#F5F4F0]">
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-24 md:mb-40 flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          <div className="lg:w-1/2 scroll-anim">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0A1628] leading-[1.3] mb-8 tracking-tighter">
              남부 경기권 <br/>
              <span className="text-[#1A365D]">대규모 복합 지식산업센터</span>
            </h3>
            <div className="w-24 h-1 bg-[#1A365D] mb-8 animate-draw-line"></div>
          </div>
          
          <div className="lg:w-1/2 scroll-anim" style={{ transitionDelay: "0.2s" }}>
            <p className="text-lg md:text-xl text-[#0A1628]/70 font-medium leading-[1.8] mb-8">
              오산 현대 테라타워 CMC는 2023년 준공된 남부 경기권 대규모 복합 지식산업센터로 기업 업무시설과 생활 편의시설이 함께 조성된 비즈니스 복합단지입니다.
            </p>
            <p className="text-lg md:text-xl text-[#0A1628]/70 font-medium leading-[1.8] mb-10">
              지식산업센터(사무실·공장·연구소), 풀옵션 기숙사, 근린생활시설, 의료시설 등 다양한 시설이 함께 구성되어 기업 활동과 근무 환경을 동시에 지원합니다.
            </p>
            <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-[#1A365D] shadow-sm">
              <p className="text-[#0A1628] font-bold text-base md:text-lg leading-relaxed">
                현재 일부 잔여 호실에 대해 <span className="text-[#1A365D]">특별 할인 조건으로 즉시 입주 가능</span>한 지식산업센터, 기숙사, 상업시설, 의료시설을 공급하고 있습니다.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-32 md:mb-48">
          <div className="bg-white rounded-[3rem] p-6 md:p-12 shadow-[0_20px_60px_rgba(10,22,40,0.05)] border border-[#0A1628]/5 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-10 scroll-anim">
              <span className="w-12 h-px bg-[#1A365D]"></span>
              <span className="text-[#1A365D] font-bold tracking-[0.2em] text-sm uppercase">Gallery Overview (클릭하여 확대)</span>
            </div>

            <div className="w-full scroll-anim mb-10 relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-[#F5F4F0] group cursor-pointer" onClick={() => setSelectedImage("/images/사업개요.png")}>
              <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
                <img src="/images/사업개요.png" alt="오산 현대 테라타워 CMC 조감도" className="w-full h-full object-contain mix-blend-multiply transform group-hover:scale-105 transition-transform duration-[8000ms] ease-out"/>
              </div>
              <div className="absolute inset-0 bg-[#0A1628]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white text-[#0A1628] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                <div className="bg-[#1A365D]/90 backdrop-blur-md px-5 py-2 md:px-6 md:py-2.5 rounded-full text-white font-bold text-xs md:text-sm tracking-widest shadow-lg">
                  # Main Overview
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="scroll-anim relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-[#F5F4F0] group cursor-pointer" style={{ transitionDelay: "0.2s" }} onClick={() => setSelectedImage("/images/사업개요-공급내용1.png")}>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img src="/images/사업개요-공급내용1.png" alt="공급내용 1" className="w-full h-full object-contain mix-blend-multiply transform group-hover:scale-105 transition-transform duration-[8000ms] ease-out"/>
                </div>
                <div className="absolute inset-0 bg-[#0A1628]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white text-[#0A1628] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                  <div className="bg-[#1A365D]/90 backdrop-blur-md px-5 py-2 md:px-6 md:py-2.5 rounded-full text-white font-bold text-xs md:text-sm tracking-widest shadow-lg">
                    # Facilities 01
                  </div>
                </div>
              </div>

              <div className="scroll-anim relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-[#F5F4F0] group cursor-pointer" style={{ transitionDelay: "0.4s" }} onClick={() => setSelectedImage("/images/사업개요-공급내용2.png")}>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img src="/images/사업개요-공급내용2.png" alt="공급내용 2" className="w-full h-full object-contain mix-blend-multiply transform group-hover:scale-105 transition-transform duration-[8000ms] ease-out"/>
                </div>
                <div className="absolute inset-0 bg-[#0A1628]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white text-[#0A1628] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                  <div className="bg-[#1A365D]/90 backdrop-blur-md px-5 py-2 md:px-6 md:py-2.5 rounded-full text-white font-bold text-xs md:text-sm tracking-widest shadow-lg">
                    # Facilities 02
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32 md:mb-48">
          <div className="scroll-anim bg-white p-10 md:p-16 rounded-[2.5rem] shadow-[0_15px_40px_rgba(10,22,40,0.06)] hover:shadow-2xl transition-shadow duration-500 border border-[#0A1628]/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#1A365D]"></div>
            <h4 className="text-2xl md:text-4xl font-black text-[#0A1628] mb-10 tracking-tighter">주요 공급시설</h4>
            <div className="space-y-8">
              {[
                { title: "지식산업센터", desc: "사무실 · 공장 · 연구소 등 다양한 기업 입주 가능" },
                { title: "기숙사", desc: "풀옵션 구성, 임대 및 실사용 가능" },
                { title: "근린생활시설", desc: "다양한 면적의 상업시설 구성" },
                { title: "의료시설", desc: "약 345평 규모 메디컬 시설" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 border-b border-[#0A1628]/5 pb-6 last:border-0 last:pb-0 group">
                  <div className="text-[#1A365D] font-bold text-lg md:text-xl shrink-0 w-40 flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full"></span>{item.title}
                  </div>
                  <div className="text-[#0A1628]/70 font-medium text-base md:text-lg group-hover:text-[#0A1628] transition-colors">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="scroll-anim bg-[#1A365D] p-10 md:p-16 rounded-[2.5rem] shadow-[0_15px_40px_rgba(10,22,40,0.2)] hover:shadow-2xl transition-shadow duration-500 relative overflow-hidden" style={{ transitionDelay: "0.2s" }}>
            <div className="absolute top-0 left-0 w-full h-2 bg-[#60A5FA]"></div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#60A5FA]/20 rounded-full blur-3xl pointer-events-none"></div>

            <h4 className="text-2xl md:text-4xl font-black text-white mb-10 tracking-tighter">추천 대상</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {[
                "기업 이전 및 사옥 이전",
                "신규 창업 및 스타트업",
                "자영업 창업 및 상업시설 운영",
                "기숙사 임대 투자"
              ].map((target, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl font-bold text-white text-center md:text-left flex items-center justify-center md:justify-start gap-4 group hover:bg-white hover:text-[#1A365D] transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-[#60A5FA] group-hover:bg-[#1A365D]"></span>
                  {target}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="scroll-anim relative bg-white border border-[#1A365D]/10 rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#1A365D]"></div>
            <div className="relative z-10">
              <span className="text-[#1A365D] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Consultation</span>
              <h3 className="text-3xl md:text-5xl font-black text-[#0A1628] leading-tight mb-8 tracking-tighter">현장 상담 안내</h3>
              <p className="text-base md:text-xl text-[#0A1628]/70 font-medium max-w-3xl mx-auto leading-relaxed mb-6">
                오산 현대 테라타워 CMC의 특별 분양 조건과 잔여 호실 정보는 현장 직영 분양홍보관 상담을 통해 확인하실 수 있습니다.
              </p>
              <p className="text-base md:text-xl text-[#0A1628]/70 font-medium max-w-3xl mx-auto leading-relaxed mb-12">
                기업 경쟁력을 높일 수 있는 남부 경기권 대표 지식산업센터 비즈니스 공간을 직접 확인해 보시기 바랍니다.
              </p>
              <a href="/#contact" className="inline-flex items-center gap-3 bg-[#1A365D] text-white px-10 py-5 rounded-full font-black text-lg hover:bg-[#60A5FA] transition-colors duration-300 shadow-md">
                고객상담 접수 바로가기
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-4 4m4-4H3"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* 폼 영역 (관심고객 등록) - 모든 폼 통일 */}
      <section id="contact" className="py-24 md:py-40 bg-white relative border-t border-[#0A1628]/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          
          <div className="scroll-anim relative bg-[#0B1E36] rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="text-center mb-16 relative z-10">
              <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
              <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-4">관심고객 등록</h2>
              <p className="text-white/60 font-medium text-lg">상세 위치 정보 및 특별 분양 혜택을 빠르게 안내해 드립니다.</p>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); alert("상담 신청이 완료되었습니다."); }} className="space-y-10 relative z-10">
              <div className="relative group">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white pb-4 appearance-none cursor-pointer focus:border-[#60A5FA] transition-colors" required>
                  <option value="" disabled className="bg-[#0B1E36] text-white/30">문의 유형을 선택해주세요</option>
                  <option value="지식산업센터 분양/임대" className="bg-[#0B1E36]">지식산업센터 분양/임대</option>
                  <option value="기숙사 분양/임대" className="bg-[#0B1E36]">기숙사 분양/임대</option>
                  <option value="상업시설(상가) 문의" className="bg-[#0B1E36]">상업시설(상가) 문의</option>
                  <option value="의료시설 문의" className="bg-[#0B1E36]">의료시설 문의</option>
                  <option value="기타 방문예약 문의" className="bg-[#0B1E36]">기타 방문예약 문의</option>
                </select>
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">▼</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group">
                  <input name="성함" type="text" placeholder="성함" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors" required />
                  <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
                </div>
                <div className="relative group">
                  <input name="연락처" type="tel" placeholder="연락처 (- 없이)" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors" required />
                  <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
                </div>
              </div>

              <div className="relative group">
                <input name="업체명" type="text" placeholder="업체명 (선택)" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors" />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              <div className="relative group">
                <textarea name="문의사항" rows={1} placeholder="필요하신 평수나 궁금하신 점을 남겨주세요" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors resize-none overflow-hidden" required />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-5 h-5 accent-[#60A5FA] cursor-pointer" />
                <label htmlFor="privacy" className="text-white/60 text-sm leading-relaxed cursor-pointer select-none">
                  개인정보 수집 및 이용에 동의합니다. <br className="md:hidden"/>(수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처, 업체명 / 보유기간: 목적 달성 후 즉시 파기)
                </label>
              </div>

              <button type="submit" className="w-full mt-6 bg-white text-[#0B1E36] rounded-full font-black text-xl tracking-widest py-6 hover:bg-[#60A5FA] hover:text-white transition-all duration-500 flex justify-center items-center gap-3 shadow-lg group overflow-hidden relative">
                <span className="relative z-10">상담 신청하기</span>
                <svg className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#050C17] py-20 text-white/40 text-sm border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-10 text-center md:text-left">
          <div className="flex flex-col gap-3">
            <img src="/images/logo3.png" alt="로고" className="h-8 md:h-10 object-contain brightness-0 invert opacity-40 mb-4 mx-auto md:mx-0" />
            <span className="font-bold">분양 홍보관 | 상호: 케이케이솔루션 | 사업자번호: 135-31-54956 | 관리자: 김기강</span>
            <span className="text-white mt-2 flex items-center justify-center md:justify-start gap-4">
              상담문의 <strong className="font-black text-2xl tracking-tighter text-[#60A5FA]">1800-3357</strong>
            </span>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6 max-w-md">
            <p className="text-xs leading-relaxed">
              본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br/>
              모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.
            </p>
            <p className="text-[10px] tracking-widest uppercase font-bold text-white/20">
              © 2026 OSAN HYUNDAI TERA TOWER CMC. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      {/* 글로벌 CSS */}
      <style jsx global>{`
        .scroll-anim { opacity: 0; transform: translateY(40px) scale(0.98); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-anim.is-visible { opacity: 1; transform: translateY(0) scale(1); }
        .animate-draw-line { width: 0; transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .is-visible .animate-draw-line { width: 6rem; }
        .clip-circle-full { clip-path: circle(150% at top right); }
        .clip-circle-zero { clip-path: circle(0% at top right); }
        .mobile-menu-item { transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes shine { 100% { transform: translateX(100%); } }
        .animate-shine { animation: shine 1.5s ease-in-out forwards; }
        html { scroll-behavior: smooth; scroll-padding-top: 100px; }
      `}</style>
    </div>
  );
}