"use client";

import React, { useEffect, useState, useRef } from "react";

export default function SitePhotos() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // 스크롤 진행바 상태를 DOM으로 직접 조작하여 React 재렌더링(깜빡임) 방지
  const progressRef = useRef<HTMLDivElement>(null);

  // 스크롤 이벤트 최적화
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
              entry.target.classList.add("is-visible");
            }
            if (entry.target.classList.contains("animate-draw-line")) {
              entry.target.classList.remove("w-0");
              entry.target.classList.add("w-24");
              entry.target.classList.add("is-visible");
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

  // 공통 네비게이션 데이터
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

  // 대표님이 보내주신 모든 사진을 5개 카테고리로 큐레이션
  const gallerySections = [
    {
      title: "Landmark & Entrance",
      subtitle: "압도적인 랜드마크 스케일과 로비",
      desc: "지역 스카이라인을 리드하는 웅장한 외관부터 보안 게이트가 완비된 프리미엄 로비, 유럽형 스트리트 상가까지 완벽하게 조성되어 있습니다.",
      images: [
        "/images/20260113_153028.jpg", "/images/20260113_153034.jpg", "/images/20260113_153042.jpg", 
        "/images/20260113_154714.jpg", "/images/20260113_153229.jpg", "/images/건물 내부입구.jpg", 
        "/images/20260113_153203.jpg", "/images/20260113_142504.jpg"
      ]
    },
    {
      title: "Smart Logistics System",
      subtitle: "물류와 제조에 최적화된 하역 인프라",
      desc: "화물차 진입이 수월한 광폭 드라이브인 주차장, 호실 앞 도어투도어 시스템, 대형 화물용 엘리베이터 등 비즈니스의 속도를 높이는 최적의 설비입니다.",
      images: [
        "/images/화물하역장.jpg", "/images/20260113_151400.jpg", "/images/20260113_151441.jpg", 
        "/images/20260113_154456.jpg", "/images/20260113_151350.jpg", "/images/호실내부-도어투도어.jpg",
        "/images/20260113_151535.jpg", "/images/20260113_153317.jpg", "/images/내부-엘리베이터.jpg"
      ]
    },
    {
      title: "Premium Office Space",
      subtitle: "파노라마 조망과 뛰어난 개방감",
      desc: "최대 6m에 달하는 시원한 층고와 오산 시내가 한눈에 들어오는 와이드 통유리 설계로, 기업의 자부심을 높여주는 쾌적한 업무 공간입니다.",
      images: [
        "/images/20260113_150920.jpg", "/images/20260113_151004.jpg", "/images/20260113_151619.jpg", 
        "/images/20260113_153647.jpg", "/images/20260113_154018.jpg", "/images/호실내부- 높은층고.jpg",
        "/images/20260113_151628.jpg", "/images/호실내부-사무실.jpg", "/images/경부선 철도 연결횡단도로.jpg"
      ]
    },
    {
      title: "Sky Lounge & Community",
      subtitle: "입주사를 위한 하이엔드 라운지",
      desc: "탁 트인 23층 스카이라운지, 프라이빗 유리 미팅룸 등 업무의 창의성을 높이고 귀빈 접객에 손색없는 프리미엄 커뮤니티가 제공됩니다.",
      images: [
        "/images/20260113_153513.jpg", "/images/20260113_153529.jpg", "/images/20260113_153628.jpg",
        "/images/20260113_150428.jpg", "/images/스카이라운지(23층).jpg", "/images/20260113_150530.jpg"
      ]
    },
    {
      title: "Comfort Dormitory",
      subtitle: "워라밸을 완성하는 풀옵션 기숙사",
      desc: "빌트인 가전 및 가구가 완비되어 있어 즉시 생활이 가능하며, 채광이 우수한 모던 인테리어로 직장인들의 편안한 휴식을 보장합니다.",
      images: [
        "/images/기숙사- 내부.jpg", "/images/기숙사-빌트인.jpg", "/images/20260113_145636.jpg", 
        "/images/20260113_145725.jpg", "/images/20260113_145729.jpg", "/images/20260113_145808.jpg"
      ]
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [오산현대테라타워 CMC] 현장방문/상담 신청");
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

  return (
    // 배경: 아이보리/크림톤 (#F5F4F0), 텍스트: 네이비 (#0A1628)
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      {/* 라이트박스 모달 (이미지 확대 보기) */}
      <div 
        className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}
      >
        <div 
          className="absolute inset-0 bg-[#0A1628]/95 backdrop-blur-md cursor-pointer"
          onClick={() => setSelectedImage(null)}
        ></div>
        
        <button 
          onClick={() => setSelectedImage(null)} 
          className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-white/50 hover:text-white hover:rotate-90 transition-all duration-300"
        >
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className={`relative z-10 w-full max-w-[1600px] h-[90vh] px-4 md:px-12 flex items-center justify-center transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="확대된 현장 사진" 
              className="max-w-full max-h-full object-contain rounded-xl md:rounded-2xl shadow-2xl"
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

      {/* ⭐️ 모바일 메뉴 (남색 화면 버그 완벽 해결 구간) */}
      <div 
        className={`fixed inset-0 z-[60] bg-[#0B1E36] flex flex-col justify-center px-8 overflow-y-auto transition-all duration-500 ease-in-out ${isMobileMenuOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}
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

      {/* 서브페이지 타이틀 섹션 */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 flex flex-col items-center justify-center overflow-hidden bg-[#0B1E36]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.2] z-[5] pointer-events-none" style={{ background: "conic-gradient(from 180deg at 50% 50%, #60A5FA, #0B1E36, #1A365D, #60A5FA)", borderRadius: "50%", filter: "blur(120px)" }} />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
          <span className="font-black text-[15vw] leading-none tracking-tighter whitespace-nowrap text-white font-serif">GALLERY</span>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-3 mb-6 scroll-anim" style={{ animationDelay: "0.1s" }}>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
            <span className="text-[#60A5FA] font-bold tracking-[0.3em] text-sm uppercase">Actual Site Tour</span>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter scroll-anim" style={{ transitionDelay: "0.2s" }}>현장사진</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 font-medium mt-6 scroll-anim tracking-wide max-w-2xl mx-auto" style={{ transitionDelay: "0.3s" }}>
            준공이 완료된 오산 현대 테라타워 CMC의<br className="hidden md:block"/> 생생한 하이엔드 인프라를 직접 확인하세요
          </p>
        </div>
      </section>

      {/* 매거진형 포토 갤러리 본문 */}
      <main className="py-20 md:py-32 max-w-[1600px] mx-auto px-6 md:px-12 bg-[#F5F4F0]">
        
        {gallerySections.map((section, idx) => (
          <div key={idx} className="mb-32 md:mb-48 last:mb-0">
            
            {/* 카테고리 헤더 */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-end mb-16 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000">
              <div className="lg:w-1/2">
                <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">{section.title}</span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0A1628] leading-[1.3] tracking-tighter">
                  {section.subtitle}
                </h3>
              </div>
              <div className="lg:w-1/2">
                <p className="text-lg md:text-xl text-[#0A1628]/70 font-medium leading-[1.8] border-l-4 border-[#1A365D] pl-6">
                  {section.desc}
                </p>
              </div>
            </div>

            {/* 그리드 갤러리 */}
            <div className="bg-white rounded-[3rem] p-6 md:p-12 shadow-[0_20px_60px_rgba(10,22,40,0.03)] border border-[#0A1628]/5 relative overflow-hidden">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                {section.images.map((img, j) => (
                  <div 
                    key={j} 
                    className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-[#EAE6DF] group cursor-pointer border border-[#0A1628]/5 shadow-sm hover:shadow-2xl" 
                    style={{ transitionDelay: `${(j % 3) * 0.15}s` }}
                    onClick={() => setSelectedImage(img)}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center bg-white">
                      {/* onError 처리를 통해 이미지가 없을 경우 빈 공간 유지 (안정성) */}
                      <img src={img} alt={`${section.subtitle} 현장`} onError={(e) => e.currentTarget.style.display = 'none'} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[8000ms] ease-out"/>
                    </div>
                    
                    {/* 돋보기 오버레이 */}
                    <div className="absolute inset-0 bg-[#0A1628]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                      <div className="bg-white text-[#0A1628] w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}

        {/* 하단 현장 방문 유도 밴너 (다크 네이비 테마) */}
        <div className="mt-32 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative bg-[#0B1E36] rounded-[3rem] p-12 md:p-20 text-center overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-black text-white leading-tight mb-8 tracking-tighter">
              직접 방문하여 <br className="md:hidden" /> 압도적 스케일을 확인하세요
            </h3>
            <p className="text-base md:text-xl text-white/70 font-medium max-w-3xl mx-auto leading-relaxed mb-12">
              사진으로 다 담지 못한 디테일과 웅장함, <br className="hidden md:block"/>
              그리고 지금 당장 입주 가능한 잔여 호실의 특별 파격 할인 혜택을 홍보관에서 안내해 드립니다.
            </p>
            
            <a href="/#contact" className="inline-flex items-center gap-3 bg-[#60A5FA] text-white px-10 py-5 rounded-full font-black text-lg hover:bg-white hover:text-[#0B1E36] transition-all duration-300 shadow-[0_10px_30px_rgba(96,165,250,0.3)]">
              홍보관 방문 예약하기
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-4 4m4-4H3"></path></svg>
            </a>
          </div>
        </div>

      </main>

      {/* 폼 영역 (관심고객 등록) */}
      <section id="contact" className="py-24 md:py-40 bg-white relative border-t border-[#0A1628]/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          
          <div className="scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 relative bg-[#0B1E36] rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="text-center mb-16 relative z-10">
              <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
              <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-4">관심고객 등록</h2>
              <p className="text-white/60 font-medium text-lg">상세 위치 정보 및 특별 분양 혜택을 빠르게 안내해 드립니다.</p>
            </div>
            
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="relative group">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white pb-4 appearance-none cursor-pointer focus:border-[#60A5FA] transition-colors" required>
                  <option value="" disabled className="bg-[#0B1E36] text-white/30">문의 유형을 선택해주세요</option>
                  <option value="지식산업센터 현장방문" className="bg-[#0B1E36]">지식산업센터 현장방문</option>
                  <option value="기숙사 현장방문" className="bg-[#0B1E36]">기숙사 현장방문</option>
                  <option value="상업시설(상가) 현장방문" className="bg-[#0B1E36]">상업시설(상가) 현장방문</option>
                  <option value="잔여호실 및 할인 분양가 문의" className="bg-[#0B1E36]">잔여호실 및 할인 분양가 문의</option>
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

              <div className="relative group">
                <input name="업체명" type="text" placeholder="업체명 (선택)" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors" />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              <div className="relative group">
                <textarea name="문의사항" rows={1} placeholder="방문 희망 일시 또는 궁금하신 점을 남겨주세요" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors resize-none overflow-hidden" required />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-5 h-5 accent-[#60A5FA] cursor-pointer" />
                <label htmlFor="privacy" className="text-white/60 text-sm leading-relaxed cursor-pointer select-none">
                  개인정보 수집 및 이용에 동의합니다. <br className="md:hidden"/>(수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처, 업체명 / 보유기간: 목적 달성 후 즉시 파기)
                </label>
              </div>

              <button type="submit" className="w-full mt-6 bg-white text-[#0B1E36] rounded-full font-black text-xl tracking-widest py-6 hover:bg-[#60A5FA] hover:text-white transition-all duration-500 flex justify-center items-center gap-3 shadow-lg group overflow-hidden relative">
                <span className="relative z-10">현장 투어 신청하기</span>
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

      {/* 글로벌 CSS (안전한 렌더링 방식 유지) */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scroll-anim { opacity: 0; transform: translateY(40px) scale(0.98); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-anim.is-visible { opacity: 1; transform: translateY(0) scale(1); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-draw-line { width: 0; transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .is-visible .animate-draw-line { width: 6rem; }
      `}} />
    </div>
  );
}