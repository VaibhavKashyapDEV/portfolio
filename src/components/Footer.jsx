import content from '../content.js';

const { footer, profile } = content;

const Footer = () => (
  <footer className="relative bg-black text-white py-12 px-6 md:px-16 h-screen flex flex-col justify-between overflow-hidden">
    {/* Background image + fade */}
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 bg-cover bg-bottom w-full h-full scale-[1.3] md:scale-[1.5] origin-bottom translate-y-[10%]"
        style={{ backgroundImage: `url(${footer.background})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-transparent" />
    </div>

    <div className="relative z-10 flex flex-col h-full justify-between">
      {/* Top row */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-10">
        <div className="flex flex-col gap-6 w-full md:w-auto">
          <div>
            <p className="text-gray-400 text-sm mb-2">{footer.connect}</p>
            <a
              href={`mailto:${profile.email}`}
              className="text-xl md:text-5xl font-medium hover:text-gray-300 transition-colors break-words"
            >
              {profile.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-300 mt-4">
            {footer.nav.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end text-left md:text-right w-full md:w-auto mt-4 md:mt-0">
          <h3 className="text-lg md:text-2xl font-medium mb-2">{footer.ctaHeading}</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-xs">{footer.availability}</p>
          <a
            href={footer.cta.href}
            className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            {footer.cta.label}
          </a>
        </div>
      </div>

      {/* Social row */}
      <div className="flex flex-wrap justify-between items-center py-6 border-t border-white/10 mb-4 text-sm md:text-lg font-medium">
        {footer.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.external ? '_blank' : undefined}
            rel={social.external ? 'noopener noreferrer' : undefined}
            className="hover:text-gray-300 transition-colors"
          >
            {social.label}
          </a>
        ))}
      </div>

      {/* Big wordmark */}
      <div className="w-full text-center flex-1 flex items-center justify-center min-h-0">
        <h1
          className="text-[7.5vw] font-bold leading-none tracking-tighter whitespace-nowrap"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {footer.wordmark}
        </h1>
      </div>

      {/* Bottom row */}
      <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 mt-auto pt-6">
        <p>
          © {new Date().getFullYear()} {footer.copyright}
        </p>
        <div className="flex gap-6 mt-4 md:mt-0">
          {footer.legal.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
