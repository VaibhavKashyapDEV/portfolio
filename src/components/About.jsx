import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../content.js';
import { parseWords } from '../lib/richText.jsx';

gsap.registerPlugin(ScrollTrigger);

const { about } = content;

// Styling for the marked-up words in the intro: **name** and *tech*
const wordClasses = {
  strong: 'font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400',
  em: 'text-white font-medium',
};

const introWords = parseWords(about.intro);

const MarqueeRow = ({ items, keyPrefix, reverse = false, className = '' }) => (
  <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
    <div className={`flex ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} w-max`}>
      {[...items, ...items, ...items, ...items].map((item, index) => (
        <div key={`${keyPrefix}-${index}`} className="flex items-center">
          <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">
            {item}
          </span>
          <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
        </div>
      ))}
    </div>
  </div>
);

const About = () => {
  const paragraphRef = useRef(null);
  const mobileTitleRef = useRef(null);
  const desktopTitleRef = useRef(null);

  useEffect(() => {
    [mobileTitleRef.current, desktopTitleRef.current].forEach((el) => {
      if (el) {
        gsap.fromTo(
          el,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    if (paragraphRef.current) {
      const words = paragraphRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { color: '#52525b', opacity: 0.2 },
        {
          color: '#ffffff',
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: 'top 85%',
            end: 'bottom 50%',
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-[#050505] text-white pt-24 pb-0 px-6 md:px-16 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full z-10">
        <h2
          ref={mobileTitleRef}
          className="lg:hidden text-center text-[18vw] md:text-[8rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none mb-10 md:mb-16"
        >
          {about.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
          <div className="flex justify-center lg:justify-start pl-0 lg:pl-20">
            <img
              src={about.image}
              alt={about.imageAlt}
              className="w-48 md:w-56 lg:w-64 object-contain drop-shadow-2xl"
            />
          </div>

          <div className="flex flex-col justify-center space-y-8 z-10 w-full px-4 md:px-0">
            <h2
              ref={desktopTitleRef}
              className="hidden lg:block text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none"
            >
              {about.heading}
            </h2>

            <div className="relative bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-white/[0.07] transition-colors duration-300 text-center lg:text-left">
              <p
                ref={paragraphRef}
                className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed font-light"
              >
                {introWords.map((word, index) => (
                  <Fragment key={index}>
                    <span className={`word ${wordClasses[word.kind] || ''}`}>{word.text}</span>
                    {index < introWords.length - 1 && ' '}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech stack marquee */}
      <div className="flex flex-col border-t border-white/5 bg-[#030303] py-4 mt-auto -mx-6 md:-mx-16">
        <MarqueeRow items={about.stacks.core} keyPrefix="core" className="mb-2" />
        <MarqueeRow items={about.stacks.libraries} keyPrefix="libs" reverse />
        <MarqueeRow items={about.stacks.integrations} keyPrefix="integrations" className="mt-2" />
        <MarqueeRow items={about.stacks.tools} keyPrefix="tools" reverse className="mt-2" />
      </div>
    </section>
  );
};

export default About;
