"use client";

import React, { useEffect, useState, useRef } from "react";

export default function SpecialDesign() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const progressRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#0A1628] font-sans tracking-tight overflow-x-hidden selection:bg-[#60A5FA] selection:text-white break-keep relative">
      
      <div ref={progressRef} className="fixed top-0 left-0 h-1 bg-[#60A5FA] z-[100] w-0"></div>

      {/* ⭐️ 헤더 (스크롤 전에도 로고와 글씨가 화이트로 보이도록 고정) */}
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

      {/* 모바일 메뉴 */}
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
          <span className="font-black text-[14vw] leading-none tracking-tighter whitespace-nowrap text-white font-serif">SPECIAL DESIGN</span>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="inline-flex items-center gap-3 mb-6 scroll-anim" style={{ animationDelay: "0.1s" }}>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
            <span className="text-[#60A5FA] font-bold tracking-[0.3em] text-sm uppercase">Architecture & Space</span>
            <span className="w-10 h-[2px] bg-[#60A5FA]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter scroll-anim" style={{ transitionDelay: "0.2s" }}>특화설계</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/70 font-medium mt-6 scroll-anim tracking-wide max-w-2xl mx-auto leading-relaxed" style={{ transitionDelay: "0.3s" }}>
            비즈니스의 효율을 극대화하고 워라밸을 완성하는<br className="hidden md:block"/> 오산 현대 테라타워 CMC만의 혁신적인 공간 설계
          </p>
        </div>
      </section>

      {/* 제조/물류 특화 섹션 */}
      <section id="drive-in" className="py-24 md:py-40 bg-[#0B1E36] text-white relative overflow-hidden border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20 scroll-anim">
            <div>
              <span className="text-[#60A5FA] font-bold tracking-widest text-sm uppercase mb-4 block">01. Manufacturing & Logistics</span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                물류 이동에 최적화된 <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-white">제조형 특화설계</span>
              </h3>
            </div>
            <div className="max-w-md">
              <p className="text-white/60 text-lg leading-relaxed font-medium">
                지하 2층부터 지상 6층까지, 화물 차량의 진입과 하역이 호실 앞에서 바로 이루어지는 완벽한 제조·물류 환경을 제공합니다.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🚙", title: "드라이브인 시스템", desc: "해당 층으로 화물 차량이 직접 진입할 수 있어, 물류 상하역 시간과 비용을 획기적으로 절감합니다." },
              { icon: "📦", title: "도어 투 도어", desc: "호실 바로 앞까지 차량 진입 및 주차가 가능하여, 제조업 및 물류업의 작업 효율성을 극대화합니다." },
              { icon: "🏗️", title: "최대 6m 높은 층고", desc: "대형 호이스트 설치 및 부피가 큰 화물 적재가 용이하도록 넉넉하고 시원한 층고 설계를 적용했습니다." }
            ].map((card, idx) => (
              <div key={idx} className="scroll-anim relative group">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 md:p-12 rounded-[2.5rem] h-full transition-all duration-500 hover:-translate-y-4 hover:bg-white/10 shadow-xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="w-16 h-16 bg-[#60A5FA]/20 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-500 border border-[#60A5FA]/20">{card.icon}</div>
                    <h4 className="text-2xl md:text-3xl font-bold text-white mb-6 tracking-tight group-hover:text-[#60A5FA] transition-colors">{card.title}</h4>
                  </div>
                  <p className="text-white/60 text-base md:text-lg leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 워라밸 & 오피스 섹션 */}
      <section id="life" className="py-24 md:py-40 bg-[#F5F4F0] relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="text-center mb-20 md:mb-24 scroll-anim">
            <span className="text-[#1A365D] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">02. Work & Life Balance</span>
            <h3 className="text-4xl md:text-6xl font-black text-[#0A1628] tracking-tighter leading-tight">업무 효율을 높이고 <br className="md:hidden"/> 워라밸을 완성하다</h3>
            <div className="w-20 h-1 bg-[#60A5FA] mx-auto mt-8 animate-draw-line"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 h-auto md:h-[600px]">
            <div className="md:col-span-7 bg-white rounded-[3rem] p-10 md:p-16 border border-[#0A1628]/5 shadow-[0_20px_50px_rgba(10,22,40,0.05)] hover:shadow-2xl transition-all duration-500 scroll-anim relative overflow-hidden group">
              <div className="bg-[#EBF8FF] text-[#1A365D] text-xs font-bold px-4 py-2 rounded-full tracking-widest w-fit mb-6 uppercase border border-[#60A5FA]/20">Premium Office & Dormitory</div>
              <h4 className="text-3xl md:text-5xl font-black text-[#0A1628] mb-6 tracking-tight">섹션 오피스 및 <br/>풀옵션 기숙사</h4>
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-md">기업 규모에 맞춰 자유롭게 공간을 구성할 수 있는 섹션 오피스와, 직원들의 완벽한 휴식을 위한 원룸/1.5룸 풀옵션 기숙사를 제공합니다.</p>
              <div className="mt-10 grid grid-cols-2 gap-4 max-w-sm relative z-10">
                <div className="bg-[#F5F4F0] px-4 py-3 rounded-xl text-sm font-bold text-[#0A1628]">✔ 채광/통풍 극대화</div>
                <div className="bg-[#F5F4F0] px-4 py-3 rounded-xl text-sm font-bold text-[#0A1628]">✔ 맞춤형 섹션 오피스</div>
                <div className="bg-[#F5F4F0] px-4 py-3 rounded-xl text-sm font-bold text-[#0A1628]">✔ 풀빌트인 기숙사</div>
                <div className="bg-[#F5F4F0] px-4 py-3 rounded-xl text-sm font-bold text-[#0A1628]">✔ 남향 위주 쾌적배치</div>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col gap-6 md:gap-8">
              <div className="flex-1 bg-[#1A365D] rounded-[3rem] p-10 shadow-lg hover:shadow-2xl transition-all duration-500 scroll-anim relative overflow-hidden group" style={{ transitionDelay: "0.2s" }}>
                <div className="bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest w-fit mb-6 uppercase border border-white/20">Rest & Lounge</div>
                <h4 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight group-hover:text-[#60A5FA] transition-colors">품격있는 휴게/부대시설</h4>
                <p className="text-white/70 text-base leading-relaxed">임직원들의 재충전을 위한 휴게 라운지, 옥상 정원, 공용 회의실 등 업무 효율을 높이는 최상의 부대시설이 마련되어 있습니다.</p>
              </div>
              <div className="flex-1 bg-white rounded-[3rem] p-10 shadow-[0_10px_30px_rgba(10,22,40,0.05)] hover:shadow-xl transition-all duration-500 scroll-anim border border-[#0A1628]/5 relative overflow-hidden group" style={{ transitionDelay: "0.4s" }}>
                <div className="bg-[#EBF8FF] text-[#1A365D] text-xs font-bold px-4 py-2 rounded-full tracking-widest w-fit mb-6 uppercase border border-[#60A5FA]/20">Medical Zone</div>
                <h4 className="text-2xl md:text-3xl font-black text-[#0A1628] mb-4 tracking-tight">345평 대형 메디컬존</h4>
                <p className="text-slate-600 text-base leading-relaxed">의료 전용 엘리베이터가 설치된 대규모 메디컬 특화층(2~3층). 단지 밖을 나가지 않고도 최고 수준의 의료 및 상업 인프라를 누릴 수 있습니다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐️ 관심고객 등록 폼 영역 (완벽 동기화 완료) */}
      <section id="contact" className="py-24 md:py-40 bg-white relative border-t border-[#0A1628]/5">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="scroll-anim relative bg-[#0B1E36] rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#60A5FA]/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="text-center mb-16 relative z-10">
              <span className="text-[#60A5FA] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">VIP Registration</span>
              <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-4">관심고객 등록</h2>
              <p className="text-white/60 font-medium text-lg">특화설계와 관련된 상세 도면 및 특별 분양 혜택을 안내해 드립니다.</p>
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
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .scroll-anim { opacity: 0; transform: translateY(40px) scale(0.98); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .scroll-anim.is-visible { opacity: 1; transform: translateY(0) scale(1); }
        .animate-draw-line { width: 0; transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .is-visible .animate-draw-line { width: 6rem; }
        .clip-circle-full { clip-path: circle(150% at top right); }
        .clip-circle-zero { clip-path: circle(0% at top right); }
      `}</style>
    </div>
  );
}