/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, ChevronRight, Award, Shield, Users, Landmark } from 'lucide-react';

type Lang = 'KR' | 'EN';

const CONTENT = {
  KR: {
    nav: [
      { id: 'mission', label: '우리의 사명' },
      { id: 'action', label: '행동하는 양심' },
      { id: 'media', label: '미디어' },
      { id: 'join', label: '가입하기' },
    ],
    hero: {
      tagline: '한미동맹단: 행동하는 애국시민의 연대',
      title: '대한민국의 자유를 수호하라',
      keywords: ['MAGA WITH ROK', 'STOP THE STEAL', 'CCP OUT', 'FREE YOON'],
      desc: '우리는 한미동맹을 기반으로 대한민국의 정체성을 지키고,\n거짓에 맞서 진실을 외치는 행동하는 연대입니다.',
      cta: '지금 행동하기',
      secondaryCta: '선언문 보기'
    },
    about: {
      title: '4대 핵심 가치',
      subtitle: '변치 않는 신념으로 나아갑니다',
      desc: '한미동맹단은 다음의 4가지 사명을 완수하기 위해 존재합니다.',
      points: [
        { title: 'MAGA WITH ROK', text: '위대한 미국의 재건과 함께 대한민국이 다시 도약하는 강력한 혈맹 구현.', icon: Shield },
        { title: 'STOP THE STEAL', text: '부정과 거짓을 멈추고 공정과 진실이 승리하는 정의로운 사회 수호.', icon: Landmark },
        { title: 'CCP OUT', text: '자유민주주의를 위협하는 공산주의 세력의 침투를 막고 주권을 수호.', icon: Shield },
        { title: 'FREE YOON', text: '대한민국의 정통성을 지키고 자유를 향한 불꽃을 되살리는 시민의 목소리.', icon: Users }
      ]
    }
  },
  EN: {
    nav: [
      { id: 'mission', label: 'Our Mission' },
      { id: 'action', label: 'Action' },
      { id: 'media', label: 'Media' },
      { id: 'join', label: 'Join' },
    ],
    hero: {
      tagline: 'Korea-US Alliance Group: Unity of Patriotic Citizens',
      title: 'Defend the Freedom of ROK',
      keywords: ['MAGA WITH ROK', 'STOP THE STEAL', 'CCP OUT', 'FREE YOON'],
      desc: 'We are a solidarity in action that protects the identity of South Korea based on the Korea-US alliance and shouts the truth against lies.',
      cta: 'Act Now',
      secondaryCta: 'View Statements'
    },
    about: {
      title: '4 Core Values',
      subtitle: 'Moving Forward with Unwavering Belief',
      desc: 'The Korea-US Alliance Group exists to fulfill the following four missions.',
      points: [
        { title: 'MAGA WITH ROK', text: 'Realizing a powerful blood alliance where Korea leaps again with the reconstruction of Great America.', icon: Shield },
        { title: 'STOP THE STEAL', text: 'Defending a just society where injustice and lies stop and fairness and truth win.', icon: Landmark },
        { title: 'CCP OUT', text: 'Protecting sovereignty and preventing the infiltration of communist forces that threaten liberal democracy.', icon: Shield },
        { title: 'FREE YOON', text: 'The voice of citizens protecting the legitimacy of the Republic of Korea and reviving the flame of freedom.', icon: Users }
      ]
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<Lang>('KR');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [keywordIdx, setKeywordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setKeywordIdx((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const curContent = CONTENT[lang];

  return (
    <div className={`min-h-screen selection:bg-red selection:text-white ${lang === 'KR' ? 'font-sans' : 'font-sans'}`}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b-2 border-navy h-20 flex items-center shadow-sm">
        <div className="container mx-auto px-10 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-linear-to-br from-navy from-50% to-red to-50% rounded-[4px] shrink-0" />
            <div className="flex flex-col">
              <span className="font-serif font-black text-xl leading-none text-navy tracking-tight">K-U ALLIANCE GROUP</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-navy/60">한미동맹단</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {curContent.nav.map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-[13px] font-bold uppercase tracking-tight text-navy hover:text-red transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={() => setLang(lang === 'KR' ? 'EN' : 'KR')}
              className="ml-4 flex items-center space-x-1 px-3 py-1 border border-navy rounded-full text-[11px] font-black uppercase tracking-widest text-navy hover:bg-navy hover:text-white transition-all"
            >
              <span>{lang === 'KR' ? 'EN' : 'KR'}</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-navy">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-20 left-0 w-full bg-white border-b-2 border-navy shadow-xl z-40"
            >
              <div className="px-10 py-8 flex flex-col space-y-6">
                {curContent.nav.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="text-navy font-bold text-lg uppercase" onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <button 
                  onClick={() => { setLang(lang === 'KR' ? 'EN' : 'KR'); setIsMenuOpen(false); }}
                  className="w-fit border-2 border-navy px-4 py-2 font-black uppercase text-sm"
                >
                  {lang === 'KR' ? 'Switch to English' : '한국어로 전환'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative mt-20 h-[440px] flex items-center overflow-hidden bg-navy">
        {/* Background Pattern - Specific Star Shape from theme */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-[-10%] w-[50%] h-full opacity-10 flex items-center justify-end">
             <svg width="400" height="400" viewBox="0 0 400 400" fill="white" xmlns="http://www.w3.org/2000/svg">
                <path d="M200 0L240 160H400L270 250L310 400L200 310L90 400L130 250L0 160H160L200 0Z" />
             </svg>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-navy via-navy to-transparent" />
        </div>

        <div className="container mx-auto px-16 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4"
            >
              <div className="h-20 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={keywordIdx}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    className="text-red font-serif font-black text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter"
                  >
                    {curContent.hero.keywords[keywordIdx]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.h1 
              key={`title-${lang}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`text-4xl md:text-5xl lg:text-[56px] font-serif font-extrabold text-white leading-[1.1] mb-6 whitespace-pre-line tracking-tight`}
            >
              {curContent.hero.title}
            </motion.h1>

            <motion.p 
              key={`desc-${lang}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 font-medium tracking-tight whitespace-pre-line max-w-xl"
            >
              {curContent.hero.desc}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4"
            >
              <button className="px-6 py-3 bg-red hover:bg-red-light text-white font-bold uppercase text-[14px] transition-all shadow-lg active:scale-95">
                {curContent.hero.cta}
              </button>
              <button className="px-6 py-3 bg-transparent border border-white text-white font-bold uppercase text-[14px] hover:bg-white/10 transition-all active:scale-95">
                {curContent.hero.secondaryCta}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section - 4 Card Layout (MAGA, STOP, CCP, FREE) */}
      <section id="mission" className="bg-gray-100 border-t border-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[280px]">
          {curContent.about.points.map((point, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-10 flex flex-col justify-start border-gray-300 border-b lg:border-b-0 ${index < 3 ? 'lg:border-r' : ''} hover:bg-white transition-colors group`}
            >
              <span className="text-red font-black text-[10px] uppercase mb-4 tracking-[0.2em]">{point.title}</span>
              <h3 className="text-navy font-serif text-[20px] font-bold mb-4 border-b-2 border-navy w-fit pb-1 group-hover:border-red transition-colors">{point.title}</h3>
              <p className="text-gray-600 text-[13px] leading-relaxed">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content Area (Original About Content adapted) */}
      <section className="py-20 bg-white border-t border-gray-300">
        <div className="container mx-auto px-16">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
                <h2 className="text-red font-black text-[11px] uppercase tracking-[0.3em] mb-4">About Us</h2>
                <h3 className="text-navy font-serif text-[32px] font-black leading-tight mb-6">{curContent.about.subtitle}</h3>
                <p className="text-gray-700 text-base leading-relaxed mb-8">{curContent.about.desc}</p>
                <div className="grid grid-cols-2 gap-8">
                   <div className="border-l-2 border-navy pl-4">
                      <div className="text-3xl font-black text-navy mb-1 leading-none">1953</div>
                      <div className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Foundation Year</div>
                   </div>
                   <div className="border-l-2 border-red pl-4">
                      <div className="text-3xl font-black text-navy mb-1 leading-none">Ironclad</div>
                      <div className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Alliance Bond</div>
                   </div>
                </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="aspect-video bg-navy overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/poland/1200/800" className="w-full h-full object-cover grayscale opacity-60" referrerPolicy="no-referrer" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-linear-to-t from-navy to-transparent">
                      <div className="text-white font-serif italic text-lg opacity-90">"Stronger Together • 함께 갑시다"</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Mini */}
      <footer className="h-12 bg-white border-t border-gray-300 px-10 flex justify-between items-center text-[10px] text-gray-700 font-bold uppercase tracking-widest uppercase">
        <div>© 2024 Korea-US Alliance Group. All Rights Reserved.</div>
        <div className="hidden sm:block">Washington D.C. • Seoul</div>
      </footer>
    </div>
  );
}
