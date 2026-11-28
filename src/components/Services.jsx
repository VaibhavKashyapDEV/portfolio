import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../content.js';
import { RichText } from '../lib/richText.jsx';

gsap.registerPlugin(ScrollTrigger);

const { services } = content;

const ArrowIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const itemRefs = useRef([]);
  const titleRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="service"
      className="md:min-h-screen bg-[#050505] text-white pt-12 pb-12 md:pb-24 px-6 md:px-16 flex flex-col relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-end md:items-start justify-end w-full mt-0 z-0 pb-12">
        <div className="flex flex-col md:flex-row items-start justify-end gap-2 md:gap-4 lg:gap-8 pr-2 md:pr-0 text-right">
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[1.1] md:leading-[0.9] text-right"
          >
            <RichText text={services.heading} />
          </h2>
        </div>
      </div>

      <div className="z-10 relative mt-0 -mx-6 md:-mx-16 border-t border-white/20">
        {services.items.map((service, index) => {
          const isActive = activeIndex === index || (!isMobile && hoverIndex === index);
          const isOpen = activeIndex === index;

          return (
            <div
              key={service.id}
              ref={(el) => (itemRefs.current[index] = el)}
              data-index={index}
              className={`border-b border-white/20 py-5 md:py-7 px-6 md:px-16 cursor-pointer transition-all duration-300 ease-in-out ${
                isActive ? 'bg-[#ccff00]' : ''
              }`}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start">
                {/* Left: number, title, capabilities */}
                <div className="flex items-start justify-between w-full lg:w-1/2 gap-2">
                  <div className="flex items-start gap-3 md:gap-16 w-full min-w-0">
                    <div className="h-7 flex items-center md:h-10 flex-shrink-0">
                      <span
                        className={`text-lg md:text-3xl font-medium transition-colors duration-300 ease-in-out leading-none ${
                          isActive ? 'text-black' : 'text-white'
                        }`}
                      >
                        {service.id}
                      </span>
                    </div>

                    <div className="flex flex-col w-full min-w-0">
                      <div className="h-7 flex items-center md:h-10">
                        <h3
                          className={`text-[11px] sm:text-sm md:text-xl lg:text-2xl font-black uppercase tracking-wide leading-none transition-colors duration-300 ease-in-out whitespace-nowrap overflow-hidden text-ellipsis ${
                            isActive ? 'text-black' : 'text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out w-full ${
                          isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="pt-6 lg:pt-8 flex flex-col gap-3">
                          <ul
                            className={`transition-colors duration-300 ease-in-out text-sm md:text-base font-light space-y-2 flex flex-col ${
                              isActive ? 'text-black/80' : 'text-gray-300'
                            }`}
                          >
                            {service.capabilities.map((capability, capIndex) => (
                              <li key={capIndex} className="flex items-start gap-3">
                                <span
                                  className={`transition-colors duration-300 ease-in-out mt-1.5 opacity-70 text-[10px] ${
                                    isActive ? 'text-black' : 'text-[#ccff00]'
                                  }`}
                                >
                                  ■
                                </span>
                                <span>{capability}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile arrow */}
                  <div className="h-7 flex items-center flex-shrink-0 lg:hidden">
                    <ArrowIcon
                      className={`w-6 h-6 transition-all duration-300 ${
                        isActive ? 'text-black' : 'text-[#ccff00]'
                      } ${isOpen ? '-rotate-45' : 'rotate-45'}`}
                    />
                  </div>
                </div>

                {/* Right: description, button, desktop arrow */}
                <div className="flex flex-row gap-6 w-full lg:w-1/2 justify-between lg:justify-end relative items-start">
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out flex flex-col items-start w-full ${
                      isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pt-4 md:pt-6 lg:pt-[72px] flex flex-col gap-6 w-full pr-0 lg:pr-12">
                      <p
                        className={`transition-colors duration-300 ease-in-out text-base md:text-lg leading-relaxed max-w-lg font-light ${
                          isActive ? 'text-black/80' : 'text-gray-300'
                        }`}
                      >
                        {service.description}
                      </p>

                      {service.button && (
                        <a
                          href={service.button.href}
                          onClick={(e) => e.stopPropagation()}
                          className={`font-bold uppercase tracking-wider text-xs md:text-sm px-6 py-3 border transition-colors duration-300 ease-in-out flex items-center gap-2 mt-4 ${
                            isActive
                              ? 'bg-black text-[#ccff00] border-black'
                              : 'bg-[#ccff00] text-black border-[#ccff00]'
                          }`}
                        >
                          <span className="w-2 h-2 border-t border-l border-current" />
                          {service.button.label}
                          <span className="w-2 h-2 border-b border-r border-current" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="hidden lg:flex flex-shrink-0 h-10 items-center">
                    <ArrowIcon
                      className={`w-10 h-10 transition-all duration-300 ${
                        isActive ? 'text-black' : 'text-[#ccff00]'
                      } ${isOpen ? '-rotate-45' : 'rotate-45'}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
