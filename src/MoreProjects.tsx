import { ArrowUpRight, BookOpen, BrainCircuit, Github, HeartPulse, Pill } from 'lucide-react';
import './more-projects.css';

const account = 'https://github.com/patilpushpraj39-lang';

export const moreProjects = [
  {
    id: 'recallproof',
    name: 'RecallProof',
    category: 'AI / LEARNING',
    type: 'AI study prototype',
    icon: BrainCircuit,
    description: 'Turn study notes into recall questions, practise an answer, then inspect the original passages behind the AI feedback.',
    stack: ['JavaScript', 'Node.js', 'Gemma API'],
    demo: 'https://recallproof.vercel.app/',
    code: `${account}/recallproof`,
    detail: 'Includes source-linked summaries, answer retries, a review queue and a downloadable session report. Source IDs are checked; the meaning or accuracy of AI feedback is not guaranteed. Model requests on the live demo require a presenter code.',
  },
  {
    id: 'medicare',
    name: 'MediCare Reminder AI',
    category: 'HEALTH / ORGANISATION',
    type: 'Medication organiser',
    icon: Pill,
    description: 'Create medicine schedules, record taken or missed doses, and review seven-day adherence in a responsive dashboard.',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    demo: 'https://patilpushpraj39-lang.github.io/medicare-reminder-ai/',
    code: `${account}/medicare-reminder-ai`,
    detail: 'Uses Supabase sign-in and policies that isolate each user’s records. Opt-in browser reminders run while the dashboard is open. It organises schedules; it does not diagnose conditions or recommend medication changes.',
  },
  {
    id: 'everydaywell',
    name: 'Health & Hygiene — EverydayWell',
    category: 'EDUCATION / EVERYDAY HABITS',
    type: 'Student awareness project',
    icon: HeartPulse,
    description: 'Explore practical hygiene topics, follow an interactive handwashing guide, and build daily habits with a checklist and quiz.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Local storage'],
    demo: 'https://patilpushpraj39-lang.github.io/health-hygiene-awareness/',
    code: `${account}/health-hygiene-awareness`,
    detail: 'Six searchable topics, a five-step handwashing guide, fourteen checklist commitments and a six-question quiz. Includes presentation mode and an offline download. Progress stays in the browser; the quiz is educational.',
  },
  {
    id: 'dti-library',
    name: 'DTI E-Library',
    category: 'EDUCATION / LIBRARY INTERFACE',
    type: 'Frontend prototype',
    icon: BookOpen,
    description: 'A responsive library experience with book search, subject filters, availability labels and individual book pages.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demo: '',
    code: `${account}/DTI-E-Library`,
    detail: 'Built with sample book data to explore catalogue navigation and responsive interface design. Sign-in, digital reading and borrowing actions are demonstrations; they are not connected to a real library service.',
  },
];

export function MoreProjects() {
  return (
    <section className="more-projects" aria-labelledby="more-projects-title">
      <div className="more-projects-heading">
        <div>
          <span className="eyebrow">MORE IDEAS, MADE TANGIBLE</span>
          <h3 id="more-projects-title">More things I’ve built<span>.</span></h3>
        </div>
        <p>Different problems. More ways to learn.</p>
      </div>
      <div className="more-projects-grid">
        {moreProjects.map(({ icon: Icon, ...project }) => (
          <article className="exploration-card" key={project.id} aria-labelledby={`exploration-${project.id}`}>
            <div className="exploration-top">
              <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
              <span>{project.category}</span>
            </div>
            <span className="exploration-type">{project.type}</span>
            <h4 id={`exploration-${project.id}`}>{project.name}</h4>
            <p>{project.description}</p>
            <ul className="exploration-stack" aria-label={`${project.name} technologies`}>
              {project.stack.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
            <details className="exploration-details">
              <summary>Behind the build</summary>
              <p>{project.detail}</p>
            </details>
            <div className="exploration-links">
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live project`}>
                Live project <ArrowUpRight size={16} />
              </a>}
              <a href={project.code} target="_blank" rel="noreferrer" aria-label={`Explore ${project.name} source code`}>
                <Github size={16} /> Source <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
