import { ArrowUpRight, Download, Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';

export const PROFILE_LINKS = {
  github: 'https://github.com/patilpushpraj39-lang',
  linkedin: 'https://www.linkedin.com/in/pushpraj-patil-aa7320328/',
  instagram: 'https://www.instagram.com/_the_pushpraj_patil__/',
  whatsapp: 'https://wa.me/918208238292',
  resume: `${import.meta.env.BASE_URL}resources/resume.pdf`,
};

export function ResumeButton({ className = '' }: { className?: string }) {
  return (
    <a className={`resume-button ${className}`} href={PROFILE_LINKS.resume}
      target="_blank" rel="noreferrer" download="Pushpraj_Patil_Resume.pdf">
      <Download size={16} />
      <span>Résumé <small>PDF</small></span>
    </a>
  );
}

export function ContactLinks() {
  const links = [
    { label: 'LinkedIn', detail: 'Professional profile', href: PROFILE_LINKS.linkedin, icon: Linkedin },
    { label: 'Instagram', detail: '@_the_pushpraj_patil__', href: PROFILE_LINKS.instagram, icon: Instagram },
    { label: 'WhatsApp', detail: '+91 82082 38292', href: PROFILE_LINKS.whatsapp, icon: MessageCircle },
    { label: 'GitHub', detail: 'Projects & source code', href: PROFILE_LINKS.github, icon: Github },
  ];
  return (
    <div className="contact-links" aria-label="Connect with Pushpraj">
      {links.map(({ label, detail, href, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="contact-link-card">
          <Icon size={21} strokeWidth={1.5} />
          <span><strong>{label}</strong><small>{detail}</small></span>
          <ArrowUpRight size={16} className="contact-link-arrow" />
        </a>
      ))}
    </div>
  );
}

