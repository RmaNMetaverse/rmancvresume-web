import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, Printer, Pause, Play, Code2, Orbit, AudioLines, Mail, MapPin, Linkedin, Youtube, Github, Instagram, Film, Check, Copy } from 'lucide-react';
import Sculpture from './Sculpture';
import FeaturedWork from './FeaturedWork.jsx';
import { logoUrl, socialProfiles } from './brand';
import Journey from './Journey';
import { experience } from './data';

const socialIcons = { github: Github, instagram: Instagram, imdb: Film };
const getEmail = () => ['RmaN.CreaTechs', 'Gmail.com'].join('@');
function PrintResume({ printing }) {
  return <div className="print-resume">
    {[0, 1].map(page => <section className="paper" key={page}>
      <header className="paper-header">
        <div className="paper-identity"><div className="eyebrow paper-brand"><img src={logoUrl} alt="RmaN logo" /> RmaN / CURRICULUM VITAE</div><h1>Arman Jangmiri<span>.</span></h1><p>Creative technologist · Developer<br />Interactive media artist</p></div>
        <div className="paper-visual">{page === 0 ? <img className="paper-portrait" src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Arman Jangmiri" /> : <img className="paper-logo-emblem" src={logoUrl} alt="RmaN logo" />}<span className="paper-index">0{page + 1} / 02</span></div>
      </header>
      <div className="paper-disciplines"><span><Code2 aria-hidden="true" /> ENGINEERING</span><span><Orbit aria-hidden="true" /> REAL-TIME WORLDS</span><span><AudioLines aria-hidden="true" /> ART & SOUND</span></div>
      {page === 0 ? <><div className="paper-contact">{printing && <a href={`mailto:${getEmail()}`}><Mail aria-hidden="true" />{getEmail()}</a>}<span><MapPin aria-hidden="true" />Istanbul, Turkey</span></div><p className="paper-summary">Creative technologist whose core strengths are adaptability and rapid learning. Experience across software development, virtual production, AI media, and sound demonstrates the ability to learn new disciplines and put them into practice. Given an opportunity and a clear goal, builds the knowledge and practical skills needed to meet changing project requirements and industry demands.</p><h2><Code2 aria-hidden="true" />01 / Engineering, production & support</h2></> : <><div className="paper-contact"><a href="https://linkedin.com/in/armanjangmiri"><Linkedin aria-hidden="true" />linkedin.com/in/armanjangmiri</a><a href="https://YouTube.com/RmaNYouTube"><Youtube aria-hidden="true" />youtube.com/RmaNYouTube</a>{socialProfiles.map(profile => { const Icon = socialIcons[profile.icon]; return <a key={profile.name} href={profile.url}><Icon aria-hidden="true" />{profile.printLabel || profile.label}</a>; })}</div><h2><Orbit aria-hidden="true" />02 / Art, media & sound</h2></>}
      {(page === 0 ? experience.filter(x => x.type !== 'Art & media') : experience.filter(x => x.type === 'Art & media')).map(x => <article className="paper-job" key={x.title}><div className="paper-job-heading"><h3>{x.title}</h3><span>{x.date}</span></div><div className="paper-company">{x.company}{x.location && ` · ${x.location}`}</div><p>{x.description} {x.details}</p></article>)}
      {page === 0 ? <div className="paper-skills"><h2>Technical toolkit</h2><p><b>Development & infrastructure</b> / JavaScript, Python, PHP, Node.js, Express, WordPress, Tailwind, Three.js, SQL, Nginx, Linux, networking, Git.</p><p><b>Real-time & production</b> / Unreal Engine, Unity, Blueprints, Mo-Sys, ICVFX, virtual production, VR / AR / MR.</p><p><b>AI-assisted workflows</b> / Prompt engineering, agentic development, Claude Code, Codex, Antigravity.</p></div> : <div className="paper-skills"><h2>Creative toolkit & languages</h2><p><b>Creative & AI media</b> / Blender, Cinema 4D, Ableton, Cubase; DaVinci Resolve, Premiere Pro; Higgsfield, Comfy Cloud, Google Flow, ComfyUI, Adobe Firefly.</p><p><b>Post-production</b> / Video editing in DaVinci Resolve and Premiere Pro; introductory After Effects for basic motion graphics.</p><p><b>Languages</b> / Farsi (native), English, German, Turkish.</p><p><b>Interests</b> / Technology, science, gaming, cinema, electronic music.</p></div>}
      {page === 1 && <FeaturedWork print />}
      <footer className="paper-footer"><span>ARMAN JANGMIRI / CREATIVE TECHNOLOGIST</span><span className="paper-footer-brand"><img src={logoUrl} alt="" /> ART × TECHNOLOGY × PEOPLE</span></footer>
    </section>)}
  </div>;
}
export default function App() {
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); };
  }, []);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [copied, setCopied] = useState(false);
  const progressRef = useRef(null);
  const [active, setActive] = useState('about');
  useEffect(() => {
    const scroll = () => {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    };
    window.addEventListener('scroll', scroll, {
      passive: true
    });
    scroll();
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) setActive(e.target.id);
    }), {
      rootMargin: '-15% 0px -55% 0px'
    });
    document.querySelectorAll('main section[id]').forEach(el => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', scroll);
      observer.disconnect();
    };
  }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(getEmail());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${getEmail()}`;
    }
  }
  return <><div className={`site ${paused ? 'motion-paused' : ''}`}>
    <a className="skip-link" href="#experience">Skip to experience</a>
    <div className="scroll-progress" ref={progressRef} />
    <header className="navigation"><a className="wordmark" href="#about" aria-label="RmaN, back to top"><img className="brand-logo" src={logoUrl} alt="RmaN logo" /><span className="wordmark-caption">ART / CODE / EXPERIENCE</span></a><nav aria-label="Main navigation">{[['about', 'About'], ['experience', 'Experience'], ['work', 'Work'], ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav><button className="nav-print" onClick={() => window.print()}><Printer size={15} /><span>Print résumé</span><ArrowUpRight size={14} /></button></header>
    <main>
      <section id="about" className="about-section wrap section-space" aria-labelledby="human-heading"><div className="portrait"><img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Arman Jangmiri" fetchPriority="high" /><span>THE HUMAN BEHIND THE SYSTEMS ↗</span></div><div className="about-copy"><div className="eyebrow">01 / ALWAYS EXPLORING</div><p className="profile-name">ARMAN JANGMIRI / CREATIVE TECHNOLOGIST</p><h2 id="human-heading">Curiosity is<br />my <span className="serif">operating system.</span></h2><p>My strongest skill is adapting quickly: learning unfamiliar tools and disciplines, then putting them to work. My experience across software, virtual production, AI media, and sound reflects that approach. Given an opportunity and a clear goal, I’m ready to build the knowledge and practical skills the work demands—and keep learning as technology and industry needs evolve.</p><div className="about-facts"><div><h3>LANGUAGES</h3><p>Farsi <span>(native)</span> · English · German<br />Turkish</p></div><div><h3>OUTSIDE THE WORK</h3><p>Technology · Science · Gaming<br />Cinema · Electronic music</p></div></div></div>
        <div className="experiment"><div className="experiment-top"><span>EXPERIMENT 001 / EXTRUDED IDENTITY</span><span className="live-label"><i /> LIVE</span></div><div className="sculpture"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><Sculpture paused={paused} /><span className="axis axis-top">Y +</span><span className="axis axis-bottom">X +</span><div className="sculpture-caption"><span>FORM 02</span><strong>Relief</strong></div></div><div className="experiment-controls"><span className="experiment-hint">DRAG TO ROTATE · MOUSE OR TOUCH</span><button className="icon-button" aria-label={paused ? 'Resume motion' : 'Pause motion'} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button></div></div>
      </section>
      <div className="discipline-strip" aria-label="Disciplines"><span>CREATIVE DEVELOPMENT</span><i>✳</i><span>REAL-TIME 3D</span><i>✳</i><span>VIRTUAL PRODUCTION</span><i>✳</i><span>GENERATIVE MEDIA</span><i>✳</i><span>SOUND DESIGN</span></div>

      <Journey />
      <FeaturedWork />

      <section id="contact" className="contact-section wrap"><div className="eyebrow">03 / START A CONVERSATION</div><h2>Have something<br /><span className="serif">in mind?</span> <ArrowUpRight aria-hidden="true" /></h2><div className="contact-bottom"><div><p>Let’s connect art, technology, and a good idea.</p><button className="email-link" onClick={() => { window.location.href = `mailto:${getEmail()}`; }}>Send an email <ArrowUpRight size={20} /></button><button className="copy-button" onClick={copyEmail}>{copied ? <Check size={14} /> : <Copy size={14} />}<span aria-live="polite">{copied ? 'Copied to clipboard' : 'Copy email'}</span></button></div><div className="social-links"><a href="https://YouTube.com/RmaNYouTube" target="_blank" rel="noreferrer"><Youtube size={17} />YouTube<ArrowUpRight size={15} /></a><a href="https://linkedin.com/in/armanjangmiri" target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn<ArrowUpRight size={15} /></a><a href="https://github.com/RmaNMetaverse/" target="_blank" rel="noreferrer"><Github size={17} />GitHub<ArrowUpRight size={15} /></a><a href="https://instagram.com/rman.insta" target="_blank" rel="noreferrer"><Instagram size={17} />Instagram<ArrowUpRight size={15} /></a><a href="https://rmangames.itch.io" target="_blank" rel="noreferrer"><Orbit size={17} />itch.io<ArrowUpRight size={15} /></a><a href="https://www.imdb.com/name/nm11772985/" target="_blank" rel="noreferrer"><Film size={17} />IMDb<ArrowUpRight size={15} /></a><a href="https://webdev.rman.online" target="_blank" rel="noreferrer" title="WebDev"><img className="webdev-icon" src="https://cdn-icons-png.flaticon.com/512/44/44645.png" alt="" aria-hidden="true" />WebDev<ArrowUpRight size={15} /></a></div></div></section>
    </main><footer className="site-footer wrap"><a className="wordmark" href="#about"><img className="brand-logo" src={logoUrl} alt="RmaN logo" /></a><span>CREATIVE TECHNOLOGIST / ARMAN JANGMIRI</span><a href="#about">BACK TO TOP ↑</a></footer>
  </div><PrintResume printing={printing} /></>;
}
