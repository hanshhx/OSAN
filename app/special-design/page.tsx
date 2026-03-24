"use client";

import React, { useEffect, useState, useRef } from "react";

export default function SpecialDesign() {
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
    formData.append("subject", "🚨 [시그니처 광교 2차] 특화설계 페이지 - 관심고객 등록");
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

      {/* 라이트박스 모달 */}
      <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#001717]/90 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImage(null)}></div>
        <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-[#00b3b5] hover:text-[#e6f9f9] hover:rotate-90 transition-all duration-300">
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className={`relative z-10 w-full max-w-[1600px] h-[90vh] px-4 md:px-12 flex items-center justify-center transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && (
            <img src={selectedImage} alt="확대 이미지" className="max-w-full max-h-full object-contain shadow-[0_20px_50px_rgba(0,34,35,0.5)] rounded-lg bg-white p-2" onClick={(e) => e.stopPropagation()} />
          )}
        </div>
      </div>

      <div ref={progressRef} className="fixed top-0 left-0 h-[2px] bg-[#00b3b5] z-[100] w-0 transition-none"></div>

      {/* 헤더 */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? "bg-[#f2fcfc]/95 backdrop-blur-md border-[#bfeaea] shadow-sm py-4" : "bg-transparent border-transparent py-8"}`}>
        <header className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="/" className="z-50 flex items-center">
            {/* ⭐️ 로고: 흑백 반전 필터를 통해 흰색/검정색으로 처리 */}
            <img 
              src="/images/logo.png" 
              alt="SIGNATURE GWANGGYO II Logo" 
              className={`object-contain transition-all duration-500 ${isScrolled ? "h-10 brightness-0" : "h-12 brightness-0 invert"}`}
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
          <img src="/images/logo.png" alt="SIGNATURE GWANGGYO II Logo" className="h-10 object-contain brightness-0" />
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

      {/* 서브페이지 히어로 섹션 */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 overflow-hidden bg-[#002223]">
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#001717] to-[#002223]"></div>
        
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 tracking-tight">
          <div className="flex items-center gap-4 mb-4 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="w-12 h-[1px] bg-[#00b3b5]"></span>
            <span className="text-[#00b3b5] font-bold tracking-[0.3em] text-sm uppercase">Special Design</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-[5rem] font-black text-[#e6f9f9] leading-[1.1] tracking-tighter scroll-anim opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: "0.2s" }}>
            특화설계
          </h1>
          <p className="text-lg md:text-xl text-[#80dfdf] font-medium mt-6 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 max-w-2xl break-keep" style={{ transitionDelay: "0.3s" }}>
            업무 효율을 극대화하는 비즈니스 공간부터<br className="hidden md:block"/>
            워라밸을 완성하는 하이엔드 기숙사까지, 완벽한 스케일을 확인하세요.
          </p>
        </div>
      </section>

      {/* ⭐️ 1. 단지 배치도 섹션: 사진 짤림 방지 보강 */}
      <section className="py-24 md:py-32 bg-[#f2fcfc] relative tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <div>
              <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">01. Master Plan</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter">단지 배치도</h2>
            </div>
            <p className="text-[#00888a] font-medium text-lg max-w-lg md:text-right border-l-4 border-[#00b3b5] pl-5 md:border-l-0 md:pl-0 md:border-r-4 md:pr-5">
              S.Work(업무공간), S.Avenue(상업공간), S.Live(생활공간)가<br className="hidden md:block"/>
              유기적으로 연계된 독보적인 단지 배치
            </p>
          </div>
          
          <div 
            className="w-full bg-[#e6f9f9] rounded-[2rem] shadow-[0_20px_50px_rgba(0,179,181,0.08)] cursor-pointer group scroll-anim opacity-0 translate-y-10 transition-all duration-1000 overflow-hidden border border-[#bfeaea] p-4 md:p-8"
            onClick={() => setSelectedImage("/images/A.14 conv 0.png")}
          >
            {/* ⭐️ 사진 짤림 방지: contain 적용 및 배경 처리 */}
            <div className="relative w-full overflow-hidden bg-white rounded-xl flex items-center justify-center">
              <img 
                src="/images/A.14 conv 0.png" 
                alt="시그니처 광교 2차 단지 배치도" 
                className="w-full h-auto max-h-[700px] object-contain transform group-hover:scale-[1.02] transition-transform duration-[3000ms] ease-out shadow-sm" 
              />
              <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
                <div className="bg-[#e6f9f9] text-[#004445] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐️ 2. S.WORK 업무공간 섹션: 사진 짤림 방지 및 카드 디자인 보강 */}
      <section className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">02. S.WORK Design</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6">업무공간 특화설계</h2>
            <div className="w-16 h-[2px] bg-[#00b3b5] animate-draw-line"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <div 
              className="bg-[#f2fcfc] rounded-[2rem] shadow-[0_10px_40px_rgba(0,179,181,0.06)] overflow-hidden cursor-pointer group scroll-anim opacity-0 translate-y-10 duration-1000 flex flex-col border border-[#bfeaea]"
              onClick={() => setSelectedImage("/images/A.16 conv 0.png")}
            >
              {/* ⭐️ 사진 짤림 방지: aspect-ratio 상자 안에 contain 처리 */}
              <div className="w-full aspect-[4/3] bg-white overflow-hidden relative flex items-center justify-center p-6 md:p-10">
                <img src="/images/A.16 conv 0.png" alt="S.WORK 층별 특화설계" className="max-w-full max-h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-[3000ms]" />
                <div className="absolute inset-0 bg-[#001717]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="bg-[#e6f9f9]/90 backdrop-blur-sm text-[#004445] w-14 h-14 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10 bg-[#f2fcfc] border-t border-[#bfeaea]">
                <h3 className="text-2xl font-black text-[#002223] tracking-tight group-hover:text-[#00b3b5] transition-colors">기업 규모에 맞춘 층별 특화</h3>
                <p className="mt-3 text-[#00888a] font-medium break-keep">다양한 기업의 니즈를 충족시키는 최적화된 공간 배치와 특화된 설계를 제공합니다.</p>
              </div>
            </div>

            <div 
              className="bg-[#f2fcfc] rounded-[2rem] shadow-[0_10px_40px_rgba(0,179,181,0.06)] overflow-hidden cursor-pointer group scroll-anim opacity-0 translate-y-10 duration-1000 delay-100 flex flex-col border border-[#bfeaea]"
              onClick={() => setSelectedImage("/images/A.17 conv 0.png")}
            >
              <div className="w-full aspect-[4/3] bg-white overflow-hidden relative flex items-center justify-center p-6 md:p-10">
                <img src="/images/A.17 conv 0.png" alt="S.WORK 테라스 및 채광" className="max-w-full max-h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-[3000ms]" />
                <div className="absolute inset-0 bg-[#001717]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-[#e6f9f9]/90 backdrop-blur-sm text-[#004445] w-14 h-14 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10 bg-[#f2fcfc] border-t border-[#bfeaea]">
                <h3 className="text-2xl font-black text-[#002223] tracking-tight group-hover:text-[#00b3b5] transition-colors">쾌적함을 더하는 공간 설계</h3>
                <p className="mt-3 text-[#00888a] font-medium break-keep">탁 트인 개방감과 자연 채광을 극대화하여 업무의 질을 높이는 혁신적인 디자인입니다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐️ 3. S.LIVE 생활공간 섹션: 사진 짤림 방지 보강 */}
      <section className="py-24 md:py-32 bg-[#f2fcfc] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <div>
              <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">03. S.LIVE Design</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter">생활공간(기숙사) 특화설계</h2>
            </div>
            <p className="text-[#00888a] font-medium text-lg max-w-lg md:text-right border-l-4 border-[#00b3b5] pl-5 md:border-l-0 md:pl-0 md:border-r-4 md:pr-5">
              1LDK+3R 구조, 풀옵션 빌트인, 개별 테라스까지<br className="hidden md:block"/>
              워라밸을 완벽하게 실현하는 하이엔드 주거 공간
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              className="bg-[#e6f9f9] rounded-[2rem] shadow-[0_10px_30px_rgba(0,179,181,0.05)] overflow-hidden cursor-pointer group scroll-anim opacity-0 translate-y-10 duration-1000 flex flex-col border border-[#bfeaea]"
              onClick={() => setSelectedImage("/images/A.31 conv 0.png")}
            >
              <div className="w-full aspect-[4/3] bg-white overflow-hidden relative flex items-center justify-center p-6 md:p-10">
                <img src="/images/A.31 conv 0.png" alt="S.LIVE 생활공간 컨셉" className="max-w-full max-h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-[3000ms]" />
              </div>
              <div className="p-8 text-center bg-[#f2fcfc] border-t border-[#bfeaea]">
                <h4 className="text-xl font-black text-[#004445] group-hover:text-[#00b3b5] transition-colors">기숙사 조감도 및 테마</h4>
              </div>
            </div>

            <div 
              className="bg-[#e6f9f9] rounded-[2rem] shadow-[0_10px_30px_rgba(0,179,181,0.05)] overflow-hidden cursor-pointer group scroll-anim opacity-0 translate-y-10 duration-1000 delay-100 flex flex-col border border-[#bfeaea]"
              onClick={() => setSelectedImage("/images/A.32 conv 0.png")}
            >
              <div className="w-full aspect-[4/3] bg-white overflow-hidden relative flex items-center justify-center p-6 md:p-10">
                <img src="/images/A.32 conv 0.png" alt="S.LIVE 빌트인 시스템" className="max-w-full max-h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-[3000ms]" />
              </div>
              <div className="p-8 text-center bg-[#f2fcfc] border-t border-[#bfeaea]">
                <h4 className="text-xl font-black text-[#004445] group-hover:text-[#00b3b5] transition-colors">빌트인 & 스마트 시스템</h4>
              </div>
            </div>

            <div className="bg-[#e6f9f9] rounded-[2rem] shadow-[0_10px_30px_rgba(0,179,181,0.05)] p-8 md:p-10 flex flex-col justify-center scroll-anim opacity-0 translate-y-10 duration-1000 delay-200 md:col-span-2 lg:col-span-1 border border-[#bfeaea]">
              <h4 className="text-2xl font-black text-[#002223] mb-8 pb-4 border-b-2 border-[#00b3b5] flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00b3b5]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                라이브형(구: 기숙사) 특장점
              </h4>
              <ul className="space-y-6 text-[#004445]">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div className="break-keep">
                    <strong className="block text-lg font-bold mb-1">분양형 마지막 상품</strong>
                    <span className="text-sm font-medium text-[#00888a] leading-relaxed">규제 강화로 더 이상 신규 허가 불가!</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div className="break-keep">
                    <strong className="block text-lg font-bold mb-1">근로자 정주 여건 개선</strong>
                    <span className="text-sm font-medium text-[#00888a] leading-relaxed">출퇴근 시간 단축으로 업무 효율성 증가</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div className="break-keep">
                    <strong className="block text-lg font-bold mb-1">인재 유치 및 유지에 유리</strong>
                    <span className="text-sm font-medium text-[#00888a] leading-relaxed block">지방 또는 원거리 인력의 유입 용이 및 복지 만족도 향상</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div className="break-keep">
                    <strong className="block text-lg font-bold mb-1">사업자 등록 가능</strong>
                    <span className="text-sm font-medium text-[#00888a] leading-relaxed block">복합용도 공간으로 업무-생활 경계 허물기 가능</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-1 rounded-full bg-[#00b3b5] text-[#e6f9f9] flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div className="break-keep">
                    <strong className="block text-lg font-bold mb-1">공간 효율성 및 비용 절감</strong>
                    <span className="text-sm font-medium text-[#00888a] leading-relaxed">외부 임대 주거시설 대비 파격적인 비용 절감 효과</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 관심고객 등록 폼 영역 */}
      <section id="contact" className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6 break-keep">관심고객 등록</h2>
            <p className="text-[#00888a] font-medium text-lg leading-relaxed break-keep">
              상세 분양가, 잔여 호실 및 정책자금 혜택을<br/>빠르게 안내해 드립니다.
            </p>
            <div className="w-12 h-[2px] bg-[#00b3b5] mt-10"></div>
          </div>
          
          <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative">
              <div className="relative">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] pb-4 appearance-none cursor-pointer focus:border-[#00b3b5] transition-colors" required>
                  <option value="" disabled className="text-[#00888a]">문의 유형을 선택해주세요</option>
                  <option value="특별분양 및 잔여호실 문의">특별분양 및 잔여호실 문의</option>
                  <option value="정책자금 및 대출 상담">정책자금 및 대출 상담</option>
                  <option value="사무실/공장/연구소 분양">사무실/공장/연구소 분양</option>
                  <option value="기숙사 분양 문의">기숙사 분양 문의</option>
                  <option value="특화설계/도면 자료 요청">특화설계/도면 자료 요청</option>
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

              <button type="submit" className="w-full bg-[#004445] text-[#e6f9f9] py-5 text-sm md:text-base font-bold tracking-widest uppercase rounded-full hover:bg-[#00b3b5] transition-colors flex justify-center items-center gap-3 mt-4 shadow-lg">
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
                className="h-8 md:h-10 object-contain brightness-0 invert" 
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