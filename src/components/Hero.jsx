import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import content from '../content.js';
import { RichText } from '../lib/richText.jsx';

const { hero } = content;
const NAME = hero.preloader.from;
const TARGET = hero.preloader.to;

const Hero = ({ onPreloadComplete }) => {
  const [text, setText] = useState(NAME);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const target = TARGET;
    let progress = 0;
    let interval;
    let timer;
    let active = true;

    const imageLoaded = new Promise((resolve) => {
      const img = new window.Image();
      img.src = hero.image;
      if (img.complete) {
        resolve();
      } else {
        img.onload = resolve;
        img.onerror = resolve;
      }
    });

    const minimumDelay = new Promise((resolve) => {
      timer = setTimeout(resolve, 1000);
    });

    Promise.all([imageLoaded, minimumDelay]).then(() => {
      if (!active) return;

      interval = setInterval(() => {
        setText(() =>
          target
            .split('')
            .map((_, index) =>
              index < Math.floor(progress)
                ? target[index]
                : index < NAME.length
                  ? NAME[index]
                  : ''
            )
            .join('')
        );

        if (progress >= TARGET.length) {
          clearInterval(interval);

          const tl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = 'auto';
              if (onPreloadComplete) onPreloadComplete();
            },
          });
          const isMobile = window.innerWidth < 768;

          tl.to(
            containerRef.current,
            {
              top: isMobile ? '20%' : '45%',
              duration: 1.5,
              ease: 'power3.inOut',
            },
            '+=0.2'
          );
          tl.fromTo(
            [subtitleRef.current, ctaRef.current],
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.2,
              ease: 'power3.out',
            },
            '-=1.0'
          );
          tl.fromTo(
            imageRef.current,
            { y: '100vh' },
            { y: 0, duration: 1.5, ease: 'power3.out' },
            '-=1.2'
          );
        }

        progress += 1 / 3;
      }, 50);
    });

    return () => {
      active = false;
      document.body.style.overflow = 'auto';
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ background: 'radial-gradient(circle, #222222 0%, #000000 80%)' }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      <div
        ref={containerRef}
        className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none flex flex-col items-start w-max"
      >
        <h1
          ref={titleRef}
          className="text-[16vw] md:text-[10rem] lg:text-[14rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl pr-4 md:pr-8 leading-none uppercase"
        >
          {text}
        </h1>

        <p
          ref={subtitleRef}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 md:translate-x-0 md:-bottom-12 md:left-8 text-white text-base md:text-2xl lg:text-4xl drop-shadow-md z-10 opacity-0 w-max"
        >
          <RichText
            text={hero.subtitle}
            classes={{ strong: 'font-bold', em: 'font-light italic text-gray-300' }}
          />
        </p>

        <div
          ref={ctaRef}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 md:translate-x-0 md:-bottom-12 md:left-auto md:right-20 flex items-center gap-2 md:gap-4 pointer-events-auto z-10 opacity-0 w-max"
        >
          <a
            href={hero.cta.href}
            className="group w-8 h-8 md:w-12 md:h-12 rounded-full border border-gray-400/30 flex items-center justify-center backdrop-blur-md bg-black/20 hover:bg-white/10 hover:border-gray-400/50 transition-all duration-300 cursor-pointer"
          >
            <svg
              className="w-3 h-3 md:w-4 md:h-4 text-gray-300 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L7 17M7 17H16M7 17V8" />
            </svg>
          </a>
          <a
            href={hero.cta.href}
            className="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full border border-gray-400/30 flex items-center justify-center backdrop-blur-md bg-black/20 hover:bg-white/10 hover:border-gray-400/50 transition-all cursor-pointer"
          >
            <span className="text-gray-300 text-xs md:text-base italic font-light tracking-wider">
              {hero.cta.label}
            </span>
          </a>
        </div>
      </div>

      <div
        ref={imageRef}
        className="relative z-10 text-center text-white flex flex-col items-center w-full pointer-events-none translate-y-[100vh]"
      >
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="w-full max-w-md object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        />
      </div>
    </section>
  );
};

export default Hero;
