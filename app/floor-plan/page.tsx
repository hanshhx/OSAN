"use client";

import React, { useEffect, useState, useRef } from "react";

export default function FloorPlan() {
  const formRef = useRef<HTMLFormElement>(null);
  
  // 스크롤 및 UI 상태 관리
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // ⭐️ 스마트 탭 및 층별 슬라이더 상태 관리
  const [activeTab, setActiveTab] = useState(0);
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);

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

  // 페이드업 애니메이션 옵저버 (탭 변경 시마다 재실행되도록 의존성 배열에 activeTab 추가)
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
  }, [activeTab]);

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

  // ⭐️ 올려주신 모든 사진 데이터를 4개의 카테고리로 분류 및 설명(desc) 매핑
  const floorPlanData = [
    {
      category: "S.Avenue (상업시설)",
      title: "시그니처 광장과 연결된 프리미엄 상업공간",
      mainDesc: "유동인구를 자연스럽게 흡수하는 동선 설계와 쾌적한 개방감을 극대화한 상업 시설입니다.",
      floors: [
        { name: "B1F", src: "/images/A. [56] conv 0.png", desc: "시그니처 광장 및 주출입구와 맞닿아 상가 노출과 집객력이 매우 뛰어난 핵심 층입니다." }
      ]
    },
    {
      category: "S.Work (업무공간)",
      title: "기업 규모에 맞춘 스마트 비즈니스 공간",
      mainDesc: "소형 오피스부터 전층 통임대까지 다양한 기업 니즈를 충족시키는 최적의 업무 환경을 제공합니다.",
      floors: [
        { name: "B2F", src: "/images/A. [19] conv 0.png", desc: "넓은 주차장 및 피트니스 시설과 연결되어 하역과 휴식이 동시에 용이한 특화 공간입니다." },
        { name: "B1F", src: "/images/A. [20] conv 0.png", desc: "썬큰 가든과 연결되어 지하임에도 자연 채광이 듬뿍 유입되는 쾌적한 업무 공간입니다." },
        { name: "1F", src: "/images/A.[21] conv 0.png", desc: "외부 정원과 맞닿아 있어 개방감이 뛰어나며, 단지 접근성이 가장 우수한 로비층입니다." },
        { name: "2F", src: "/images/A. [22] conv 0.png", desc: "저층부의 안정감과 휴게 공간 접근성이 좋아 업무와 휴식의 밸런스를 맞추기 좋은 층입니다." },
        { name: "3F", src: "/images/A.[23] conv 0.png", desc: "효율적이고 반듯한 동선 배치로 입주 기업의 업무 집중도를 극대화한 스마트 오피스입니다." },
        { name: "4F", src: "/images/A. [24] conv 0.png", desc: "다양한 평형대 조합이 가능하여 소형부터 중형 기업까지 맞춤 커스터마이징이 가능합니다." },
        { name: "5F", src: "/images/A. [25] conv 0.png", desc: "탁 트인 매봉산 조망권이 서서히 확보되기 시작하는 중층부 핵심 업무 공간입니다." },
        { name: "6F", src: "/images/A. [26] conv 0.png", desc: "쾌적한 조망과 함께 층별 보안 및 독립적인 업무 환경을 조성하기 최적화된 층입니다." },
        { name: "7F", src: "/images/A.[27] conv 0.png", desc: "다수 호실 통매입을 통한 중대형 기업의 사옥으로 활용하기 훌륭한 면적과 동선을 갖추었습니다." },
        { name: "8F", src: "/images/A.[28] conv 0.png", desc: "보안과 프라이버시가 중요한 하이엔드 기업에게 추천하는 쾌적한 고층부 업무 공간입니다." },
        { name: "9F", src: "/images/A. [29] conv 0.png", desc: "풍부한 자연 채광과 막힘없는 파노라마 뷰를 누릴 수 있는 프리미엄 오피스 층입니다." },
        { name: "10F", src: "/images/A. [30] conv 0.png", desc: "최상층 프리미엄을 누리며 프라이빗 야외 휴게 데크 활용이 가능한 펜트하우스급 오피스입니다." }
      ]
    },
    {
      category: "S.Live (유니트 1)",
      title: "실속과 편의성을 극대화한 소형 라이브형",
      mainDesc: "1~2인 가구에 최적화된 컴팩트 평면과 풀옵션 빌트인, 개별 발코니를 제공합니다.",
      floors: [
        { name: "39A", src: "/images/A. [33] conv 0.png", desc: "1LDK+1R 구조로 거실과 침실이 분리되어 쾌적한 1~2인 가구 최적화 기본 평면입니다." },
        { name: "39B", src: "/images/A.[34] conv 0.png", desc: "다양한 수납공간과 ㄷ자형 주방 배치로 실생활의 동선과 공간 활용도를 높였습니다." },
        { name: "40", src: "/images/A. [35] conv 0.png", desc: "넓은 발코니가 제공되어 채광 빛 개방감이 매우 우수한 1LDK+1R 타입입니다." },
        { name: "44", src: "/images/A. [36] conv 0.png", desc: "1층 장애인 호실 전용으로 설계되어 휠체어 진입이 용이한 넓은 동선과 편의성을 갖추었습니다." },
        { name: "50A", src: "/images/A. [37] conv 0.png", desc: "1LDK+2R 구조로 홈오피스나 완벽한 투룸으로 활용 가능한 넉넉한 공간을 자랑합니다." },
        { name: "50B", src: "/images/A. [38] conv 0.png", desc: "개별 테라스가 제공되어 야외 휴게공간 및 홈가드닝 연출이 가능한 힐링 특화 평면입니다." },
        { name: "51", src: "/images/A. [39] conv 0.png", desc: "무려 3개의 발코니가 마련되어 수납과 환기, 공간 개방감이 압도적인 프리미엄 타입입니다." },
        { name: "52A", src: "/images/A.[40] conv 0.png", desc: "침실과 거실의 동선이 완벽히 분리되어 룸메이트 간 프라이버시 보호에 유리한 구조입니다." },
        { name: "52B", src: "/images/A. [41] conv 0.png", desc: "1층 특권인 대형 프라이빗 테라스가 제공되는 유니크한 1LDK+2R 하이엔드 타입입니다." },
        { name: "53", src: "/images/A. [42] conv 0.png", desc: "대형 수납공간 및 ㄱ자형 넓은 주방을 자랑하는 실속형 2Room 평면입니다." }
      ]
    },
    {
      category: "S.Live (유니트 2)",
      title: "여유로움과 품격을 더한 중대형 라이브형",
      mainDesc: "복층형, 대형 테라스, 3Room 등 차별화된 하이엔드 주거 만족도를 선사하는 프리미엄 평면입니다.",
      floors: [
        { name: "55A", src: "/images/A. [43] conv 0.png", desc: "거실과 2개의 침실이 제공되며, 짜임새 있는 다용도 수납 공간이 돋보이는 타입입니다." },
        { name: "55B", src: "/images/A. [44] conv 0.png", desc: "와이드한 거실 설계와 3면 발코니 채택으로 시각적 공간감을 넓힌 프리미엄 평면입니다." },
        { name: "56", src: "/images/A. [45] conv 0.png", desc: "1층 호실 특권인 광활한 프라이빗 대형 테라스가 제공되는 하이엔드 2Room 타입입니다." },
        { name: "67", src: "/images/A. [46] conv 0.png", desc: "다락형(복층형) 특화 설계로 높은 층고의 개방감과 공간의 입체적 활용이 가능합니다." },
        { name: "68", src: "/images/A. [47] conv 0.png", desc: "상/하부층으로 나뉜 복층 구조 및 거대한 전용 야외 테라스가 제공되는 최고급 유니트입니다." },
        { name: "73A", src: "/images/A. [48] conv 0.png", desc: "1LDK+3R 구조로 소형 아파트급의 넉넉한 방 3개와 넓은 대면형 거실을 제공합니다." },
        { name: "73B", src: "/images/A. [49] conv 0.png", desc: "다용도실과 현관 복도장 등 대형 수납공간을 극대화한 실용적인 3Room 타입입니다." },
        { name: "73C", src: "/images/A. [50] conv 0.png", desc: "효율적인 동선과 채광/환기가 뛰어난 4베이(Bay) 형태의 와이드 평면 구조입니다." },
        { name: "84", src: "/images/A. [51] conv 0.png", desc: "대형 테라스와 3개의 침실, 파우더룸까지 완비한 실거주 만족도 최상위 평면입니다." },
        { name: "98", src: "/images/A. [52] conv 0.png", desc: "초대형 프라이빗 테라스와 압도적 넓이를 자랑하는 단지 내 시그니처 펜트하우스급 공간입니다." }
      ]
    }
  ];

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setActiveFloorIndex(0); // 탭 변경 시 해당 탭의 첫 번째 도면으로 초기화
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [시그니처 광교 2차] 단지정보(층별계획) 페이지 - 관심고객 등록");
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

      {/* 히어로 섹션 (단지정보 및 층별계획) */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-24 overflow-hidden bg-[#002223]">
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#001717] to-[#002223] opacity-90"></div>
        {/* 고급스러운 딥틸 테마 유지 (배경 이미지 없음) */}
        <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0zOSAzOXYxaDF2LTF6IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGIzYjUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 tracking-tight">
          <div className="flex items-center gap-4 mb-4 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="w-12 h-[1px] bg-[#00b3b5]"></span>
            <span className="text-[#00b3b5] font-bold tracking-[0.3em] text-sm uppercase">Floor Plan</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-[5rem] font-black text-[#e6f9f9] leading-[1.1] tracking-tighter scroll-anim opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: "0.2s" }}>
          층별계획
          </h1>
          <p className="text-lg md:text-xl text-[#80dfdf] font-medium mt-6 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 max-w-2xl break-keep" style={{ transitionDelay: "0.3s" }}>
            기업 규모에 맞춘 오피스부터 하이엔드 라이브형 주거공간까지,<br className="hidden md:block"/>
            스마트하게 특화된 시그니처 광교의 평면 구성을 확인하세요.
          </p>
        </div>
      </section>

      {/* ⭐️ 메인 콘텐츠: 스마트 탭 기반 층별 도면 뷰어 */}
      <main className="py-24 md:py-32 bg-[#f2fcfc]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          {/* 카테고리 탭 영역 */}
          <div className="flex overflow-x-auto hide-scrollbar gap-4 md:gap-6 mb-16 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 pb-4">
            {floorPlanData.map((data, idx) => (
              <button
                key={idx}
                onClick={() => handleTabChange(idx)}
                className={`whitespace-nowrap px-8 py-4 rounded-full font-bold text-sm md:text-base tracking-widest transition-all duration-300 border-2 ${
                  activeTab === idx 
                    ? "bg-[#004445] text-[#e6f9f9] border-[#004445] shadow-lg" 
                    : "bg-[#e6f9f9] text-[#00888a] border-[#bfeaea] hover:border-[#00b3b5] hover:text-[#004445]"
                }`}
              >
                {data.category}
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* 좌측: 설명 및 하위 층수/타입 선택기 */}
            <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
              <h3 className="text-3xl md:text-4xl font-black text-[#002223] leading-[1.3] mb-6 tracking-tighter break-keep">
                {floorPlanData[activeTab].title}
              </h3>
              <div className="w-16 h-1 bg-[#00b3b5] mb-6 animate-draw-line"></div>
              <p className="text-base md:text-lg text-[#006668] font-medium leading-relaxed mb-12 break-keep">
                {floorPlanData[activeTab].mainDesc}
              </p>

              {/* 층수 / 타입 선택 버튼 그리드 */}
              <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 gap-3">
                {floorPlanData[activeTab].floors.map((floor, fIdx) => (
                  <button
                    key={fIdx}
                    onClick={() => setActiveFloorIndex(fIdx)}
                    className={`py-3 rounded-xl font-black text-sm md:text-base transition-all duration-300 border ${
                      activeFloorIndex === fIdx
                        ? "bg-[#00b3b5] text-[#e6f9f9] border-[#00b3b5] shadow-[0_10px_20px_rgba(0,179,181,0.3)] transform -translate-y-1"
                        : "bg-[#e6f9f9] text-[#006668] border-[#bfeaea] hover:border-[#00b3b5] hover:text-[#00b3b5] hover:bg-[#f2fcfc]"
                    }`}
                  >
                    {floor.name}
                  </button>
                ))}
              </div>

            </div>

            {/* 우측: 실제 도면 이미지 노출 영역 (절대 잘리지 않게 object-contain 적용) */}
            <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-100">
              <div 
                className="bg-[#e6f9f9] rounded-[2rem] p-4 md:p-8 shadow-[0_20px_60px_rgba(0,179,181,0.06)] border border-[#bfeaea] relative group cursor-pointer flex flex-col items-center"
                onClick={() => setSelectedImage(floorPlanData[activeTab].floors[activeFloorIndex].src)}
              >
                {/* 상단: 도면 이미지 */}
                <div key={floorPlanData[activeTab].floors[activeFloorIndex].src} className="w-full h-auto min-h-[300px] max-h-[700px] flex items-center justify-center overflow-hidden bg-white rounded-xl relative p-4 md:p-8">
                  <img 
                    src={floorPlanData[activeTab].floors[activeFloorIndex].src} 
                    alt={`${floorPlanData[activeTab].floors[activeFloorIndex].name} 도면`} 
                    className="w-full h-full object-contain transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    onError={(e) => e.currentTarget.style.display = 'none'}
                  />
                  <div className="absolute inset-0 bg-[#001717]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
                    <div className="bg-[#e6f9f9] text-[#004445] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                    </div>
                  </div>
                </div>

                {/* 하단: 현재 선택된 층/호실에 대한 구체적인 설명 영역 */}
                <div className="w-full mt-6 bg-[#f2fcfc] border border-[#bfeaea] rounded-xl p-5 md:p-6 text-center">
                  <h4 className="text-xl font-black text-[#004445] mb-2">{floorPlanData[activeTab].floors[activeFloorIndex].name} 안내</h4>
                  <p className="text-sm md:text-base text-[#00888a] font-medium break-keep">
                    {floorPlanData[activeTab].floors[activeFloorIndex].desc}
                  </p>
                </div>

                <div className="absolute top-6 right-6 bg-[#004445]/80 backdrop-blur-sm text-[#e6f9f9] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest hidden md:block">
                  클릭 시 도면 확대
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* 관심고객 등록 폼 영역 */}
      <section id="contact" className="py-24 md:py-32 bg-[#e6f9f9] relative border-t border-[#bfeaea] tracking-tight">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000">
            <span className="text-[#00b3b5] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#004445] tracking-tighter mb-6 break-keep">관심고객 등록</h2>
            <p className="text-[#00888a] font-medium text-lg leading-relaxed break-keep">
              특화설계 도면, 잔여 호실 및 상세 분양가를<br/>가장 빠르게 안내해 드립니다.
            </p>
            <div className="w-12 h-[2px] bg-[#00b3b5] mt-10"></div>
          </div>
          
          <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative">
              <div className="relative">
                <select name="문의유형" defaultValue="" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] pb-4 appearance-none cursor-pointer focus:border-[#00b3b5] transition-colors" required>
                  <option value="" disabled className="text-[#00888a]">문의 유형을 선택해주세요</option>
                  <option value="지식산업센터 도면/견적 문의" className="bg-[#e6f9f9]">지식산업센터 도면/견적 문의</option>
                  <option value="상업시설(상가) 도면 문의" className="bg-[#e6f9f9]">상업시설(상가) 도면 문의</option>
                  <option value="라이브형(기숙사) 도면/견적 문의" className="bg-[#e6f9f9]">라이브형(기숙사) 도면/견적 문의</option>
                  <option value="사옥 통매입 및 특별분양 문의" className="bg-[#e6f9f9]">사옥 통매입 및 특별분양 문의</option>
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
                <textarea name="문의사항" rows={2} placeholder="관심 있는 층수/타입이나 필요하신 평수를 남겨주세요" className="w-full bg-transparent border-b border-[#bfeaea] outline-none text-base md:text-lg font-medium text-[#004445] placeholder:text-[#00a0a2] pb-4 focus:border-[#00b3b5] transition-colors resize-none" required />
              </div>

              <div className="flex items-start gap-3 pt-4">
                <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="mt-1.5 w-4 h-4 accent-[#00b3b5] cursor-pointer shrink-0 border-[#bfeaea]" />
                <label htmlFor="privacy" className="text-[#00888a] text-xs md:text-sm leading-relaxed cursor-pointer break-keep">
                  개인정보 수집 및 이용에 동의합니다. (수집목적: 분양 상담 및 안내 / 수집항목: 성함, 연락처, 업체명 / 보유기간: 목적 달성 후 즉시 파기)
                </label>
              </div>

              <button type="submit" className="w-full bg-[#004445] text-[#e6f9f9] py-5 text-sm md:text-base font-bold tracking-widest uppercase rounded-full hover:bg-[#00b3b5] transition-colors flex justify-center items-center gap-3 mt-4 shadow-lg hover:shadow-[0_15px_30px_rgba(0,179,181,0.4)]">
                <span>도면 및 상담 신청하기</span>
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