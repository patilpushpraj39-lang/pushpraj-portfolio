import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Globe2,
  Database,
  Linkedin,
  Mail,
  MapPin,
  Minus,
  Plus,
} from 'lucide-react';

import { InteractiveObject } from './InteractiveObject';
import { ThemeToggle, usePortfolioTheme } from './ThemeToggle';
import { ContactLinks, ResumeButton } from './ContactLinks';
import { MoreProjects } from './MoreProjects';

const EMAIL = 'patilpushpraj39@gmail.com';
const GITHUB = 'https://github.com/patilpushpraj39-lang';
const LINKEDIN = 'https://www.linkedin.com/in/pushpraj-patil-aa7320328/';
const projectImages = `${import.meta.env.BASE_URL}projects`;

type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  type: string;
  description: string;
  note: string;
  stack: string[];
  demo: string;
  code: string;
  image?: string;
  accent: string;
  details: { title: string; text: string }[];
};
const projects: Project[] = [
  {
    id: 'loanlens',
    number: '01',
    name: 'LoanLens AI',
    category: 'FINTECH / WEB APPLICATION',
    type: 'Educational capstone',
    description:
      'My college capstone for exploring monthly loan payments, total interest, and repayment schedules.',
    note: 'Pin a baseline in the What-if Lab, then change the loan term to see how the monthly payment and total interest move.',
    stack: ['React', 'JavaScript', 'Python', 'Tailwind CSS'],
    demo: 'https://loanlens-ai-henna.vercel.app/',
    code: `${GITHUB}/loanlens-ai`,
    accent: '#a3e7ce',
    details: [
      {
        title: 'Scope',
        text: 'The calculator uses the numbers entered by the visitor. Its results are educational estimates.',
      },
      {
        title: 'Inside the build',
        text: 'A JavaScript calculation engine powers EMI, amortization, and debt-load analysis. An independent Python implementation checks the calculation logic.',
      },
      {
        title: 'What it demonstrates',
        text: 'Interactive forms, input validation, reusable interfaces, scenario comparison, and browser-local saved plans. Results are educational estimates, not loan approvals.',
      },
    ],
  },
  {
    id: 'cafe',
    number: '02',
    name: 'Cafe D’ Cruze',
    category: 'HOSPITALITY / WEBSITE',
    type: 'Website project',
    description:
      'A café website project built around the menu and photography.',
    note: 'The menu has its own page so visitors can go straight to the food and drinks.',
    stack: ['Web development', 'Responsive UI'],
    demo: 'https://cafe-d-cruze-v2.vercel.app/',
    code: `${GITHUB}/cafe-d-cruze-v2`,
    image: `${projectImages}/Screenshot_2026-08-28_133538.png`,
    accent: '#B9C8FA',
    details: [
      {
        title: 'What to look for',
        text: 'The photography shows the café’s atmosphere, while the menu is easy to find from the navigation.',
      },
      {
        title: 'Design focus',
        text: 'Visual hierarchy, typography, photography, and layouts that adapt to smaller screens.',
      },
      {
        title: 'Project context',
        text: 'A portfolio website project exploring café presentation, responsive layouts, and visual hierarchy.',
      },
    ],
  },
  {
    id: 'skyline',
    number: '03',
    name: 'Skyline Weather',
    category: 'WEATHER / API INTEGRATION',
    type: 'Personal project',
    description:
      'A weather app that shows current conditions and forecasts for a city you search.',
    note: 'Separate hourly and daily views let you check the chance of rain in the next few hours or scan the week.',
    stack: ['JavaScript', 'HTML / CSS', 'Open-Meteo API'],
    demo: 'https://patilpushpraj39-lang.github.io/Skyline-Weather-App/',
    code: `${GITHUB}/Skyline-Weather-App`,
    image: `${projectImages}/Screenshot_2026-09-01_224432.png`,
    accent: '#b5c7f1',
    details: [
      {
        title: 'From city to forecast',
        text: 'City search looks up coordinates before requesting forecast data.',
      },
      {
        title: 'Inside the build',
        text: 'Weather and geocoding APIs support searched locations, current conditions, and hourly and daily forecasts.',
      },
      {
        title: 'What it demonstrates',
        text: 'API integration, browser geolocation, temperature unit switching, and weather-responsive backgrounds.',
      },
    ],
  },
];

function FadeIn({
  children,
  delay = 0,
  y = 30,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ContactButton({
  children = 'Contact me',
  className = '',
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a href={`mailto:${EMAIL}`} className={`contact-button ${className}`}>
      {children}
      <ArrowUpRight size={19} strokeWidth={1.6} />
    </a>
  );
}

function ChromeStar({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`chrome-star ${className}`}>
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      <span>P</span>
      <span>P</span>
    </span>
  );
}

function HeroSection({ theme, onToggle }: { theme: 'dark' | 'light'; onToggle: () => void }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="nav-shell">
        <a className="brand-home" href="#hero-title" aria-label="Pushpraj Patil, home">
          <Monogram />
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle theme={theme} onToggle={onToggle} />
      </div>
      <div className="hero-overline">
        <span>
          <i className="status-dot" />
          Open to internships & web projects
        </span>
        <span>
          Talegaon, Pune
        </span>
      </div>
      <FadeIn delay={0.15} y={35}>
        <h1 id="hero-title" className="hero-heading hero-title">
          Pushpraj Patil
        </h1>
      </FadeIn>
      <div className="hero-middle">
        <InteractiveObject className="hero-star" label="Chrome star"><ChromeStar /></InteractiveObject>
        <div className="portrait-grid" aria-hidden="true" />
        <FadeIn className="portrait-position" delay={0.45}>
          <InteractiveObject className="portrait-frame" label="Pushpraj’s portrait" portrait>
            <span className="portrait-image-wrap">
              {!portraitFailed ? (
                <img
                  className="hero-portrait"
                  src={`${import.meta.env.BASE_URL}resources/portrait-cutout.png`}
                  alt="Anime-style portrait of Pushpraj Patil wearing glasses and headphones"
                  draggable={false}
                  loading="eager"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="portrait-fallback">
                  <Code2 size={72} strokeWidth={1} />
                  <span>PP</span>
                </div>
              )}
            </span>
          </InteractiveObject>
        </FadeIn>
      </div>
      <div className="hero-bottom">
        <FadeIn delay={0.3}>
          <p>
            Web developer and Computer Engineering student.
          </p>
        </FadeIn>
        <a className="scroll-cue" href="#projects">
          <ArrowDown size={19} />
          <span>SELECTED WORK</span>
        </a>
        <FadeIn delay={0.5}>
          <div className="hero-actions"><ContactButton /><ResumeButton /></div>
        </FadeIn>
      </div>
    </section>
  );
}

function LoanPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`loan-preview ${compact ? 'compact' : ''}`}>
      <div className="preview-nav">
        <span>
          <span className="preview-logo">L</span> LoanLens <em>AI</em>
        </span>
        <span className="preview-nav-right">
          WORKSPACE <ArrowUpRight size={12} />
        </span>
      </div>
      <div className="loan-preview-body">
        <span className="preview-eyebrow">CLARITY BEFORE COMMITMENT</span>
        <h4>
          See the full picture
          <br />
          before you borrow<span>.</span>
        </h4>
        <div className="loan-workspace">
          <div className="loan-form">
            <span>Your loan plan</span>
            <small>LOAN AMOUNT</small>
            <strong>₹5,00,000</strong>
            <div className="fake-slider">
              <i />
            </div>
            <div className="loan-inputs">
              <div>
                <small>INTEREST RATE</small>
                <b>
                  12% <span>/ year</span>
                </b>
              </div>
              <div>
                <small>TENURE</small>
                <b>
                  36 <span>months</span>
                </b>
              </div>
            </div>
            <span className="loan-caption">Illustrative calculation</span>
          </div>
          <div className="loan-result">
            <small>ESTIMATED MONTHLY EMI</small>
            <strong>
              ₹16,607<span>.15</span>
            </strong>
            <div className="loan-chart" aria-hidden="true">
              {[28, 37, 32, 48, 44, 61, 56, 72, 69, 85, 90, 100].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="loan-result-bottom">
              <span>
                Principal <b>₹5,00,000</b>
              </span>
              <span>
                Interest <b>₹97,857</b>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (project.id === 'loanlens') return <LoanPreview compact={compact} />;
  if (project.image && !failed)
    return (
      <img
        src={project.image}
        alt={`${project.name} website preview`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  return (
    <div className={`visual-fallback visual-${project.id}`}>
      <span>{project.category}</span>
      <h4>{project.name}</h4>
      <p>{project.description}</p>
    </div>
  );
}

function MarqueeSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x1 = useTransform(scrollYProgress, [0, 1], [-250, 60]),
    x2 = useTransform(scrollYProgress, [0, 1], [60, -250]);
  return (
    <section
      ref={ref}
      id="selected-glimpses"
      className="marquee-section"
      aria-label="Project glimpses"
    >
      <div className="section-kicker">
        <span>PROJECT PREVIEWS</span>
      </div>
      {[0, 1].map(row => (
        <motion.div
          key={row}
          className="marquee-row"
          style={{ x: reduced ? 0 : row === 0 ? x1 : x2 }}
          aria-hidden="true"
        >
          {[...projects, ...projects].map((p, i) => (
            <div className={`marquee-tile tile-${p.id}`} key={`${row}-${i}`}>
              <ProjectVisual
                project={projects[(i + row) % projects.length]}
                compact
              />
              <div className="marquee-caption">{projects[(i + row) % projects.length].name}</div>
            </div>
          ))}
        </motion.div>
      ))}
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="about section-shell"
      aria-labelledby="about-title"
    >
      <InteractiveObject className="about-orb" label="Orbiting planet"><span className="planet-visual" aria-hidden="true" /></InteractiveObject>
      <InteractiveObject className="about-star" label="Silver star"><ChromeStar /></InteractiveObject>
      <InteractiveObject className="about-code" label="Code symbol"><span className="code-visual" aria-hidden="true">&lt;/&gt;</span></InteractiveObject>
      <InteractiveObject className="about-cube" label="Database symbol"><Database size={74} strokeWidth={1} aria-hidden="true" /></InteractiveObject>
      <FadeIn>
        <h2 id="about-title" className="hero-heading display-heading">
          About me
        </h2>
      </FadeIn>
      <p className="about-copy">
        I study Computer Engineering in Talegaon. My recent projects include a café site,
        a weather app with city search, and a college capstone for comparing loan repayments.
        I’m looking for a web development internship and taking on small website projects.
      </p>
      <FadeIn>
        <div className="about-facts">
          <span>
            <MapPin size={14} />
            Pune, India
          </span>
          <span>
            <Code2 size={14} />
            B.Tech · Class of 2029
          </span>
        </div>
        <ContactButton>Let&apos;s connect</ContactButton>
      </FadeIn>
      <div className="skills-strip">
        REACT <span>✳</span> JAVASCRIPT <span>✳</span> RESPONSIVE DESIGN{' '}
        <span>✳</span> API INTEGRATION
      </div>
    </section>
  );
}

const services = [
  {
    title: 'Responsive websites',
    description:
      'I build sites for businesses and individuals, including pages for your services, menu, or contact details.',
    tags: 'LANDING PAGES / BUSINESS WEBSITES',
  },
  {
    title: 'React interfaces',
    description:
      'I build forms, filters, and dashboards in React, including loading and error states.',
    tags: 'COMPONENTS / INTERACTIVE UI',
  },
  {
    title: 'API integration',
    description:
      'I connect websites to external data, such as city search and live forecasts in Skyline Weather.',
    tags: 'REST APIs / DATA-DRIVEN EXPERIENCES',
  },
  {
    title: 'AI Automation',
    description:
      'I can prototype AI-assisted tasks such as turning notes into questions or sorting incoming requests for review.',
    tags: 'CHATBOTS / WORKFLOW AUTOMATION / TOOL INTEGRATION',
  },
];
function ServicesSection() {
  return (
    <section
      id="services"
      className="services"
      aria-labelledby="services-title"
    >
      <FadeIn>
        <h2 id="services-title" className="display-heading">
          Services<span className="heading-dot">.</span>
        </h2>
      </FadeIn>
      <div className="services-list">
        {services.map((s, i) => (
          <FadeIn delay={i * 0.06} key={s.title}>
            <article className="service">
              <span className="service-number">0{i + 1}</span>
              <div>
                <span className="service-tags">{s.tags}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
              <ArrowUpRight
                className="service-arrow"
                size={40}
                strokeWidth={1}
              />
            </article>
          </FadeIn>
        ))}
      </div>
      <div className="services-bottom">
        <p>
          Tell me what you need and when you’d like it ready.
        </p>
        <a
          href={`mailto:${EMAIL}?subject=Website%20project%20enquiry`}
          className="light-contact"
        >
          Discuss a project <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const scale = useTransform(
    progress,
    [index / 3, 1],
    [1, 1 - (2 - index) * 0.03]
  );
  return (
    <div className="project-stage">
      <motion.article
        className={`project-card project-${project.id}`}
        style={{
          scale: reduced ? 1 : scale,
          top: `calc(var(--stack-top) + ${index * 24}px)`,
        }}
        aria-labelledby={`project-${project.id}`}
      >
        <div className="project-heading">
          <span className="project-number">{project.number}</span>
          <div className="project-title-block">
            <span className="project-category">{project.category}</span>
            <h3 id={`project-${project.id}`}>{project.name}</h3>
            <span className="project-type">{project.type}</span>
          </div>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="outline-button"
          >
            Live project <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="project-media">
          <div className="project-summary">
            <p>{project.description}</p>
            <div className="build-note">
              <h4>Build note</h4>
              <p>{project.note}</p>
            </div>
            <div className="project-stack">
              {project.stack.map(t => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <a
              className="source-link"
              href={project.code}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> Explore the code <ArrowUpRight size={14} />
            </a>
            <button
              className="detail-toggle"
              aria-expanded={expanded}
              aria-controls={`details-${project.id}`}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Close details' : 'Behind the build'}
              {expanded ? <Minus size={16} /> : <Plus size={16} />}
            </button>
          </div>
          <div className="project-screen">
            <div className="browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>
                {project.id === 'loanlens'
                  ? 'loanlens-ai'
                  : project.id === 'cafe'
                    ? 'cafe-d-cruze'
                    : 'skyline-weather'}
              </span>
              <Globe2 size={12} />
            </div>
            <ProjectVisual project={project} />
          </div>
        </div>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={`details-${project.id}`}
              className="project-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              {project.details.map(d => (
                <div key={d.title}>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}
function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  return (
    <section
      id="projects"
      className="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects-intro">
        <FadeIn>
          <h2 id="projects-title" className="hero-heading display-heading">
            Selected
            <br />
            <span className="work-line">
              work
            </span>
          </h2>
        </FadeIn>
      </div>
      <div ref={ref} className="projects-stack">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            progress={scrollYProgress}
          />
        ))}
      </div>
      <MoreProjects />
      <a href={GITHUB} target="_blank" rel="noreferrer" className="more-work">
        MORE PROJECTS ON GITHUB <ArrowUpRight size={20} />
      </a>
    </section>
  );
}

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <footer id="contact" className="contact section-shell">
      <div className="contact-top">
        <span className="eyebrow">
          <i className="status-dot" />
          AVAILABLE FOR WEB PROJECTS
        </span>
        <span>FREELANCE & INTERNSHIPS</span>
      </div>
      <FadeIn>
        <h2>
          Get in touch<span className="hero-heading">.</span>
        </h2>
      </FadeIn>
      <div className="contact-actions">
        <ContactButton>Start a conversation</ContactButton>
        <ResumeButton />
        <button onClick={copy} className="copy-email">
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span aria-live="polite">{copied ? 'Email copied' : EMAIL}</span>
        </button>
      </div>
      <ContactLinks />
      <div className="footer-bottom">
        <a href="#hero-title" className="brand-home" aria-label="Pushpraj Patil, back to top">
          <Monogram />
        </a>
        <span>© {new Date().getFullYear()} Pushpraj Patil</span>
        <div className="footer-socials">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
            <span>GitHub</span>
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <Mail size={18} />
            <span>Email</span>
          </a>
        </div>
        <a href="#hero-title" className="back-to-top">
          BACK TO TOP <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const { theme, toggleTheme } = usePortfolioTheme();
  return (
    <>
      <a href="#projects" className="skip-link">
        Skip to selected work
      </a>
      <main>
        <HeroSection theme={theme} onToggle={toggleTheme} />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}

