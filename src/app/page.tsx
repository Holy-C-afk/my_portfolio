'use client';

import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState, type PointerEvent, type ReactNode } from 'react';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiBriefcase,
  FiCpu,
  FiDatabase,
  FiEye,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import {
  certifications,
  education,
  experiences,
  featuredProjects,
  otherProjects,
  skills,
  type Project,
} from './data';

const NAV = [
  { href: '#about', label: 'À propos' },
  { href: '#projets', label: 'Projets' },
  { href: '#experience', label: 'Expérience' },
  { href: '#formation', label: 'Formation' },
  { href: '#contact', label: 'Contact' },
];

const EMAIL = 'tachfineelfarouki76@gmail.com';
const GITHUB = 'https://github.com/Holy-C-afk';
const LINKEDIN = 'https://linkedin.com';

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: 'easeOut' },
} as const;

function onSpotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}

const FEATURED_ICONS = [FiCpu, FiEye, FiDatabase];

function AgentConsole() {
  return (
    <div aria-hidden className="mt-6 overflow-hidden rounded-xl border border-line bg-bg/80 font-mono text-xs leading-6 md:text-[13px]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
        <span className="ml-3 text-muted-fg">agentpm · assistant</span>
      </div>
      <div className="space-y-1 px-4 py-3">
        <p><span className="text-accent">❯</span> <span className="text-fg">decompose</span> <span className="text-[#FBBF24]">&quot;Module de facturation&quot;</span></p>
        <p className="text-muted-fg">  → découpage en tâches et sous-tâches</p>
        <p><span className="text-accent">❯</span> <span className="text-fg">estimate</span> <span className="text-muted-fg">--sprint courant</span></p>
        <p className="text-muted-fg">  → charge estimée par tâche</p>
        <p><span className="text-accent">❯</span> <span className="text-fg">report</span> <span className="text-muted-fg">--projet</span><span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent motion-reduce:animate-none" /></p>
      </div>
    </div>
  );
}

function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle?: string }) {
  return (
    <motion.div {...reveal} className="mb-12">
      <p className="flex items-center gap-3 font-mono text-sm text-accent">
        {index}
        <span className="h-px w-12 bg-gradient-to-r from-accent/60 to-transparent" aria-hidden />
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-muted-fg">{subtitle}</p>}
    </motion.div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted-fg">
      {children}
    </li>
  );
}

function FeaturedCard({ project, index, large }: { project: Project; index: number; large?: boolean }) {
  const Icon = FEATURED_ICONS[index % FEATURED_ICONS.length];
  return (
    <motion.article
      {...reveal}
      transition={{ ...reveal.transition, delay: index * 0.08 }}
      onPointerMove={onSpotlight}
      className={`spotlight group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 motion-reduce:hover:translate-y-0 md:p-8 ${large ? 'lg:row-span-2' : ''}`}
    >
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Projet phare</p>
          <h3 className={`mt-2 font-semibold tracking-tight text-fg ${large ? 'text-3xl' : 'text-2xl'}`}>{project.title}</h3>
          {project.tagline && <p className="mt-1 text-muted-fg">{project.tagline}</p>}
        </div>
        {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Code source de ${project.title} sur GitHub`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-muted-fg transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          <FiGithub className="h-5 w-5" aria-hidden />
        </a>
        )}
      </div>
      <p className="relative mt-5 leading-relaxed text-fg/90">{project.description}</p>
      {large && <AgentConsole />}
      {project.highlights && (
        <ul className="relative mt-5 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-fg">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      )}
      <ul className="relative mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>
    </motion.article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.a
      {...reveal}
      transition={{ ...reveal.transition, delay: (index % 3) * 0.06 }}
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={onSpotlight}
      className="spotlight group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-fg">{project.title}</h3>
        <FiArrowUpRight
          className="h-4 w-4 text-muted-fg transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden
        />
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-fg">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>
    </motion.a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => en.isIntersecting && setActive(en.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Aller au contenu
      </a>

      {/* Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled || menuOpen ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent via-accent-hover to-accent" />
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Navigation principale">
          <a href="#top" className="font-mono text-sm font-semibold text-fg">
            <span className="text-accent">~/</span>tachfine
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={active === n.href.slice(1) ? 'true' : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors duration-200 hover:text-fg ${
                    active === n.href.slice(1) ? 'text-fg' : 'text-muted-fg'
                  }`}
                >
                  {n.label}
                  {active === n.href.slice(1) && (
                    <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md text-fg md:hidden"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <FiX className="h-6 w-6" aria-hidden /> : <FiMenu className="h-6 w-6" aria-hidden />}
          </button>
        </nav>
        {menuOpen && (
          <ul id="mobile-menu" className="border-t border-line px-5 pb-4 md:hidden">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base text-muted-fg transition-colors hover:text-fg"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main id="main" className="relative overflow-x-hidden">
        {/* Background */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-200px] h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

        {/* Hero */}
        <section id="top" className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-5 pb-16 pt-28 md:px-8">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted-fg"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Disponible pour de nouvelles opportunités
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mt-6 text-5xl font-semibold tracking-tight text-fg md:text-7xl"
              >
                Tachfine{' '}
                <span className="bg-gradient-to-r from-fg via-accent-hover to-accent bg-clip-text text-transparent">El Farouki</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-4 font-mono text-lg text-accent md:text-xl"
              >
                Ingénieur MIAGE · Backend & IA appliquée
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-muted-fg"
              >
                Je conçois des applications web et des outils métier, des architectures backend aux agents IA et à la
                vision par ordinateur, avec une double compétence gestion et informatique.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#projets"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent px-6 font-medium text-on-accent transition-colors duration-200 hover:bg-accent-hover"
                >
                  Voir mes projets <FiArrowRight aria-hidden />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-line px-6 font-medium text-fg transition-colors duration-200 hover:border-fg/40 hover:bg-surface"
                >
                  Me contacter
                </a>
                <div className="ml-1 flex items-center gap-1">
                  {[
                    { href: GITHUB, label: 'GitHub', Icon: FiGithub },
                    { href: LINKEDIN, label: 'LinkedIn', Icon: FiLinkedin },
                    { href: `mailto:${EMAIL}`, label: 'Email', Icon: FiMail },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-fg transition-colors duration-200 hover:bg-surface hover:text-fg"
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative order-first md:order-none md:mx-0"
            >
              <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 to-transparent blur-2xl" />
              <img
                src="profile.jpg"
                alt="Portrait de Tachfine El Farouki"
                width={288}
                height={288}
                className="relative h-32 w-32 rounded-3xl md:rounded-[1.75rem] border border-line object-cover sm:h-44 sm:w-44 md:h-72 md:w-72"
              />
            </motion.div>
          </div>
          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4"
          >
            {[
              { value: `${featuredProjects.length + otherProjects.length}+`, label: 'projets réalisés' },
              { value: `${experiences.length}`, label: 'expériences pro' },
              { value: `${certifications.length}`, label: 'certifications' },
              { value: 'IA', label: 'agents & vision' },
            ].map((st) => (
              <div key={st.label} className="bg-bg/90 px-5 py-5 backdrop-blur">
                <dt className="sr-only">{st.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-fg">{st.value}</dd>
                <dd className="mt-1 text-sm text-muted-fg">{st.label}</dd>
              </div>
            ))}
          </motion.dl>
        </section>

        {/* Tech marquee */}
        <div className="relative border-y border-line bg-surface/40 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee flex w-max font-mono text-sm text-muted-fg" aria-hidden>
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 gap-10 pr-10">
                {['ASP.NET Core', 'React', 'Next.js', 'TypeScript', 'Python', 'YOLOv8', 'OpenCV', 'PostgreSQL', 'Django', 'Docker', 'Azure', 'Flutter', 'LLM / Agents'].map((t) => (
                  <span key={t} className="flex items-center gap-10 whitespace-nowrap">
                    {t}
                    <span className="h-1 w-1 rounded-full bg-accent/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="sr-only">Technologies : ASP.NET Core, React, Next.js, TypeScript, Python, YOLOv8, OpenCV, PostgreSQL, Django, Docker, Azure, Flutter, LLM et agents.</p>
        </div>

        {/* About & skills */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
          <SectionHeading index="01." title="À propos" />
          <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
            <motion.div {...reveal} className="space-y-5 text-lg leading-relaxed text-muted-fg">
              <p>
                Étudiant en dernière année du cycle ingénieur à l&apos;<span className="text-fg">EMSI</span>, option MIAGE, je
                combine les méthodes de gestion d&apos;entreprise et le développement logiciel pour livrer des solutions qui
                répondent à de vrais besoins métier.
              </p>
              <p>
                Mes derniers projets vont d&apos;un <span className="text-fg">assistant de gestion de projet piloté par un agent
                IA</span> à un <span className="text-fg">poste de contrôle qualité par vision</span> déployé en usine.
              </p>
            </motion.div>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((s, i) => (
                <motion.div
                  key={s.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (i % 2) * 0.06 }}
                  onPointerMove={onSpotlight}
                  className="spotlight relative overflow-hidden rounded-xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent/40"
                >
                  <h3 className="relative font-mono text-sm font-medium text-accent">{s.title}</h3>
                  <ul className="relative mt-3 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <Tag key={it}>{it}</Tag>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projets" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
          <SectionHeading
            index="02."
            title="Projets"
            subtitle="Une sélection de projets récents, puis d'autres réalisations disponibles sur GitHub."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <FeaturedCard key={p.title} project={p} index={i} large={i === 0} />
            ))}
          </div>
          <h3 className="mb-6 mt-16 font-mono text-sm uppercase tracking-wider text-muted-fg">Autres projets</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
          <motion.div {...reveal} className="mt-10 text-center">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium text-accent transition-colors hover:bg-surface"
            >
              Tous mes dépôts sur GitHub <FiArrowUpRight aria-hidden />
            </a>
          </motion.div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
          <SectionHeading index="03." title="Expérience" />
          <ol className="relative space-y-10 border-l border-line pl-8">
            {experiences.map((e, i) => (
              <motion.li key={e.company} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="relative">
                <span className="absolute -left-[49px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-accent">
                  <FiBriefcase className="h-4 w-4" aria-hidden />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold text-fg">
                    {e.role} <span className="text-accent">· {e.company}</span>
                  </h3>
                  <p className="font-mono text-sm text-muted-fg">{e.period}</p>
                </div>
                {"place" in e && e.place && <p className="text-sm text-muted-fg">{e.place}</p>}
                <ul className="mt-4 space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-muted-fg">
                      <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-line" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* Education & certifications */}
        <section id="formation" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
          <SectionHeading index="04." title="Formation & certifications" />
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((ed, i) => (
              <motion.div
                key={ed.school}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.06 }}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="font-mono text-sm text-accent">{ed.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-fg">{ed.degree}</h3>
                <p className="mt-1 text-sm text-muted-fg">{ed.school}</p>
                <p className="mt-4 leading-relaxed text-muted-fg">{ed.detail}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...reveal} className="mt-12">
            <h3 className="mb-5 flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-muted-fg">
              <FiAward className="h-4 w-4 text-accent" aria-hidden /> Certifications
            </h3>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((c) => (
                <li key={c.title} className="border-b border-line/60 pb-3">
                  <p className="text-sm text-fg">{c.title}</p>
                  <p className="text-xs text-muted-fg">{c.school}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 text-center md:px-16"
          >
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />
            <p className="relative font-mono text-sm text-accent">05. Contact</p>
            <h2 className="relative mt-3 text-3xl font-semibold tracking-tight text-fg md:text-5xl">Travaillons ensemble</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-muted-fg">
              Stage, poste ou projet : je réponds rapidement. Le plus simple est de m&apos;écrire par email.
            </p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent px-6 font-medium text-on-accent transition-colors duration-200 hover:bg-accent-hover"
              >
                <FiMail aria-hidden /> {EMAIL}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-line px-6 font-medium text-fg transition-colors duration-200 hover:border-fg/40 hover:bg-surface-2"
              >
                <FiLinkedin aria-hidden /> LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-line px-6 font-medium text-fg transition-colors duration-200 hover:border-fg/40 hover:bg-surface-2"
              >
                <FiGithub aria-hidden /> GitHub
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted-fg md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Tachfine El Farouki</p>
          <p className="font-mono">Next.js · Tailwind CSS · Framer Motion</p>
        </div>
      </footer>
    </MotionConfig>
  );
}
