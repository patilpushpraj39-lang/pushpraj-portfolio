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
  Sparkles,
} from 'lucide-react';

import { InteractiveObject } from './InteractiveObject';
import { ThemeToggle, usePortfolioTheme } from './ThemeToggle';
import { ContactLinks, ResumeButton } from './ContactLinks';
import { MoreProjects } from './MoreProjects';

const EMAIL = 'patilpushpraj39@gmail.com';
const GITHUB = 'https://github.com/patilpushpraj39-lang';
const LINKEDIN = 'https://www.linkedin.com/in/pushpraj-patil-aa7320328/';
const legacyAssets =
  'https://raw.githubusercontent.com/patilpushpraj39-lang/pushpraj-portfolio/main/public';

type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  type: string;
  description: string;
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
      'A clearer picture before you borrow. An educational loan planner that brings EMI calculations, repayment breakdowns, and scenario comparisons into one workspace.',
    stack: ['React', 'JavaScript', 'Python', 'Tailwind CSS'],
    demo: 'https://loanlens-ai-henna.vercel.app/',
    code: `${GITHUB}/loanlens-ai`,
    accent: '#a3e7ce',
    details: [
      {
        title: 'The idea',
        text: 'Make loan calculations easier to explore with a visual interface and transparent assumptions.',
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
      'A digital front door for a café. A warm, visual website exploring how atmosphere, menu information, and a clear layout can work together.',
    stack: ['Web development', 'Responsive UI'],
    demo: 'https://cafe-d-cruze-v2.vercel.app/',
    code: `${GITHUB}/cafe-d-cruze-v2`,
    image: `${legacyAssets}/projects/Screenshot_2026-08-28_133538.png`,
    accent: '#d9b991',
    details: [
      {
        title: 'The idea',
        text: 'Bring a café’s atmosphere online through a welcoming website and an easy-to-follow page structure.',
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
      'Every forecast, a little more human. A weather application with location search, current conditions, and forecasts in an approachable interface.',
    stack: ['JavaScript', 'HTML / CSS', 'Open-Meteo API'],
    demo: 'https://patilpushpraj39-lang.github.io/Skyline-Weather-App/',
    code: `${GITHUB}/Skyline-Weather-App`,
    image: `${legacyAssets}/projects/Screenshot_2026-09-01_224432.png`,
    accent: '#b5c7f1',
    details: [
      {
        title: 'The idea',
        text: 'Turn weather API responses into information that is easy to scan and understand.',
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

function HeroSection({ theme, onToggle }: { theme: 'dark' | 'light'; onToggle: () => void }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="nav-shell">
      <nav className="nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#contact">
          Contact <ArrowUpRight size={15} />
        </a>
      </nav>
      <ThemeToggle theme={theme} onToggle={onToggle} />
      </div>
      <div className="hero-overline">
        <span>
          <i className="status-dot" />
          Open to internships & web projects
        </span>
        <span>
          Pune, India <span className="small-star">✳</span> 18.5° N / 73.9° E
        </span>
      </div>
      <FadeIn delay={0.15} y={35}>
        <h1 id="hero-title" className="hero-heading hero-title">
          Hi, I&apos;m Pushpraj
        </h1>
      </FadeIn>
      <div className="hero-middle">
        <span className="vertical-label">IDEAS → INTERFACES → EXPERIENCES</span>
        <InteractiveObject className="hero-star" label="Chrome star"><ChromeStar /></InteractiveObject>
        <div className="hero-orbit" aria-hidden="true" />
        <FadeIn className="portrait-position" delay={0.45}>
          <InteractiveObject className="portrait-frame" label="Pushpraj’s portrait" portrait>
            <span className="portrait-image-wrap">
              {!portraitFailed ? (
                <img
                  className="hero-portrait"
                  src={`${import.meta.env.BASE_URL}resources/portrait-cutout.png`}
                  alt="Stylized 3D portrait of Pushpraj with glasses and headphones"
                  draggable={false}
                  loading="eager"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="portrait-fallback">
                  <Code2 size={72} strokeWidth={1} />
                  <span>
                    PP<span className="text-[#b5ef81]">.</span>
                  </span>
                  <small>DEVELOPER / CREATIVE THINKER</small>
                </div>
              )}
            </span>
          </InteractiveObject>
          <span className="portrait-sticker">
            <Sparkles size={14} /> Built with curiosity.
          </span>
        </FadeIn>
        <span className="hero-right-label">
          WEB DEVELOPER
          <br />& ENGINEERING STUDENT
        </span>
      </div>
      <div className="hero-bottom">
        <FadeIn delay={0.3}>
          <p>
            Thoughtful websites.
            <br />
            Useful interactions.
            <br />
            <span>A little unexpected.</span>
          </p>
        </FadeIn>
        <a className="scroll-cue" href="#selected-glimpses">
          <ArrowDown size={19} />
          <span>SCROLL TO EXPLORE</span>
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
      <p>
        {project.id === 'cafe'
          ? 'Good coffee. A welcoming digital space.'
          : 'A clearer view of the day ahead.'}
      </p>
      <ArrowUpRight size={36} />
      <small>PROJECT OVERVIEW</small>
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
        <span>SMALL GLIMPSES. REAL BUILDS.</span>
        <span>SELECTED EXPLORATIONS / 01—03</span>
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
              <div className="marquee-caption">
                <span>{projects[(i + row) % projects.length].name}</span>
                <ArrowUpRight size={15} />
              </div>
            </div>
          ))}
        </motion.div>
      ))}
    </section>
  );
}

function Character({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.35'],
  });
  let index = 0;
  return (
    <p ref={ref} className="about-copy" aria-label={text}>
      <span aria-hidden="true">
        {text.split(' ').map((word, wi) => (
          <span className="word" key={wi}>
            {[...(word + ' ')].map(c => {
              const i = index++;
              return reduced ? (
                <span key={i}>{c}</span>
              ) : (
                <Character
                  key={i}
                  progress={scrollYProgress}
                  range={[i / text.length, Math.min(1, i / text.length + 0.08)]}
                >
                  {c}
                </Character>
              );
            })}
          </span>
        ))}
      </span>
    </p>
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
        <span className="eyebrow">A PERSON BEHIND THE PIXELS</span>
        <h2 id="about-title" className="hero-heading display-heading">
          About me
        </h2>
      </FadeIn>
      <AnimatedText text="I’m Pushpraj Patil, a Computer Engineering student in Pune. I build responsive websites and interactive web experiences with React and JavaScript. I care about the small details: clear layouts, useful interactions, and interfaces that feel good to use. Always learning. Always building." />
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
      'Business and personal websites with thoughtful layouts, clear navigation, and a consistent experience across phone, tablet, and desktop.',
    tags: 'LANDING PAGES / BUSINESS WEBSITES',
  },
  {
    title: 'React interfaces',
    description:
      'Interactive interfaces built from reusable components, with attention to forms, state, loading feedback, and the details that make a page feel complete.',
    tags: 'COMPONENTS / INTERACTIVE UI',
  },
  {
    title: 'API integration',
    description:
      'Connect useful data to a clear interface. Search, location, weather, and other API-powered features presented in a way people can understand.',
    tags: 'REST APIs / DATA-DRIVEN EXPERIENCES',
  },
  {
    title: 'AI Automation',
    description:
      'AI-assisted workflows, chatbots, and integrations that connect everyday tools and reduce repetitive tasks, with human review where it matters.',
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
      <div className="services-top">
        <span className="eyebrow">WHAT I CAN HELP YOU BUILD</span>
        <span className="service-note">
          From the first idea
          <br />
          to the final detail.
        </span>
      </div>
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
          Have something in mind?
          <br />
          <span>Let&apos;s work out a sensible scope.</span>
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
            <span className="project-small-label">THE BUILD</span>
            <p>{project.description}</p>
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
          <span className="eyebrow">LESS TALK. MORE BUILDING.</span>
          <h2 id="projects-title" className="hero-heading display-heading">
            Selected
            <br />
            <span className="work-line">
              work<span className="work-asterisk">✳</span>
            </span>
          </h2>
        </FadeIn>
        <p>
          A few things I&apos;ve built,
          <br />
          explored, and learned from.
          <br />
          <span>Each with a different problem to solve.</span>
        </p>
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
        MORE EXPLORATIONS ON GITHUB <ArrowUpRight size={20} />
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
          OPEN TO THE NEXT CHAPTER
        </span>
        <span>INTERNSHIPS / FREELANCE / COLLABORATION</span>
      </div>
      <FadeIn>
        <h2>
          Have a good
          <br />
          idea<span className="hero-heading">?</span>{' '}
          <span className="contact-heading-muted">
            Let&apos;s
            <br />
            build it.
          </span>
          <ArrowUpRight className="contact-huge-arrow" strokeWidth={1} />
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
        <a href="#hero-title" className="wordmark">
          PUSHPRAJ<span>✳</span>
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

