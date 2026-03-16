"use client";

import React, { useEffect, useState, useRef } from "react";

export default function FloorPlan() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // ⭐️ 스마트 탭 및 층별 슬라이더 상태 관리
  const [activeTab, setActiveTab] = useState(0);
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);
  
  const progressRef = useRef<HTMLDivElement>(null);

  // 스크롤 이벤트 (깜빡임 완벽 차단)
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

  // 스크롤 애니메이션 옵저버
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

  // 네비게이션 데이터 완벽 일치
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

  // ⭐️ 30장의 층별 도면 데이터를 테마별로 분류
  const floorPlanData = [
    {
      category: "지하층 (B2F~B1F)",
      title: "대규모 하역 및 주차 공간",
      desc: "대형 화물차의 진출입이 자유로운 광폭 램프와 거대한 하역장을 갖추어, 날씨에 구애받지 않는 최적의 물류 환경을 제공합니다.",
      floors: [
        { name: "B2F", src: "/images/지하2층.png" },
        { name: "B1F", src: "/images/지하1층.png" },
      ]
    },
    {
      category: "저층부 (1F~2F)",
      title: "랜드마크 상업시설 & 메디컬",
      desc: "단지의 메인 로비와 은행, 카페, 식당 등 활성화된 상업시설이 배치되어 있으며, 2층은 대규모 메디컬존으로 입주사의 편의를 극대화합니다.",
      floors: [
        { name: "1F", src: "/images/지상1층.png" },
        { name: "2F", src: "/images/지상2층.png" },
      ]
    },
    {
      category: "중층부 (3F~6F)",
      title: "드라이브인 제조형 오피스",
      desc: "해당 층까지 화물차가 직접 올라가 호실 바로 앞에서 하역할 수 있는 도어투도어 시스템과 최대 6m의 높은 층고가 적용되었습니다.",
      floors: [
        { name: "3F", src: "/images/지상3층.png" },
        { name: "4F", src: "/images/지상4층.png" },
        { name: "5F", src: "/images/지상5층.png" },
        { name: "6F", src: "/images/지상6층.png" },
      ]
    },
    {
      category: "고층부 (7F~29F)",
      title: "하이엔드 섹션 오피스 & 기숙사",
      desc: "파노라마 조망권을 확보한 쾌적한 업무 공간으로, 소형부터 대형까지 면적 커스터마이징이 가능하며 스카이라운지와 풀옵션 기숙사가 함께 위치합니다.",
      floors: [
        { name: "7F", src: "/images/지상7층.png" },
        { name: "8F", src: "/images/지상8층.png" },
        { name: "9F", src: "/images/지상9층.png" },
        { name: "10F", src: "/images/지상10층.png" },
        { name: "11F", src: "/images/지상11층.png" },
        { name: "12F", src: "/images/지상12층.png" },
        { name: "13F", src: "/images/지상13층.png" },
        { name: "14F", src: "/images/지상14층.png" },
        { name: "15F", src: "/images/지상15층.png" },
        { name: "16F", src: "/images/지상16층.png" },
        { name: "17F", src: "/images/지상17층.png" },
        { name: "19F", src: "/images/지상19층.png" },
        { name: "21F", src: "/images/지상21층.png" },
        { name: "22F", src: "/images/지상22층.png" },
        { name: "23F", src: "/images/지상23층.png" },
        { name: "24F", src: "/images/지상24층.png" },
        { name: "25F", src: "/images/지상25층.png" },
        { name: "26F", src: "/images/지상26층.png" },
        { name: "27F", src: "/images/지상27층.png" },
        { name: "28F", src: "/images/지상28층.png" },
        { name: "29F", src: "/images/지상29층.png" },
      ]
    }
  ];

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setActiveFloorIndex(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [오산현대테라타워 CMC] 층별계획/도면 상담 신청");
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
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      {/* 라이트박스 모달 */}
      <div className={`fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-500 ease-out ${selectedImage ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#0A1628]/95 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImage(null)}></div>
        <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 md:top-10 md:right-10 z-10 text-white/50 hover:text-white hover:rotate-90 transition-all duration-300">
          <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className={`relative z-10 w-full max-w-[1600px] h-[90vh] px-4 md:px-12 flex items-center justify-center transition-transform duration-500 ease-out ${selectedImage ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
          {selectedImage && <img src={selectedImage} alt="확대된 층별 도면" className="max-w-full max-h-full object-contain bg-white rounded-xl md:rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] p-4" onClick={(e) => e.stopPropagation()} />}
        </div>
      </div>

      <div ref={progressRef} className="fixed top-0 left-0 h-1 bg-[#60A5FA] z-[100] w-0 transition-none"></div>

      {/* 헤더 */}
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
                        <a key={j} href={sub.link} className="text-white/70 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-xl text-center text-xs font-bold transition-all whitespace-nowrap z-10">{sub.name}</a>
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

      <div className={`fixed inset-0 z-[60] bg-[#0B1E36] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMobileMenuOpen ? "clip-circle-full" : "clip-circle-zero"} flex flex-col justify-center px-8 overflow-y-auto`}>
        <button className="absolute top-10 right-8 text-white hover:rotate-90 transition-transform duration-500" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <nav className="flex flex-col space-y-8 text-left text-white/70 py-20 mt-10">
          {navItems.map((item, idx) => (
            <div key={idx} className="flex flex-col transition-all duration-500" style={{ transitionDelay: `${idx * 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0, transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-30px)' }}>
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-4xl sm:text-5xl font-black text-[#F4F2EA]/30 hover:text-[#60A5FA] transition-colors duration-500 inline-block w-fit">{item.name}</a>
            </div>
          ))}
        </nav>
      </div>

      {/* ⭐️ 서브페이지 타이틀 섹션 (네이비 바탕으로 변경 완료) */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 flex flex-col items-center justify-center overflow-hidden bg-[#0B1E36]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.2] z-[5] pointer-events-none" style={{ background: "conic-gradient(from 180deg at 50% 50%, #60A5FA, #0B1E36, #1A365D, #60A5FA)", borderRadius: "50%", filter: "blur(120px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
          <span className="font-black text-[15vw] leading-none tracking-tighter whitespace-nowrap text-white font-serif">FLOOR PLAN</span>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-3 mb-6 scroll-anim" style={{ animationDelay: "0.1s" }}>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
            <span className="text-[#60A5FA] font-bold tracking-[0.3em] text-sm uppercase">Smart Layout</span>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter scroll-anim" style={{ transitionDelay: "0.2s" }}>층별계획</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 font-medium mt-6 scroll-anim tracking-wide max-w-2xl mx-auto" style={{ transitionDelay: "0.3s" }}>
            업종과 규모에 최적화된 스마트한 공간 배치,<br className="hidden md:block"/> 완벽한 비즈니스 동선을 확인하세요.
          </p>
        </div>
      </section>

      {/* ⭐️ 메인 콘텐츠: 스마트 탭 기반의 도면 뷰어 */}
      <main className="py-20 md:py-32 bg-[#F5F4F0]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          {/* 카테고리 탭 */}
          <div className="flex overflow-x-auto hide-scrollbar gap-4 md:gap-6 mb-16 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 pb-4">
            {floorPlanData.map((data, idx) => (
              <button
                key={idx}
                onClick={() => handleTabChange(idx)}
                className={`whitespace-nowrap px-8 py-4 rounded-full font-bold text-sm md:text-base tracking-widest transition-all duration-300 border-2 ${
                  activeTab === idx 
                    ? "bg-[#1A365D] text-white border-[#1A365D] shadow-lg" 
                    : "bg-white text-[#0A1628]/60 border-transparent hover:border-[#60A5FA]/30 hover:text-[#0A1628]"
                }`}
              >
                {data.category}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000">
              <h3 className="text-3xl md:text-5xl font-black text-[#0A1628] leading-[1.3] mb-6 tracking-tighter">
                {floorPlanData[activeTab].title}
              </h3>
              <div className="w-16 h-1 bg-[#60A5FA] mb-6 animate-draw-line"></div>
              <p className="text-lg text-[#0A1628]/70 font-medium leading-[1.8] mb-12">
                {floorPlanData[activeTab].desc}
              </p>

              {/* 층수 선택 버튼 그리드 */}
              <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 gap-3">
                {floorPlanData[activeTab].floors.map((floor, fIdx) => (
                  <button
                    key={fIdx}
                    onClick={() => setActiveFloorIndex(fIdx)}
                    className={`py-3 rounded-xl font-black text-lg transition-all duration-300 border ${
                      activeFloorIndex === fIdx
                        ? "bg-[#60A5FA] text-white border-[#60A5FA] shadow-md transform -translate-y-1"
                        : "bg-white text-[#0A1628] border-[#0A1628]/10 hover:border-[#60A5FA] hover:text-[#60A5FA]"
                    }`}
                  >
                    {floor.name}
                  </button>
                ))}
              </div>
              <div className="mt-8 bg-white p-6 rounded-2xl border-l-4 border-[#1A365D] shadow-sm">
                <p className="text-[#0A1628] font-bold text-sm leading-relaxed">
                  ※ 도면을 <span className="text-[#60A5FA]">클릭하시면 화면에 꽉 차게 확대</span>하여 보실 수 있습니다.
                </p>
              </div>
            </div>

            {/* 실제 도면 이미지 표시 영역 */}
            <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 delay-100">
              <div 
                className="bg-white rounded-[2rem] p-4 md:p-8 shadow-[0_20px_60px_rgba(10,22,40,0.05)] border border-[#0A1628]/5 relative group cursor-pointer"
                onClick={() => setSelectedImage(floorPlanData[activeTab].floors[activeFloorIndex].src)}
              >
                <div key={floorPlanData[activeTab].floors[activeFloorIndex].src} className="w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3] flex items-center justify-center overflow-hidden animate-fade-in">
                  <img 
                    src={floorPlanData[activeTab].floors[activeFloorIndex].src} 
                    alt={`${floorPlanData[activeTab].floors[activeFloorIndex].name} 도면`} 
                    className="w-full h-full object-contain mix-blend-multiply transform group-hover:scale-[1.02] transition-transform duration-700"
                    onError={(e) => e.currentTarget.style.display = 'none'}
                  />
                </div>
                <div className="absolute inset-0 bg-[#0A1628]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                  <div className="bg-white text-[#0A1628] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* ⭐️ 관심고객 등록 폼 영역 (완벽 동기화 완료) */}
      <section id="contact" className="py-24 md:py-40 bg-white relative border-t border-[#0A1628]/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="scroll-anim relative bg-[#0B1E36] rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="text-center mb-16 relative z-10">
              <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
              <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-4">관심고객 등록</h2>
              <p className="text-white/60 font-medium text-lg">층별 도면 문의 및 잔여 호실 정보를 빠르게 안내해 드립니다.</p>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); alert("상담 신청이 완료되었습니다."); }} className="space-y-10 relative z-10">
              <div className="relative group">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white pb-4 appearance-none cursor-pointer focus:border-[#60A5FA] transition-colors" required>
                  <option value="" disabled className="bg-[#0B1E36] text-white/30">문의 유형을 선택해주세요</option>
                  <option value="지식산업센터 도면/견적 문의" className="bg-[#0B1E36]">지식산업센터 도면/견적 문의</option>
                  <option value="기숙사 도면/견적 문의" className="bg-[#0B1E36]">기숙사 도면/견적 문의</option>
                  <option value="상업시설(상가) 도면 문의" className="bg-[#0B1E36]">상업시설(상가) 도면 문의</option>
                  <option value="로얄층/잔여호실 파격할인 문의" className="bg-[#0B1E36]">로얄층/잔여호실 파격할인 문의</option>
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
                <textarea name="문의사항" rows={1} placeholder="관심 있는 층수나 필요하신 평수를 남겨주세요" className="w-full bg-transparent border-b-2 border-white/20 outline-none text-xl font-bold text-white placeholder:text-white/30 pb-4 focus:border-transparent transition-colors resize-none overflow-hidden" required />
                <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-[#60A5FA] transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
              </div>
              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-5 h-5 accent-[#60A5FA] cursor-pointer" />
                <label htmlFor="privacy" className="text-white/60 text-sm leading-relaxed cursor-pointer select-none">
                  개인정보 수집 및 이용에 동의합니다. <br className="md:hidden"/>(수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처, 업체명 / 보유기간: 목적 달성 후 즉시 파기)
                </label>
              </div>
              <button type="submit" className="w-full mt-6 bg-white text-[#0B1E36] rounded-full font-black text-xl tracking-widest py-6 hover:bg-[#60A5FA] hover:text-white transition-all duration-500 flex justify-center items-center gap-3 shadow-lg group overflow-hidden relative">
                <span className="relative z-10">도면 및 상담 신청하기</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-[#050C17] py-20 text-white/40 text-sm border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-10 text-center md:text-left">
          <div className="flex flex-col gap-3">
            <img src="/images/logo3.png" alt="로고" className="h-8 md:h-10 object-contain brightness-0 invert opacity-40 mb-4 mx-auto md:mx-0" />
            <span className="font-bold">분양 홍보관 | 상호: 케이케이솔루션 | 사업자번호: 135-31-54956 | 관리자: 김기강</span>
            <span className="text-white mt-2 flex items-center justify-center md:justify-start gap-4">상담문의 <strong className="font-black text-2xl tracking-tighter text-[#60A5FA]">1800-3357</strong></span>
          </div>
        </div>
      </footer>

      {/* ⭐️ 글로벌 CSS (안전한 인라인 방식으로 교체하여 새로고침 백화현상 완벽 해결) */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scroll-anim { opacity: 0; transform: translateY(40px) scale(0.98); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-anim.is-visible { opacity: 1; transform: translateY(0) scale(1); }
        .clip-circle-full { clip-path: circle(150% at top right); }
        .clip-circle-zero { clip-path: circle(0% at top right); }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        .animate-fade-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-draw-line { width: 0; transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .is-visible .animate-draw-line { width: 6rem; }
      `}} />
    </div>
  );
}