import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';

const projects = [
  {
    name: 'ON THE WAY',
    category: 'Academic platform',
    status: 'In development',
    image: 'assets/images/projects/on-the-way.png',
    imageSet: 'assets/images/projects/on-the-way-480.webp 480w, assets/images/projects/on-the-way-800.webp 800w, assets/images/projects/on-the-way-1200.webp 1200w',
    alt: 'ON THE WAY academic platform interface',
    description: 'An academic management platform concept to help students organize their studies, manage learning activities and stay connected with their community.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML & CSS'],
    feature: true
  },
  {
    name: 'GadgetX',
    category: 'E-commerce concept',
    status: 'In development',
    image: 'assets/images/projects/gadgetx.png',
    imageSet: 'assets/images/projects/gadgetx-480.webp 480w, assets/images/projects/gadgetx-800.webp 800w, assets/images/projects/gadgetx-1200.webp 1200w',
    alt: 'GadgetX technology retail and repair website concept',
    description: 'A technology retail and repair platform concept bringing gadgets, accessories and mobile repair services into one experience.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML & CSS']
  },
  {
    name: 'Personal Portfolio',
    category: 'Personal website',
    status: 'Live',
    image: 'assets/images/projects/personal-portfolio.png',
    imageSet: 'assets/images/projects/personal-portfolio-480.webp 480w, assets/images/projects/personal-portfolio-800.webp 800w, assets/images/projects/personal-portfolio-1200.webp 1200w',
    alt: 'Personal portfolio website preview',
    description: 'A portfolio site bringing together my development projects, skills and professional profile.',
    tags: ['PHP', 'JavaScript', 'HTML & CSS'],
    links: [
      { label: 'View live site', href: 'https://lukmanweb.great-site.net/' },
      { label: 'View GitHub', href: 'https://github.com/lukmanhussenone-web' }
    ]
  }
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lukman-hussen-434b87455/' },
  { label: 'GitHub', href: 'https://github.com/lukmanhussenone-web' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61551486815876' }
];

const navigation = [
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Work', href: '#work', section: 'work' },
  { label: 'What I do', href: '#capabilities', section: 'capabilities' },
  { label: 'Background', href: '#background', section: 'background' }
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Lukman Hussen, home">
      <img className="brand-logo" src="assets/images/lukman-logo.png" alt="Lukman Hussen — Web Developer" width="350" height="104" />
    </a>
  );
}

function SectionMarker({ number, children, count }) {
  return (
    <div className="section-marker">
      <span>{number}</span><span>{children}</span>
      {count && <span className="marker-count">{count}</span>}
    </div>
  );
}

function Reveal({ as = 'div', children, className, delay = 0, liftOnHover = false }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ type: 'spring', stiffness: 78, damping: 21, delay }}
      whileHover={liftOnHover && !reduceMotion ? { y: -4 } : undefined}
    >
      {children}
    </Component>
  );
}

function MotionLink({ children, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.a
      {...props}
      whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 23 }}
    >
      {children}
    </motion.a>
  );
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const statusClass = project.status === 'Live' ? 'project-status project-status-live' : 'project-status';
  return (
    <motion.article
      className={`project-card${project.feature ? ' project-card-feature' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ type: 'spring', stiffness: 76, damping: 20, delay: index * 0.075 }}
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.008 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
    >
      <div className="project-media">
        <motion.picture whileHover={reduceMotion ? undefined : { scale: 1.045 }} transition={{ type: 'spring', stiffness: 140, damping: 24 }}>
          <source type="image/webp" srcSet={project.imageSet} sizes={project.feature ? '(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 620px' : '(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 560px'} />
          <img src={project.image} alt={project.alt} width="1200" height="675" loading="lazy" decoding="async" />
        </motion.picture>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span>{String(index + 1).padStart(2, '0')} / {project.category}</span>
          <span className={statusClass}><i aria-hidden="true" />{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tags" aria-label="Technologies">
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
        {project.links && (
          <div className="project-links">
            {project.links.map(link => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function ContactForm({ csrfToken, formStatus }) {
  const reduceMotion = useReducedMotion();
  return (
    <form className="contact-form" method="post" action="#contact">
      <input type="hidden" name="form_action" value="contact" />
      <input type="hidden" name="csrf_token" value={csrfToken} />
      <div className="hp-field" aria-hidden="true"><label>Website<input name="website" tabIndex="-1" autoComplete="off" /></label></div>
      <p className="form-topline">Send a message <span>Fields marked * are required</span></p>
      <div className="form-row"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" required maxLength="100" autoComplete="name" placeholder="Your name" /></div>
      <div className="form-row"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" required maxLength="254" autoComplete="email" placeholder="you@example.com" /></div>
      <div className="form-row"><label htmlFor="contact-subject">Subject *</label><input id="contact-subject" name="subject" required maxLength="150" placeholder="A little context" /></div>
      <div className="form-row form-row-message"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" name="message" required maxLength="5000" rows="4" placeholder="Tell me what you have in mind..." /></div>
      <motion.button className="button button-primary send-button" type="submit" whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} transition={{ type: 'spring', stiffness: 320, damping: 23 }}>Send your message <span aria-hidden="true">↗</span></motion.button>
      {formStatus && (
        <p className={`form-status ${formStatus === 'success' ? 'success' : 'error'}`} role="status" aria-live="polite">
          {formStatus === 'success' ? 'Thanks — your message has been received.' : formStatus === 'unconfigured' ? 'Message sending is not configured yet. Please use LinkedIn to get in touch.' : 'We couldn’t send that message. Please try again or contact me on LinkedIn.'}
        </p>
      )}
    </form>
  );
}

function Portfolio({ csrfToken, formStatus, mailConfigured }) {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const sections = ['home', ...navigation.map(item => item.section), 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-30% 0px -58% 0px', threshold: [0, 0.15, 0.4] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return undefined;
    const handleKeyDown = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const entrance = (delay = 0) => reduceMotion ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { type: 'spring', stiffness: 84, damping: 20, delay } };

  return (
    <>
      {!reduceMotion && <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />}
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-wrap">
          <Brand />
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(open => !open)}>
            <span /><span /><span />
          </button>
          <nav className={`primary-nav${menuOpen ? ' open' : ''}`} id="primary-nav" aria-label="Primary navigation">
            {navigation.map(item => (
              <a key={item.section} href={item.href} className={activeSection === item.section ? 'active' : ''} aria-current={activeSection === item.section ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
                {item.label}
                {activeSection === item.section && !reduceMotion && <motion.span className="nav-active-indicator" layoutId="nav-active-indicator" transition={{ type: 'spring', stiffness: 420, damping: 34 }} aria-hidden="true" />}
              </a>
            ))}
            <MotionLink href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let’s talk <span aria-hidden="true">↗</span></MotionLink>
          </nav>
        </div>
      </header>
      <button className="menu-backdrop" type="button" tabIndex={menuOpen ? 0 : -1} aria-label="Close navigation" onClick={() => setMenuOpen(false)} />

      <main id="main">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-layout">
            <div className="hero-type">
              <motion.p className="eyebrow hero-eyebrow" {...entrance(0)}><span className="availability-dot" aria-hidden="true" />Open to project enquiries</motion.p>
              <motion.p className="hero-intro" {...entrance(0.05)}>Hi, I’m Lukman Hussen.</motion.p>
              <motion.h1 id="hero-title" {...entrance(0.1)}>I build <span>useful web experiences.</span></motion.h1>
              <motion.p className="hero-statement" {...entrance(0.16)}>PHP &amp; Laravel developer creating responsive websites and practical web applications for real-world workflows.</motion.p>
              <motion.div className="hero-links" {...entrance(0.22)}>
                <MotionLink className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></MotionLink>
                <MotionLink className="button button-quiet" href="#contact">Let’s talk <span aria-hidden="true">↗</span></MotionLink>
              </motion.div>
              <Reveal className="hero-stack" delay={0.1}>
                <span>PHP</span><span>Laravel</span><span>MySQL</span><span>JavaScript</span>
              </Reveal>
            </div>
            <motion.figure className="hero-portrait" {...entrance(0.15)}>
              <div className="portrait-frame">
                <picture>
                  <source type="image/webp" srcSet="assets/images/profile-480.webp 480w, assets/images/profile-800.webp 800w, assets/images/profile-1200.webp 1200w" sizes="(max-width: 640px) 82vw, (max-width: 1000px) 42vw, 440px" />
                  <img src="assets/images/profile.jpg" alt="Portrait of Lukman Hussen" width="800" height="1200" fetchPriority="high" decoding="async" />
                </picture>
                <span className="portrait-index">DEVELOPER / SYLHET</span>
              </div>
              <figcaption><span>Building thoughtful digital tools</span><span>Sylhet, Bangladesh</span></figcaption>
            </motion.figure>
          </div>
          <div className="hero-foot"><span>Web applications for people and businesses</span><a href="#about">Scroll to learn more <span aria-hidden="true">↓</span></a></div>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <SectionMarker number="01">About me</SectionMarker>
          <div className="about-layout">
            <Reveal className="about-heading"><p className="eyebrow">A little about my approach</p><h2 id="about-title">Clear ideas.<br /><span>Useful software.</span></h2></Reveal>
            <Reveal className="about-copy" delay={0.08}>
              <p className="about-lead">I’m a web developer from Sylhet, Bangladesh, focused on building clean, practical experiences for the web.</p>
              <p>I work across the front end and back end, using PHP, Laravel and MySQL to turn everyday needs into responsive websites and database-driven applications.</p>
              <p>I’m also pursuing undergraduate studies in Economics, which keeps me curious about how people, systems and decisions connect.</p>
              <a className="text-link" href="#contact">Have a project in mind? <span aria-hidden="true">↗</span></a>
            </Reveal>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-wrap">
            <SectionMarker number="02" count="03 projects">Selected work</SectionMarker>
            <Reveal className="section-heading work-heading">
              <div><p className="eyebrow">A few things I’ve been building</p><h2 id="work-title">Projects with a purpose<span className="accent-dot">.</span></h2></div>
              <p>Personal projects exploring useful products, straightforward interfaces and the details behind them.</p>
            </Reveal>
            <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
          </div>
        </section>

        <section className="capabilities-section section-wrap" id="capabilities" aria-labelledby="capabilities-title">
          <SectionMarker number="03">What I do</SectionMarker>
          <Reveal className="section-heading capabilities-heading">
            <div><p className="eyebrow">From interface to database</p><h2 id="capabilities-title">My focus<span className="accent-dot">.</span></h2></div>
            <p>I bring front-end craft and back-end structure together to make web products easier to use and maintain.</p>
          </Reveal>
          <div className="capability-grid">
            {[
              ['01', 'Responsive websites', 'Clear, accessible interfaces that adapt naturally across desktop, tablet and mobile.'],
              ['02', 'Management systems', 'Database-backed tools that organize information and support everyday workflows.'],
              ['03', 'Admin dashboards', 'Purposeful views for managing content, records and operational tasks.']
            ].map(([number, title, description], index) => (
              <Reveal key={number} as="article" className="capability-card" delay={index * 0.06} liftOnHover>
                <span className="capability-number">{number}</span><h3>{title}</h3><p>{description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="technology-row"><span className="eyebrow">Tools I work with</span><div className="technology-list">{['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'MySQL'].map(technology => <span key={technology}>{technology}</span>)}</div></Reveal>
        </section>

        <section className="background-section" id="background" aria-labelledby="background-title">
          <div className="section-wrap">
            <SectionMarker number="04">Background</SectionMarker>
            <div className="background-layout">
              <Reveal className="background-heading"><p className="eyebrow">Learning and building</p><h2 id="background-title">Always<br /><span>in progress.</span></h2></Reveal>
              <div className="background-list">
                {[
                  ['01', 'Education', 'B.S.S. Honours in Economics', 'Undergraduate studies'],
                  ['02', 'Development', 'Web application development', 'PHP · Laravel · MySQL · JavaScript'],
                  ['03', 'Location', 'Sylhet, Bangladesh', 'Web developer based in Sylhet']
                ].map(([number, label, title, detail], index) => (
                  <Reveal key={number} as="article" className="background-item" delay={index * 0.05}>
                    <span className="background-index">{number}</span><div><p className="eyebrow">{label}</p><h3>{title}</h3><p>{detail}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap">
            <SectionMarker number="05">Get in touch</SectionMarker>
            <div className="contact-layout">
              <Reveal className="contact-copy">
                <p className="eyebrow">Have a project in mind?</p><h2 id="contact-title">Let’s build something <span>useful.</span></h2>
                <p>I’m interested in practical web projects and thoughtful collaborations. Reach out and tell me what you’re working on.</p>
                <div className="contact-location"><span className="availability-dot" aria-hidden="true" />Sylhet, Bangladesh</div>
                <div className="contact-social">{socialLinks.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div>
              </Reveal>
              {mailConfigured ? (
                <Reveal className="contact-form-wrap" delay={0.08}><ContactForm csrfToken={csrfToken} formStatus={formStatus} /></Reveal>
              ) : (
                <Reveal className="contact-form contact-form-note" delay={0.08}>
                  <p className="eyebrow">Direct contact</p><h3>Say hello on LinkedIn</h3><p>The website message form is being set up. LinkedIn is the best way to reach me for now.</p>
                  <MotionLink className="button button-primary" href="https://www.linkedin.com/in/lukman-hussen-434b87455/" target="_blank" rel="noopener noreferrer">Message me on LinkedIn <span aria-hidden="true">↗</span></MotionLink>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Reveal className="section-wrap footer-cta">
          <div><p className="eyebrow">Have a project in mind?</p><h2>Let’s build something useful.</h2></div>
          <MotionLink className="button button-primary" href="#contact">Start a conversation <span aria-hidden="true">↗</span></MotionLink>
        </Reveal>
        <div className="section-wrap footer-inner">
          <Brand />
          <p className="footer-tagline">Thoughtful web experiences, built from Sylhet, Bangladesh.</p>
          <div className="footer-social" aria-label="Social profiles">
            <a href="https://github.com/lukmanhussenone-web" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/lukman-hussen-434b87455/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <a className="back-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
          <small className="copyright">© {new Date().getFullYear()} Lukman Hussen</small>
        </div>
      </footer>
    </>
  );
}

export default Portfolio;
