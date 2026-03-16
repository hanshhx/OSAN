"use client";

import React, { useEffect, useState, useRef } from "react";

export default function Home() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // 스크롤 진행바 상태를 DOM으로 직접 조작하여 React 재렌더링(깜빡임) 방지
  const progressRef = useRef<HTMLDivElement>(null);

  // ⭐️ 스크롤 이벤트 최적화 (깜빡임 완벽 차단)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((prev) => {
        const current = window.scrollY > 50;
        return prev !== current ? current : prev;
      });
      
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

  // 안전한 스크롤 애니메이션 옵저버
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
              entry.target.classList.add("w-24");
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

  // ⭐️ 1. 메인 슬라이더 상태
  const [bgIndex, setBgIndex] = useState(0);
  const heroSlides = [
    {
      src: "/images/조감도4.jpg",
      badge: "잔여호실 파격할인 분양중",
      title1: "파격 할인분양가로",
      title2: "즉시 입주 가능한",
      title3: "오산테라타워 CMC",
      desc: "지식산업센터 평당 400만원대~ (최저 평당 290만)\n기숙사 790만원대~ | 근생 350만원대~"
    },
    {
      src: "/images/조감도6.jpg",
      badge: "초대형 복합 비즈니스",
      title1: "압도적 스케일의",
      title2: "원스톱 인프라",
      title3: "프리미엄 업무환경",
      desc: "전용 20평대부터 대형호실까지 맞춤형 구성 가능\n드라이브인 / 도어투도어 / 높은 층고 설계 적용"
    },
    {
      src: "/images/조감도3.jpg",
      badge: "사통팔달 광역 교통망",
      title1: "완벽한 입지와",
      title2: "빛나는 미래가치를",
      title3: "지금 선점하십시오",
      desc: "오산IC, 1호선 오산역 인접으로 최적의 교통망 확보\n세교3지구 개발 확정 및 동탄·평택 클러스터 연계"
    }
  ];

  // ⭐️ 2. 네비게이션 구조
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

  // ⭐️ 3. 부드러운 슬라이드 타이머
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [오산현대테라타워 CMC] 특별 분양/임대 상담 신청");
    formData.append("from_name", "오산현대테라타워웹사이트");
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
        alert("상담 신청이 완료되었습니다. 담당자가 곧 연락드리겠습니다.");
        formRef.current?.reset(); 
      } else alert("전송에 실패했습니다. 다시 시도해 주세요.");
    } catch (error) {
      alert("통신 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  // 주요 공급시설 데이터
  const facilities = [
    { title: "지식산업센터", discount: "최대 약 37% 특별 할인", desc: "사무실 · 공장 · 연구소 · 창고 등 소형면적~대형면적까지 다양한 면적의 지식산업센터 분양 진행 중.\n지하 2층~지상 6층 드라이브인 시스템 적용으로 제조·물류기업 최적 환경을 제공합니다.", tag: "선호층 잔여호실 빠르게 마감 중" },
    { title: "풀옵션 기숙사", discount: "최대 25% 파격 할인", desc: "기업 종사자 및 직장인을 위한 풀옵션 원룸·1.5룸 구성. 실거주 가능 및 임대 투자 가능.\n남향 위주 잔여세대 마감 임박.", tag: "원룸 25% / 1.5룸 24% 할인" },
    { title: "근린생활시설", discount: "최대 약 54% 파격 할인", desc: "지하 1층 ~ 지상 2층 대형 상업시설 구성. 현재 입점 및 운영 중 (IBK기업은행·하나은행·카페·식당·부동산·세무사·미용·피부관리).\n추천 업종: 편의점 · 음식점 · 학원 · 서비스업 · 사무실 등", tag: "현재 입점 및 운영 중" },
    { title: "의료시설 (메디컬존)", discount: "최대 약 34% 특별 할인", desc: "지상 2층 ~ 3층 약 345평 규모 메디컬존.\n추천 진료과목: 정형외과 · 신경외과 · 내과 · 피부과 · 이비인후과 · 안과 · 치과 · 건강검진센터.\n의료시설 전용 엘리베이터 및 전용 동선 설계.", tag: "대규모 메디컬 추천" }
  ];

  const visions = [
    { no: "01", title: "사통팔달 광역 교통망", desc: "경부고속도로 오산IC 인접으로 서울·수원·평택 등 수도권 주요 도시 접근성이 뛰어나며, 단지 인근 오산역(1호선)이 위치하여 대중교통과 차량 이동이 모두 편리합니다." },
    { no: "02", title: "대규모 산업 클러스터", desc: "동탄신도시, 평택 고덕신도시 등 대규모 신도시와 인접해 배후 수요가 풍부합니다. 평택·화성·동탄 산업벨트 및 삼성전자와 연결되는 비즈니스 연계성을 자랑합니다." },
    { no: "03", title: "빛나는 미래 성장성", desc: "오산 세교3지구 약 3만 3천 세대 개발 확정, 경부고속도로 오산IC 연결도로 신설(약 1.54km) 및 오산역 환승센터 연결 계획으로 독보적인 미래 가치를 품고 있습니다." }
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      {/* ⭐️ 우측 하단 둥둥 떠다니는 다이렉트 콜 버튼 (고객 전화 유도용) */}
      <a href="tel:1800-3357" className="fixed bottom-8 right-6 md:right-10 z-[90] bg-[#60A5FA] text-white p-4 md:p-5 rounded-full shadow-[0_10px_30px_rgba(96,165,250,0.5)] hover:scale-110 hover:bg-[#1A365D] transition-all duration-300 group flex items-center justify-center">
        <svg className="w-8 h-8 md:w-10 md:h-10 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
        <span className="absolute right-full mr-4 bg-[#0A1628] text-white px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold text-sm pointer-events-none hidden md:block shadow-xl border border-white/10">
          터치하여 특별할인 직통상담 📞
        </span>
      </a>

      {/* 라이트박스 모달 (이미지 확대 보기) */}
      <div 
        className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}
      >
        <div 
          className="absolute inset-0 bg-[#0A1628]/90 backdrop-blur-md cursor-pointer"
          onClick={() => setSelectedImage(null)}
        ></div>
        
        <button 
          onClick={() => setSelectedImage(null)} 
          className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-white/50 hover:text-white hover:rotate-90 transition-all duration-300"
        >
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className={`relative z-10 w-full max-w-[1400px] max-h-[90vh] px-4 md:px-12 transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="확대 이미지" 
              className="w-full h-full object-contain max-h-[85vh] mx-auto rounded-xl md:rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
          )}
        </div>
      </div>

      {/* 상단 스크롤 프로그레스 바 */}
      <div ref={progressRef} className="fixed top-0 left-0 h-1 bg-[#60A5FA] z-[100] w-0 transition-none"></div>

      {/* 네비게이션 헤더 */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-4 md:px-8 ${isScrolled ? "pt-3" : "pt-6"}`}>
        <header className={`max-w-[1600px] mx-auto flex justify-between items-center transition-all duration-500 rounded-full ${isScrolled ? "bg-[#0A1628]/90 backdrop-blur-xl shadow-2xl px-6 md:px-10 py-3 border border-[#60A5FA]/20" : "bg-transparent px-2 md:px-6 py-2"}`}>
          <a href="/" className="z-50 flex items-center group relative overflow-hidden">
            <img src="/images/logo3.png" alt="현대 테라타워 CMC" className={`object-contain transition-all duration-500 h-10 md:h-12 lg:h-14 brightness-0 invert`} />
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"></span>
          </a>

          <nav className={`hidden lg:flex space-x-8 lg:space-x-12 text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${isScrolled ? "text-[#F5F4F0]" : "text-white"}`}>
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
      <div 
        className="fixed inset-0 z-[60] bg-[#0B1E36] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col justify-center px-8 overflow-y-auto"
        style={{ clipPath: isMobileMenuOpen ? 'circle(150% at top right)' : 'circle(0% at top right)' }}
      >
        <button className="absolute top-10 right-8 text-white hover:rotate-90 transition-transform duration-500" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <nav className="flex flex-col space-y-8 text-left text-white/70 py-20 mt-10">
          {navItems.map((item, idx) => (
            <div key={idx} className="flex flex-col transition-all duration-500" style={{ transitionDelay: `${idx * 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0, transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-30px)' }}>
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-4xl sm:text-5xl font-black text-[#F4F2EA]/30 hover:text-[#60A5FA] transition-colors duration-500 inline-block w-fit">
                {item.name}<span className="text-[#60A5FA]">.</span>
              </a>
              {item.subItems && item.subItems.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-4 pl-2">
                  {item.subItems.map((sub, j) => (
                    <a key={j} href={sub.link} onClick={() => setIsMobileMenuOpen(false)} className="text-[#F4F2EA]/50 hover:text-white text-sm font-bold bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                      {sub.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-8 mt-4 border-t border-white/10 w-full transition-all duration-500" style={{ transitionDelay: '0.4s', opacity: isMobileMenuOpen ? 1 : 0 }}>
            <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center justify-center w-full bg-[#60A5FA] text-[#0B1E36] text-xl font-bold py-5 rounded-full shadow-lg hover:shadow-[#60A5FA]/50 transition-shadow">
              고객상담 접수
            </a>
          </div>
        </nav>
      </div>

      {/* 히어로 섹션 */}
      <section id="about" className="relative w-full h-[100vh] min-h-[800px] overflow-hidden bg-[#0B1E36]">
        {heroSlides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-[1500ms] ease-in-out flex flex-col justify-center px-6 md:px-16 lg:px-24 ${idx === bgIndex ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"}`}
          >
            <img 
              src={slide.src} 
              alt={`Hero ${idx + 1}`} 
              className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-[12000ms] ease-out z-0"
              style={{ transform: idx === bgIndex ? 'scale(1)' : 'scale(1.1)' }}
            />
            
            <div className="absolute inset-y-0 left-0 w-full md:w-[70%] bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1E36] to-transparent z-10 pointer-events-none"></div>

            <div className="relative z-20 w-full max-w-[1600px] mx-auto text-left mt-20">
              <div className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${idx === bgIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"}`}>
                
                <div className="inline-flex items-center gap-3 bg-[#1A365D]/80 backdrop-blur-md border border-[#60A5FA]/30 text-[#60A5FA] px-5 py-2.5 rounded-full font-bold text-sm tracking-widest mb-6 shadow-2xl">
                  {slide.badge}
                </div>
                
                <h1 className="text-white font-black text-5xl sm:text-6xl md:text-[5.5rem] lg:text-[6.5rem] leading-[1.1] tracking-tighter mb-8 drop-shadow-2xl">
                  <span className="block">{slide.title1}</span>
                  <span className="block">{slide.title2}</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#93C5FD]">{slide.title3}</span>
                </h1>

                <p className="text-white/90 text-base sm:text-lg md:text-2xl font-bold leading-relaxed mb-12 drop-shadow-md whitespace-pre-line">
                  {slide.desc}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
                  <a href="#contact" className="bg-[#60A5FA] text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(96,165,250,0.5)] text-center relative overflow-hidden group">
                    <span className="relative z-10">특별 할인분양 조건확인</span>
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-in-out skew-x-12 z-0"></div>
                  </a>
                  <a href="tel:1800-3357" className="bg-white/10 backdrop-blur-md border border-white/40 text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-lg hover:bg-white hover:text-[#0B1E36] transition-all duration-300 shadow-lg text-center flex items-center justify-center gap-2">
                    📞 전화로 즉시 상담
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-10 right-10 z-30 flex items-center gap-6 text-white">
          <div className="flex gap-2">
            {heroSlides.map((_, idx) => (
              <button key={idx} onClick={() => setBgIndex(idx)} className="relative h-1.5 w-12 bg-white/30 rounded-full overflow-hidden cursor-pointer group">
                <div className={`absolute top-0 left-0 h-full bg-[#60A5FA] transition-all duration-[5000ms] ease-linear ${idx === bgIndex ? "w-full" : "w-0"}`}></div>
              </button>
            ))}
          </div>
          <span className="font-mono text-2xl font-black drop-shadow-lg">{String(bgIndex + 1).padStart(2, '0')}</span>
        </div>
      </section>

      {/* ⭐️ 레이아웃 개선된 주요 공급시설 */}
      <section id="facilities" className="bg-[#F0F4F8] py-24 md:py-40 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          
          {/* 상단 중앙 텍스트 배치로 레이아웃 공백 문제 해결 */}
          <div className="text-center mb-16 md:mb-24">
            <span className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 text-[#60A5FA] font-bold tracking-[0.2em] text-sm md:text-base uppercase mb-4 block">Core Facilities</span>
            <h2 className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 text-[#0B1E36] font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-tight mb-8" style={{ transitionDelay: '0.1s' }}>
              압도적 스케일의 비즈니스
            </h2>
            <p className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 text-slate-600 text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto" style={{ transitionDelay: '0.2s' }}>
              지식산업센터, 기숙사, 근린생활시설, 의료시설 등 하나의 거대한 자족형 생태계를 구축합니다.
            </p>
            <div className="animate-draw-line w-0 h-1 bg-[#60A5FA] mx-auto mt-10 transition-all duration-1000" style={{ transitionDelay: '0.3s' }}></div>
          </div>

          {/* 2x2 그리드 배열로 꽉 찬 디자인 구현 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {facilities.map((fac, idx) => (
              <div 
                key={idx} 
                className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_10px_40px_rgba(11,30,54,0.04)] hover:shadow-[0_30px_80px_rgba(11,30,54,0.12)] border border-transparent hover:border-[#60A5FA]/30 group hover:-translate-y-2 relative overflow-hidden flex flex-col h-full"
                style={{ transitionDelay: `${(idx % 2) * 0.15}s` }}
              >
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#60A5FA]/5 rounded-full blur-3xl group-hover:bg-[#60A5FA]/10 transition-colors duration-500 pointer-events-none"></div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-slate-100 pb-6 group-hover:border-[#60A5FA]/30 transition-colors relative z-10">
                  <span className="text-[#0B1E36] font-black text-2xl md:text-3xl tracking-tight">{fac.title}</span>
                  <span className="bg-[#F0F4F8] text-[#1A365D] text-xs font-bold px-4 py-2 rounded-full tracking-widest">{fac.tag}</span>
                </div>
                <h3 className="text-[#1A365D] font-black text-3xl md:text-4xl mb-6 tracking-tighter group-hover:text-[#60A5FA] transition-colors relative z-10">
                  {fac.discount}
                </h3>
                <p className="text-slate-500 group-hover:text-slate-800 text-base md:text-lg leading-relaxed font-medium transition-colors relative z-10 whitespace-pre-line flex-grow">
                  {fac.desc}
                </p>
              </div>
            ))}
          </div>

          {/* ⭐️ 주요 공급시설 하단 다이렉트 콜 CTA 추가 */}
          <div className="mt-20 text-center scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 bg-white p-10 rounded-[2rem] shadow-lg border border-slate-100 relative overflow-hidden">
            <div className="absolute left-0 top-0 w-2 h-full bg-[#1A365D]"></div>
            <h4 className="text-[#0B1E36] font-black text-2xl md:text-3xl mb-4 tracking-tight">잔여 호실 및 분양가 확인이 필요하신가요?</h4>
            <p className="text-slate-500 text-lg mb-8">대기 시간 없이 분양본부 담당자와 즉시 연결됩니다.</p>
            <a href="tel:1800-3357" className="inline-flex items-center justify-center gap-3 bg-[#1A365D] text-white px-10 py-5 rounded-full font-black text-xl hover:bg-[#60A5FA] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <svg className="w-6 h-6 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              1800-3357 분양본부 직통전화
            </a>
          </div>

        </div>
      </section>

      {/* 특화설계 (Special Design) 섹션 */}
      <section id="special-design" className="py-24 md:py-40 bg-[#0B1E36] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#60A5FA]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#C9A55C]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000">
              <span className="text-[#60A5FA] font-bold tracking-widest text-sm uppercase mb-4 block">Special Design</span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                업무 효율과 워라밸을 완성하는 <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-white">혁신적인 공간 특화설계</span>
              </h3>
            </div>
            <div className="max-w-md scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000" style={{ transitionDelay: '0.2s' }}>
              <p className="text-white/60 text-lg leading-relaxed font-medium">
                드라이브인 시스템부터 풀옵션 기숙사, 대형 메디컬 존까지.
                기업의 성공을 위한 가장 완벽한 인프라를 하나의 단지 안에서 누리십시오.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: "🚙", 
                title: "드라이브인 시스템", 
                desc: "지하 2층 ~ 지상 6층까지 화물 차량 직접 진입으로 물류 이동 비용 절감" 
              },
              { 
                icon: "📦", 
                title: "도어 투 도어", 
                desc: "호실 바로 앞 하역 주차 가능으로 제조업 및 물류업 작업 효율 극대화" 
              },
              { 
                icon: "🏗️", 
                title: "최대 6m 높은 층고", 
                desc: "대형 호이스트 설치 및 부피가 큰 화물 적재가 용이한 시원한 층고" 
              },
              { 
                icon: "🏨", 
                title: "풀옵션 기숙사", 
                desc: "풀빌트인 시스템, 남향 위주 배치로 입주 기업 임직원의 쾌적한 주거환경 제공" 
              }
            ].map((card, idx) => (
              <div key={idx} className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative group" style={{ transitionDelay: `${0.1 * idx}s` }}>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] h-full transition-all duration-500 hover:-translate-y-4 hover:bg-white/10 hover:border-[#60A5FA]/30 shadow-xl overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#60A5FA] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="w-14 h-14 bg-[#60A5FA]/20 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-500 border border-[#60A5FA]/20">
                    {card.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4 tracking-tight group-hover:text-[#60A5FA] transition-colors">{card.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ⭐️ 특화설계 하단 CTA 나란히 배치 */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000">
            <a href="/special-design" className="inline-flex items-center justify-center w-full sm:w-auto text-white border border-white/30 px-10 py-5 rounded-full hover:bg-white hover:text-[#0B1E36] transition-colors font-bold tracking-widest text-sm">
              특화설계 자세히 보기 →
            </a>
            <a href="tel:1800-3357" className="inline-flex items-center justify-center w-full sm:w-auto bg-[#60A5FA] text-[#0B1E36] px-10 py-5 rounded-full hover:bg-white transition-colors font-bold tracking-widest text-sm shadow-lg gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              즉시 전화 상담
            </a>
          </div>

        </div>
      </section>

      {/* 입지환경 비전 섹션 */}
      <section id="vision" className="relative py-32 md:py-48 bg-[#F5F4F0] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20 md:mb-32">
            <span className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 text-[#1A365D] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Location & Value</span>
            <h2 className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 font-black text-5xl md:text-7xl tracking-tighter text-[#0A1628]" style={{ transitionDelay: '0.1s' }}>완벽한 입지와 미래가치</h2>
            <div className="animate-draw-line w-0 h-1 bg-[#1A365D] mx-auto mt-8 transition-all duration-1000"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {visions.map((vision, idx) => (
              <div key={idx} className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative flex flex-col items-center text-center group bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl border border-[#0A1628]/5" style={{ transitionDelay: `${0.15 * idx}s` }}>
                <div className="text-[5rem] md:text-[6rem] font-serif font-black text-[#0A1628]/5 leading-none mb-6 group-hover:text-[#60A5FA]/20 group-hover:-translate-y-4 transition-all duration-500">{vision.no}</div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-[#0A1628]">{vision.title}</h3>
                <p className="text-[#0A1628]/60 text-base leading-relaxed font-medium">{vision.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⭐️ 업데이트된 융자 안내 및 폼 영역 */}
      <section id="finance" className="py-24 md:py-40 bg-[#F0F4F8] relative">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          {/* 금융 상담 영역 */}
          <div className="flex-1">
            <h2 className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 text-[#0B1E36] text-5xl md:text-6xl font-black tracking-tighter mb-8">
              오산 현대 테라타워 CMC<br/>
              <span className="text-[#60A5FA]">금융 상담 지원</span>
            </h2>
            
            <div className="space-y-12">
              <div className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative pl-8 border-l-4 border-[#1A365D] group" style={{ transitionDelay: '0.1s' }}>
                <div className="absolute left-[-4px] top-0 bottom-0 w-1 bg-[#60A5FA] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
                <h4 className="text-[#0B1E36] font-black text-2xl md:text-3xl mb-4">단지 내 금융기관 및 시중 전 은행 융자 가능</h4>
                <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
                  단지 내 IBK기업은행 · 하나은행 상시 운영 <br/>
                  현장 방문 시 대출 상담 및 금융 조건 안내 가능
                </p>
              </div>
              
              <div className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative pl-8 border-l-4 border-[#0B1E36]/20 group" style={{ transitionDelay: '0.2s' }}>
                <div className="absolute left-[-4px] top-0 bottom-0 w-1 bg-[#60A5FA] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
                <h4 className="text-[#0B1E36] font-black text-2xl md:text-3xl mb-4">정책자금 융자가능</h4>
                <p className="text-slate-600 text-lg md:text-xl leading-relaxed mb-6">
                  중소기업진흥공단 자금 등(시설자금, 운전자금 등) 활용 지원
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="https://www.kosmes.or.kr/nsh/SH/SBI/SHSBI001M0.do" target="_blank" rel="noreferrer" className="bg-white text-[#1A365D] font-bold text-sm tracking-widest px-6 py-4 rounded-xl border border-slate-200 hover:border-[#60A5FA] hover:shadow-md hover:text-[#60A5FA] transition-all text-center">중소기업진흥공단 안내 ↗</a>
                  <a href="https://www.kosmes.or.kr/nsh/SH/NTS/SHNTS001F0.do?seqNo=6106991" target="_blank" rel="noreferrer" className="bg-white text-[#1A365D] font-bold text-sm tracking-widest px-6 py-4 rounded-xl border border-slate-200 hover:border-[#60A5FA] hover:shadow-md hover:text-[#60A5FA] transition-all text-center">정책자금 기준 금리 ↗</a>
                </div>
              </div>

              <div className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 mt-8 pt-6 border-t border-slate-200" style={{ transitionDelay: '0.3s' }}>
                <p className="text-slate-500 font-medium text-sm md:text-base">
                  ※ 금융 조건은 개인 및 기업 신용도에 따라 달라질 수 있습니다.
                </p>
              </div>
            </div>
          </div>

          {/* ⭐️ 관심고객 등록 폼 영역 (직위 삭제 및 개인정보동의 추가) */}
          <div id="contact" className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 flex-1 bg-[#0B1E36] text-white p-10 md:p-16 lg:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden" style={{ transitionDelay: "0.2s" }}>
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#60A5FA]/20 rounded-full blur-3xl pointer-events-none" />
            
            <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-4">관심고객 등록</h2>
            <p className="text-[#60A5FA] font-medium mb-12 text-lg">특별 혜택 및 상세 자료를 빠르게 안내해 드립니다.</p>
            
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="relative group">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white pb-4 appearance-none cursor-pointer focus:border-[#60A5FA] transition-colors" required>
                  <option value="" disabled className="bg-[#0B1E36] text-white/30">문의 유형을 선택해주세요</option>
                  <option value="지식산업센터 분양/임대" className="bg-[#0B1E36]">지식산업센터 분양/임대</option>
                  <option value="기숙사 분양/임대" className="bg-[#0B1E36]">기숙사 분양/임대</option>
                  <option value="상업시설(상가) 문의" className="bg-[#0B1E36]">상업시설(상가) 문의</option>
                  <option value="의료시설 문의" className="bg-[#0B1E36]">의료시설 문의</option>
                  <option value="기타 문의" className="bg-[#0B1E36]">기타 문의</option>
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

              {/* 직위를 빼고 업체명을 단독으로 꽉 차게 배치 */}
              <div className="relative group">
                <input name="업체명" type="text" placeholder="업체명 (선택)" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors" />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              <div className="relative group">
                <textarea name="문의사항" rows={1} placeholder="필요하신 평수나 궁금하신 점을 남겨주세요" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors resize-none overflow-hidden" required />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              {/* 개인정보 동의 체크박스 추가 */}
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
      <footer className="bg-[#050C17] py-20 text-white/50 text-sm border-t border-white/5">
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

      {/* 글로벌 CSS (안전한 인라인 방식으로 Turbopack 에러 방지) */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scroll-anim { 
          transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-draw-line {
          transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes shine {
          100% { transform: translateX(100%); }
        }
        .animate-shine {
          animation: shine 1.5s ease-in-out forwards;
        }
        html { scroll-behavior: smooth; scroll-padding-top: 100px; }
      `}} />
    </div>
  );
}