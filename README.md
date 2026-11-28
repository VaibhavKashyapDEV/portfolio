# Vaibhav Kashyap – Portfolio

Single-page portfolio for Vaibhav Kashyap, Mobile App Developer. Built with React 19, Vite, Tailwind CSS v4, GSAP (ScrollTrigger) and EmailJS.

## Editing the content

**Everything you read on the site lives in one file: [src/content.js](src/content.js).**
Each section of the page has its own block with a comment saying where it appears. Change the
text there, save, and the page updates. You never need to open the component files.

What you can change in `content.js`:

- Personal details (name, role, email, phone, LinkedIn, GitHub, location, resume path).
- Navbar labels and links.
- Hero preloader word, subtitle and button.
- Intro paragraph and the four scrolling skill rows.
- Services list (title, description, bullet points, optional button).
- Projects (title, tech line, description, photo URL, `liveUrl` / `githubUrl`).
- Contact labels, form labels, placeholders and status messages.
- Footer links, availability text, wordmark and copyright.
- Coming Soon screen text.

Formatting inside text fields that say "supports markup":

| Write            | Result                                              |
| ---------------- | --------------------------------------------------- |
| `**words**`      | strong style (e.g. the name in the intro paragraph) |
| `*words*`        | accent style (italic word in headings, tech names)  |
| `\n`             | line break inside a heading or project title        |

Project buttons: leave `liveUrl` / `githubUrl` as `''` to open the Coming Soon screen, or put a
real link to make the button open it in a new tab.

Photos: replace the files in `src/assets/` (keep the same names) or change the imports at the top
of `content.js`.

Not in `content.js`:

- Browser-tab title and search description: `index.html`.
- Resume PDF: `public/Vaibhav_Kashyap_Resume.pdf` (linked from the footer).
- Contact-form email keys: `.env` (see below).

## Sections

1. **Hero / Preloader** – the name morphs into "PORTFOLIO", then the title slides up and the photo rises into view.
2. **Navbar** – hides on scroll-down, shows on scroll-up; full-screen menu on mobile.
3. **Intro (About)** – scroll-scrubbed word-by-word highlight plus four tech-stack marquee rows.
4. **What I Can Do (Services)** – accordion of six capability areas; rows turn lime (`#ccff00`) on hover/open.
5. **Selected Work (Projects)** – alternating image/text rows with Live Demo and GitHub buttons.
6. **Get in touch (Contact)** – looping background video, contact details, social icons, EmailJS form.
7. **Footer** – full-height footer with links, resume, and a large wordmark.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment variables

Copy `.env.example` to `.env` and fill in the values:

| Variable                    | Purpose                            |
| --------------------------- | ---------------------------------- |
| `VITE_EMAILJS_SERVICE_ID`   | EmailJS service ID (contact form)  |
| `VITE_EMAILJS_TEMPLATE_ID`  | EmailJS template ID (contact form) |
| `VITE_EMAILJS_PUBLIC_KEY`   | EmailJS public key (contact form)  |

The form fields sent to EmailJS are `name`, `email`, `phone`, `subject` and `message`.

## Project structure

```
src/
  content.js            # ALL site text, links, lists and photo imports (edit this)
  App.jsx               # Page composition + Coming Soon toggle
  main.jsx              # React entry
  index.css             # Tailwind import + marquee/keyframe utilities
  lib/
    richText.jsx        # Turns **strong** / *em* / \n markup into styled spans
  assets/               # hero_center.png, about_section.png, Footer.png, contact_bg.mp4
  components/           # Layout and animation only, no text
    Hero.jsx
    Navbar.jsx
    About.jsx
    Services.jsx
    Projects.jsx
    Contact.jsx
    Footer.jsx
    ComingSoon.jsx
public/
  favicon.svg
  Vaibhav_Kashyap_Resume.pdf
```
