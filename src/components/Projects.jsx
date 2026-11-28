import content from '../content.js';
import { RichText } from '../lib/richText.jsx';

const { projects } = content;

// Italic accent word inside headings/titles (the *word* markup)
const accentClass = 'font-light italic text-gray-300 lowercase font-serif';

const liveButtonClass =
  'cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black text-xs md:text-sm font-medium hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors inline-flex items-center gap-2';
const githubButtonClass =
  'cursor-pointer px-6 py-2.5 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2';

const ExternalArrow = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-3 h-3"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
  </svg>
);

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

// Real link when a URL is set, otherwise a button that opens the Coming Soon screen.
const CtaButton = ({ href, onClick, className, children }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );

const Projects = ({ onCtaClick }) => (
  <div id="project" className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16">
    {/* Header */}
    <div className="flex flex-col lg:flex-row justify-between items-start w-full z-10 gap-12 lg:gap-0 mb-20 lg:mb-32">
      <div className="w-full lg:w-7/12 overflow-visible">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.9] uppercase flex items-center gap-3 whitespace-nowrap">
          <RichText text={projects.heading} classes={{ em: `${accentClass} pr-4 pt-2 md:pt-4` }} />
        </h2>
      </div>

      <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
        <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-8">
          {projects.intro}
        </p>
        <button
          onClick={onCtaClick}
          className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black font-medium text-xs md:text-sm hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors flex items-center gap-2"
        >
          {projects.readMore}
          <ExternalArrow />
        </button>
      </div>
    </div>

    {/* Project list */}
    <div className="flex flex-col gap-24 lg:gap-40 w-full">
      {projects.items.map((project, index) => (
        <div
          key={project.name}
          className={`flex flex-col ${
            index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
          } items-center justify-between gap-12 lg:gap-16 w-full group`}
        >
          <div className="w-full lg:w-6/12 overflow-hidden relative aspect-[16/10] bg-[#111] rounded-sm">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            />
          </div>

          <div className="w-full lg:w-5/12 flex flex-col items-start">
            <span className="text-[#ccff00] text-xs md:text-sm font-bold tracking-widest uppercase mb-4">
              0{index + 1}
            </span>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-white leading-[1.1] uppercase mb-6">
              <RichText text={project.title} classes={{ em: accentClass }} />
            </h3>
            <p className="text-gray-500 text-xs md:text-sm font-medium tracking-wide mb-4">
              {project.stack}
            </p>
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-10">
              {project.description}
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <CtaButton href={project.liveUrl} onClick={onCtaClick} className={liveButtonClass}>
                {projects.buttons.live}
                <ExternalArrow />
              </CtaButton>
              <CtaButton href={project.githubUrl} onClick={onCtaClick} className={githubButtonClass}>
                {projects.buttons.github}
                <GithubIcon />
              </CtaButton>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Projects;
