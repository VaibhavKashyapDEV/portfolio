// =============================================================================
//  SITE CONTENT - edit this file to change any text, link, list or photo.
// =============================================================================
//
//  How text formatting works (only where a field says "supports markup"):
//    **words**   = strong / highlighted style (e.g. the name in the intro)
//    *words*     = accent style (italic word in headings, highlighted tech)
//    \n          = line break inside a heading or title
//
//  Photos: replace the files in src/assets/ (keep the same file names), or
//  change the import paths below.
//
//  NOT in this file:
//    - Browser-tab title and search description -> index.html
//    - Resume PDF -> public/Vaibhav_Kashyap_Resume.pdf
//    - Contact-form email keys -> .env (see .env.example)
// =============================================================================

import heroImage from './assets/hero_center.png';
import aboutImage from './assets/about_section.png';
import footerImage from './assets/Footer.png';
import contactVideo from './assets/contact_bg.mp4';

// ---------------------------------------------------------------------------
//  PERSONAL DETAILS (used in several sections)
// ---------------------------------------------------------------------------
const profile = {
  name: 'Vaibhav Kashyap',
  role: 'Mobile App Developer',
  email: 'vaibhavkashyap1434@gmail.com',
  phone: '+91-8872694527',
  phoneHref: 'tel:+918872694527', // used for "click to call" links
  linkedin: 'https://www.linkedin.com/in/vaibhav-kashyap-309252246',
  github: 'https://github.com/Vaibhavkashyap1',
  resume: '/Vaibhav_Kashyap_Resume.pdf', // file lives in the public/ folder
  certification:
    'https://drive.google.com/file/d/1HK-oAIu-CwT-xa9Wsz7Lslfic9sIS64s/view?usp=drivesdk',
  location: 'Ludhiana, Punjab, India',
};

const content = {
  profile,

  // -------------------------------------------------------------------------
  //  NAVBAR (top of every screen)
  // -------------------------------------------------------------------------
  nav: {
    logo: profile.name,
    // href must match a section id: #home, #about, #service, #project, #contact
    items: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Service', href: '#service' },
      { label: 'Project', href: '#project' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  // -------------------------------------------------------------------------
  //  HERO (first screen, with the loading animation)
  // -------------------------------------------------------------------------
  hero: {
    // The big word shown while loading, which then morphs into `to`.
    // Keep both UPPERCASE and `from` no longer than `to`.
    preloader: { from: 'VAIBHAV', to: 'PORTFOLIO' },
    // Line under the big title. Supports markup: **bold** *light italic*
    subtitle: '**Mobile App** *Developer*',
    // Round arrow button + pill button next to the subtitle
    cta: { label: 'Contact', href: '#contact' },
    image: heroImage,
    imageAlt: profile.name,
  },

  // -------------------------------------------------------------------------
  //  INTRO / ABOUT section
  // -------------------------------------------------------------------------
  about: {
    heading: 'Intro',
    image: aboutImage,
    imageAlt: profile.name,
    // Paragraph that lights up word by word on scroll.
    // Supports markup: **name** = gradient style, *tech* = white highlight
    intro:
      "Hey, I'm **Vaibhav Kashyap.** A mobile app developer with 2+ years of experience " +
      'building and maintaining production mobile applications. I love turning ideas into ' +
      'stable, scalable apps using *Kotlin,* *MVVM,* and *Jetpack* components, and ' +
      "I've shipped 5+ live apps across healthcare, rental, services, and taxi booking. " +
      'I always strive to keep my code clean and deliver a great user experience along ' +
      'with learning new technologies like *Unity* integration, *Coroutines,* and *Dagger Hilt.*',
    // Four scrolling rows at the bottom of the section (rows 2 and 4 scroll the other way)
    stacks: {
      core: [
        'Kotlin',
        'Java',
        'XML',
        'Android SDK',
        'Jetpack',
        'MVVM',
        'Data Binding',
        'Navigation',
        'Kotlin Coroutines',
      ],
      libraries: [
        'Retrofit',
        'OkHttp',
        'Glide',
        'Dagger Hilt',
        'Room',
        'SQLite',
        'Socket.IO',
        'Firebase',
      ],
      integrations: [
        'Google Maps',
        'Places API',
        'Xendit SDK',
        'Crash Analytics',
        'Unity Integration',
        'REST APIs',
        'Android Services',
        'Broadcast Receivers',
      ],
      tools: ['Git', 'GitHub', 'GitLab', 'Android Studio', 'Pagination', 'Image Loading'],
    },
  },

  // -------------------------------------------------------------------------
  //  SERVICES ("What I can do") - accordion list
  // -------------------------------------------------------------------------
  services: {
    heading: 'WHAT I\nCAN DO', // \n = line break
    items: [
      {
        id: '01',
        title: 'MOBILE APP DEVELOPMENT',
        description:
          'I build native Android applications with Kotlin and MVVM architecture, from XML layouts and Jetpack components to API integration and release. With 5+ live apps and 10+ maintained applications, I focus on stability, performance, and production-ready code.',
        capabilities: [
          'Build native Android apps with Kotlin & MVVM architecture',
          'Design responsive XML layouts with Data Binding & Navigation',
          'Integrate REST APIs using Retrofit & OkHttp',
          'Manage dependency injection with Dagger Hilt',
          'Deliver stable, production-ready, Play Store quality code',
        ],
        // Optional button shown inside the open row
        button: { label: 'VIEW PROJECTS', href: '#project' },
      },
      {
        id: '02',
        title: 'API & REAL-TIME INTEGRATION',
        description:
          'I connect Android apps to backend services with well-structured API layers, real-time updates, and efficient data handling, so every screen stays fast and reliable.',
        capabilities: [
          'Retrofit & OkHttp',
          'REST API handling',
          'Socket.IO real-time updates',
          'Firebase',
          'Pagination',
          'Glide image loading',
        ],
      },
      {
        id: '03',
        title: 'PAYMENTS & LOCATION SERVICES',
        description:
          'I integrate secure payment gateways and location features so users can book, pay, and track services in real time from inside the app.',
        capabilities: [
          'Xendit payment gateway',
          'Google Maps SDK',
          'Places API',
          'Real-time booking tracking',
          'OTP phone & email authentication',
          'Secure checkout flows',
        ],
      },
      {
        id: '04',
        title: 'APP MAINTENANCE & OPTIMIZATION',
        description:
          'I maintain and improve live SaaS applications through bug fixes, performance optimization, and feature enhancements, keeping apps stable as they grow.',
        capabilities: [
          'Bug fixing & crash analytics',
          'Performance optimization',
          'Java to Kotlin migration',
          'Feature enhancements',
          'Multi-app SaaS maintenance',
          'Code quality & refactoring',
        ],
      },
      {
        id: '05',
        title: 'UNITY & NATIVE INTEGRATION',
        description:
          'I bridge Unity and native Android components to deliver interactive experiences, backed by services and event handling that keep both sides in sync.',
        capabilities: [
          'Unity to Android communication',
          'Android Services',
          'Broadcast Receivers',
          'Background operations',
          'Event handling',
          'Interactive healthcare features',
        ],
      },
      {
        id: '06',
        title: 'DATA & LOCAL STORAGE',
        description:
          'I design local data layers and asynchronous flows so apps stay responsive, handle large data sets smoothly, and recover gracefully from errors.',
        capabilities: [
          'Room',
          'SQLite',
          'Kotlin Coroutines',
          'Data Binding',
          'Navigation component',
          'Error handling & recovery',
        ],
      },
    ],
  },

  // -------------------------------------------------------------------------
  //  PROJECTS ("Selected work")
  // -------------------------------------------------------------------------
  projects: {
    heading: 'Selected *work*', // *word* = italic accent
    intro:
      'Production Android apps built with Kotlin and MVVM for real users: on-demand services, vehicle rental, taxi booking, and healthcare, each shipped, maintained, and improved over time.',
    readMore: 'Read More',
    buttons: { live: 'Live Demo', github: 'GitHub' },
    // title supports markup: *word* = italic accent, \n = line break.
    // liveUrl / githubUrl: leave '' to open the "Coming Soon" screen, or put a real link.
    items: [
      {
        name: 'On-Demand Nanny Services App',
        title: 'ON-DEMAND *nanny*\nSERVICES APP',
        stack:
          'Kotlin · XML · Retrofit · Hilt · MVVM · Socket.IO · Firebase · Xendit · Google Maps · Places API',
        description:
          'An on-demand Nanny Service Android application built with Kotlin and MVVM, enabling service browsing, caregiver profiles, bookings, and service tracking. Features phone and email authentication with OTP, secure Xendit payment integration, and real-time booking management powered by REST APIs, Socket.IO, and Jetpack components.',
        image:
          'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=2000&auto=format&fit=crop',
        liveUrl: '',
        githubUrl: '',
      },
      {
        name: 'Vehicle Rental App',
        title: 'VEHICLE\nRENTAL APP',
        stack:
          'Kotlin · XML · Retrofit · Hilt · MVVM · Socket.IO · Firebase · Xendit · Google Maps · Crash Analytics',
        description:
          'A Vehicle Rental Android application built with Kotlin and MVVM, with vehicle listing, search, booking, and booking history. Integrated the Xendit payment gateway, Google Maps and Places API, and real-time booking status updates with proper API handling and error management.',
        image:
          'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2000&auto=format&fit=crop',
        liveUrl: '',
        githubUrl: '',
      },
      {
        name: 'Taxi Booking Application',
        title: 'TAXI *booking*\nAPPLICATION',
        stack:
          'Kotlin · XML · Retrofit · Hilt · MVVM · Socket.IO · Firebase · Google Maps · Places API · Crash Analytics',
        description:
          'A live Taxi Booking Application where I focused on bug fixing, performance optimization, API integration, and new feature implementation. Real-time ride updates over Socket.IO, Google Maps and Places API for pickup and drop-off, and crash analytics keep rides reliable for real users every day.',
        image:
          'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2000&auto=format&fit=crop',
        liveUrl: '',
        githubUrl: '',
      },
      {
        name: 'Healthcare Android App with Unity',
        title: 'HEALTHCARE *unity*\nANDROID APP',
        stack: 'Kotlin · Unity · Android Services · Broadcast Receivers · Java to Kotlin migration',
        description:
          'A healthcare Android application built with Kotlin, where I contribute feature development, maintenance, and app improvements. Integrated Unity with native Android for interactive healthcare functionality, migrated legacy Java code to Kotlin, and used Android Services and Broadcast Receivers for background operations and event handling.',
        image:
          'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000&auto=format&fit=crop',
        liveUrl: '',
        githubUrl: '',
      },
    ],
  },

  // -------------------------------------------------------------------------
  //  CONTACT ("Get in touch") - video background + form
  // -------------------------------------------------------------------------
  contact: {
    heading: 'Get in touch',
    video: contactVideo,
    labels: {
      email: 'Email:',
      phone: 'Phone:',
      location: 'Location:',
      follow: 'Follow me',
    },
    // Round icon buttons. icon must be one of: linkedin, github, email, phone
    socials: [
      { icon: 'linkedin', label: 'LinkedIn', href: profile.linkedin, external: true },
      { icon: 'github', label: 'GitHub', href: profile.github, external: true },
      { icon: 'email', label: 'Email', href: `mailto:${profile.email}`, external: false },
      { icon: 'phone', label: 'Phone', href: profile.phoneHref, external: false },
    ],
    form: {
      name: { label: 'Your Name', placeholder: 'Your full name' },
      email: { label: 'Email address', placeholder: 'Your email address' },
      phone: { label: 'Phone', placeholder: 'Your phone number' },
      subject: { label: 'Subject', placeholder: 'Subject' },
      message: { label: 'Message', placeholder: 'Write something....' },
      submit: 'Send Message',
      sending: 'Sending...',
    },
    status: {
      missing: 'Please fill in all required fields.',
      success: 'Message sent successfully!',
      error: 'Failed to send message. Please try again later.',
    },
  },

  // -------------------------------------------------------------------------
  //  FOOTER
  // -------------------------------------------------------------------------
  footer: {
    background: footerImage,
    connect: 'Connect with me',
    nav: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#service' },
      { label: 'Projects', href: '#project' },
    ],
    ctaHeading: "Let's build something",
    availability: 'Open to mobile app development roles, freelance projects, and collaborations.',
    cta: { label: 'Get in touch', href: '#contact' },
    // Row of text links above the big name
    socials: [
      { label: 'LinkedIn', href: profile.linkedin, external: true },
      { label: 'Github', href: profile.github, external: true },
      { label: profile.phone, href: profile.phoneHref, external: false },
      { label: 'Resume', href: profile.resume, external: true },
    ],
    wordmark: 'VAIBHAV KASHYAP', // the huge text near the bottom
    copyright: `${profile.name}. All Rights Reserved.`, // "© <year> " is added automatically
    legal: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms and conditions', href: '#' },
    ],
  },

  // -------------------------------------------------------------------------
  //  COMING SOON screen (opened by project buttons without a link)
  // -------------------------------------------------------------------------
  comingSoon: {
    title: 'Coming Soon',
    back: 'Go Back',
  },
};

export default content;
