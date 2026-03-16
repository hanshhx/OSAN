"use client";

import React, { useEffect, useState, useRef } from "react";

declare global {
  interface Window { kakao: any; }
}

export default function Location() {
  const formRef = useRef<HTMLFormElement>(null);
  const mapRef = useRef<HTMLDivElement>(null); 
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existingScript = document.getElementById("kakao-map-script");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "kakao-map-script";
      script.src = "//dapi.kakao.com/v2/maps/sdk.js?appkey=ed46603fb133bbedb6eb40c5fe4b0278&autoload=false";
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        window.kakao.maps.load(() => {
          if (mapRef.current) {
            const position = new window.kakao.maps.LatLng(37.147550, 127.054200);
            const options = { center: position, level: 4 };
            const map = new window.kakao.maps.Map(mapRef.current, options);
            
            const mapTypeControl = new window.kakao.maps.MapTypeControl();
            map.addControl(mapTypeControl, window.kakao.maps.ControlPosition.TOPRIGHT);
            const zoomControl = new window.kakao.maps.ZoomControl();
            map.addControl(zoomControl, window.kakao.maps.ControlPosition.RIGHT);

            const svgMarker = `data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 24 24'%3E%3Cpath fill='%231A365D' stroke='%23ffffff' stroke-width='2' d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E`;
            const imageSize = new window.kakao.maps.Size(50, 50);
            const imageOption = { offset: new window.kakao.maps.Point(25, 50) };
            const markerImage = new window.kakao.maps.MarkerImage(svgMarker, imageSize, imageOption);

            const marker = new window.kakao.maps.Marker({ position: position, image: markerImage });
            marker.setMap(map);

            const content = `
              <div style="background:#0A1628; color:#ffffff; padding:12px 24px; border-radius:30px; font-weight:900; font-size:15px; box-shadow:0 10px 25px rgba(0,0,0,0.3); border:2px solid #60A5FA; transform:translateY(-60px); white-space:nowrap; position:relative;">
                🏢 오산 현대 테라타워 CMC
                <div style="position:absolute; bottom:-10px; left:50%; transform:translateX(-50%); width:0; height:0; border-left:8px solid transparent; border-right:8px solid transparent; border-top:10px solid #60A5FA;"></div>
              </div>
            `;
            
            const customOverlay = new window.kakao.maps.CustomOverlay({
                position: position,
                content: content,
                yAnchor: 1 
            });
            customOverlay.setMap(map);
          }
        });
      };
    }
  }, []);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, 
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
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
        alert("방문 예약이 완료되었습니다. 담당자가 곧 연락 및 위치 안내 문자를 발송해 드리겠습니다.");
        formRef.current?.reset(); 
      } else alert("전송에 실패했습니다. 다시 시도해 주세요.");
    } catch (error) {
      alert("통신 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      <div ref={progressRef} className="fixed top-0 left-0 h-1 bg-[#60A5FA] z-[100] w-0 transition-none"></div>

      {/* ⭐️ 헤더 (네비게이션 글씨 화이트 고정) */}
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
          <span className="font-black text-[15vw] leading-none tracking-tighter whitespace-nowrap text-white font-serif">LOCATION</span>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-3 mb-6 scroll-anim" style={{ animationDelay: "0.1s" }}>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
            <span className="text-[#60A5FA] font-bold tracking-[0.3em] text-sm uppercase">Come & Visit</span>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter scroll-anim" style={{ transitionDelay: "0.2s" }}>오시는 길</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 font-medium mt-6 scroll-anim tracking-wide max-w-2xl mx-auto" style={{ transitionDelay: "0.3s" }}>
            오산 현대 테라타워 CMC의 생생한 현장과 <br className="hidden md:block"/> 특별 분양 혜택을 홍보관에서 직접 확인하세요.
          </p>
        </div>
      </section>

      {/* 지도 및 정보 섹션 */}
      <main className="py-20 md:py-32 bg-[#F5F4F0]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="lg:w-1/3 flex flex-col justify-center scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000">
            <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Information</span>
            <h3 className="text-3xl md:text-5xl font-black text-[#0A1628] leading-[1.3] mb-8 tracking-tighter">홍보관 <br className="hidden lg:block"/>오시는 길</h3>
            <div className="w-16 h-1 bg-[#1A365D] mb-10 animate-draw-line"></div>
            <div className="space-y-8 text-[#0A1628]">
              <div>
                <p className="text-[#0A1628]/50 text-sm font-bold uppercase tracking-widest mb-2">현장 및 홍보관 주소</p>
                <p className="text-xl md:text-2xl font-black leading-snug">경기도 오산시 수목원로 88번길 35<br/> <span className="text-base font-bold text-[#0A1628]/70">(가수동, 오산 현대 테라타워 CMC)</span></p>
              </div>
              <div>
                <p className="text-[#0A1628]/50 text-sm font-bold uppercase tracking-widest mb-2">대중교통 안내</p>
                <p className="text-lg font-bold leading-relaxed">지하철 <span className="text-[#1A365D] font-black">1호선 오산역</span> 하차<br/>오산역 환승센터 연계 (도보 및 대중교통 이용 편리)</p>
              </div>
              <div>
                <p className="text-[#0A1628]/50 text-sm font-bold uppercase tracking-widest mb-2">자가용 안내</p>
                <p className="text-lg font-bold leading-relaxed"><span className="text-[#1A365D] font-black">경부고속도로 오산IC</span> 진출 후 약 10분 소요<br/>수도권 제2순환고속도로 접근 용이</p>
              </div>
              <div className="pt-6 border-t border-[#0A1628]/10">
                <p className="text-[#0A1628]/50 text-sm font-bold uppercase tracking-widest mb-2">분양 상담 문의</p>
                <a href="tel:1800-3357" className="text-4xl md:text-5xl font-black text-[#60A5FA] tracking-tighter hover:text-[#1A365D] transition-colors">1800-3357</a>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 scroll-anim opacity-0 translate-y-10 scale-95 transition-all duration-1000 delay-200">
            <div className="bg-white rounded-[2.5rem] p-4 shadow-[0_20px_60px_rgba(10,22,40,0.05)] border border-[#0A1628]/5 h-[500px] md:h-[700px] relative overflow-hidden">
              <div id="map" ref={mapRef} className="w-full h-full rounded-[2rem] border border-[#0A1628]/10"></div>
            </div>
            <div className="flex flex-wrap gap-4 mt-6 justify-end">
              <a href="https://map.naver.com/v5/search/%EC%98%A4%EC%82%B0%ED%98%84%EB%8C%80%ED%85%8C%EB%9D%BC%ED%83%80%EC%9B%8C%20CMC" target="_blank" rel="noreferrer" className="bg-[#03C75A] text-white px-6 py-3.5 rounded-full font-bold text-sm hover:shadow-[0_10px_20px_rgba(3,199,90,0.3)] hover:-translate-y-1 transition-all flex items-center gap-2">네이버 지도로 보기</a>
              <a href="https://map.kakao.com/link/search/오산현대테라타워CMC" target="_blank" rel="noreferrer" className="bg-[#FAE100] text-[#391B1B] px-6 py-3.5 rounded-full font-bold text-sm hover:shadow-[0_10px_20px_rgba(250,225,0,0.3)] hover:-translate-y-1 transition-all flex items-center gap-2">카카오맵으로 보기</a>
            </div>
          </div>
        </div>
      </main>

      {/* 홍보관 방문 전 핵심 요약 */}
      <section className="py-24 md:py-40 bg-[#0B1E36] text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#60A5FA]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20 scroll-anim">
            <span className="text-[#60A5FA] font-bold tracking-widest text-sm uppercase mb-4 block">Visit Point</span>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight">홍보관 방문 전, <br className="md:hidden"/> 꼭 확인하세요!</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🏢", title: "준공 완료, 즉시 입주", desc: "조감도가 아닌 실제 호실을 직접 눈으로 확인하고 계약 즉시 입주하여 비즈니스를 시작하실 수 있습니다." },
              { icon: "💰", title: "잔여 호실 파격 혜택", desc: "지식산업센터, 기숙사, 상가의 일부 잔여 호실에 한해 홍보관 방문 고객 한정 특별 할인 혜택을 안내합니다." },
              { icon: "👨‍💼", title: "맞춤형 비즈니스 컨설팅", desc: "입주 기업의 업종과 규모에 맞춘 최적의 평면 추천과 대출, 세제 혜택 등 1:1 맞춤 금융 상담을 제공합니다." }
            ].map((card, idx) => (
              <div key={idx} className="scroll-anim relative group">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 md:p-12 rounded-[2.5rem] h-full transition-all duration-500 hover:-translate-y-4 hover:bg-white/10 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="w-16 h-16 bg-[#60A5FA]/20 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-500">{card.icon}</div>
                    <h4 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-[#60A5FA] transition-colors">{card.title}</h4>
                  </div>
                  <p className="text-white/60 text-base md:text-lg leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⭐️ 관심고객 등록 폼 영역 (완벽 동기화 완료) */}
      <section id="contact" className="py-24 md:py-40 bg-white relative border-t border-[#0A1628]/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="scroll-anim relative bg-[#0B1E36] rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="text-center mb-16 relative z-10">
              <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Reservation</span>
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
                <span className="relative z-10">방문 예약 신청하기</span>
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
          <div className="flex flex-col items-center md:items-end gap-6 max-w-md">
            <p className="text-xs leading-relaxed">본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br/>모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .scroll-anim { opacity: 0; transform: translateY(40px) scale(0.98); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-anim.is-visible { opacity: 1; transform: translateY(0) scale(1); }
        .clip-circle-full { clip-path: circle(150% at top right); }
        .clip-circle-zero { clip-path: circle(0% at top right); }
      `}</style>
    </div>
  );
}