import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, ChevronDown, Copy, Download, Eye, Mail, MapPin, Menu, X } from 'lucide-react'
import './styles.css'
import ProjectShowcase, { featured } from './ProjectShowcase'
import { contract, contracts, domain, domains, english, cvName, email, github, intro, linkedin, mailto, profileUrl, t, title } from './profiles'

document.title = title
document.documentElement.lang = english ? 'en' : 'fr'
document.querySelector('meta[name=description]').content = [title, contract.dates, intro].join('. ')

const cvUrl = './cv/' + cvName
const master = t('Master Informatique', 'MSc in Computer Science')
const university = t('Université de Lille', 'University of Lille')
const speciality = t('Cloud & Cybersécurité', 'Cloud & Cybersecurity')
const mobility = t('Permis B · Véhiculé', 'Driving licence · Own car')
const languages = t('Français natif · Anglais B2 · Allemand B1 · Arabe A2', 'Native French · English B2 · German B1 · Arabic A2')

const education = [
  {
    period: t('Depuis sept. 2025', 'Since Sep 2025'),
    title: master,
    subtitle: university,
    detail: speciality + t(' · Fin prévue en septembre 2028', ' · Expected graduation in September 2028'),
  },
  {
    period: '2022 — 2025',
    title: t('Licence Informatique', 'BSc in Computer Science'),
    subtitle: university,
    detail: t('Génie logiciel, réseaux, programmation système et apprentissage automatique.', 'Software engineering, networks, systems programming and machine learning.'),
  },
]
const experience = [
  {
    period: t('Janv. 2025 — juil. 2026', 'Jan 2025 — Jul 2026'),
    title: t('Étudiant tuteur', 'Student tutor'),
    subtitle: university,
    detail: t('Préparation des séances, accompagnement des étudiants et transmission de méthodes de travail.', 'Prepared tutoring sessions and helped students develop study skills.'),
  },
  {
    period: t('Juil. 2022 — août 2023', 'Jul 2022 — Aug 2023'),
    title: t('Équipier support', 'Support team member'),
    subtitle: 'Chronopost',
    detail: t('Accueil, suivi des demandes, saisie informatique, gestion du SAV et des stocks.', 'Customer support, data entry, after-sales service and stock management.'),
  },
]

function ProfilePicker() {
  const dialog = useRef(null)
  const [status, setStatus] = useState('')
  const url = new URL(profileUrl(), location.href).href
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return (
    <>
      <button className="profileToggle" onClick={() => { setStatus(''); dialog.current.showModal() }}>
        {t('Profils', 'Profiles')} <ChevronDown size={16} />
      </button>
      <dialog className="picker" ref={dialog} aria-labelledby="picker-title" onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}>
        <div>
          <div className="pickerHead">
            <h2 id="picker-title">{t('Choisir un profil', 'Choose a profile')}</h2>
            <button onClick={() => dialog.current.close()} aria-label={t('Fermer', 'Close')}><X /></button>
          </div>
          <div className="profileGrid">
            {Object.entries(contracts).map(([mode, item]) => (
              <div key={mode}>
                <h3>{item.name}</h3>
                {Object.entries(domains).map(([field, option]) => (
                  <a key={field} href={profileUrl(mode, field)} aria-current={item === contract && option === domain ? 'page' : undefined}>
                    {option.name}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="pickerShare">
            <span>{contract.name} · {domain.name}</span>
            <button onClick={copy} aria-live="polite"><Copy size={16} />
              {status === 'copied' ? t('Lien copié', 'Link copied') : t('Copier le lien', 'Copy link')}
            </button>
          </div>
          {status === 'manual' && <input readOnly aria-label={t('Lien à copier', 'Link to copy')} value={url} onFocus={e => e.target.select()} />}
        </div>
      </dialog>
    </>
  )
}

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2.2} />
    </a>
  )
}

function Timeline({ title, items }) {
  return (
    <div className="timelineColumn">
      <div className="timelineHeading">
        <BriefcaseBusiness aria-hidden="true" size={19} />
        <h3>{title}</h3>
      </div>
      <div className="timeline">
        {items.map((item) => (
          <article className="timelineItem" key={`${item.title}-${item.period}`}>
            <p className="period">{item.period}</p>
            <h4>{item.title}</h4>
            <p className="timelineSubtitle">{item.subtitle}</p>
            <p className="timelineDetail">{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const menuToggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    function closeOutside(event) {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  useEffect(() => {
    function followAnchor() {
      const id = location.hash.slice(1)
      const aliases = { projets: 'realisations', collaborer: 'contact', expertise: 'realisations' }
      document.getElementById(Object.hasOwn(aliases, id) ? aliases[id] : id)?.scrollIntoView({ behavior: 'instant' })
    }
    if (location.hash) {
      followAnchor()
      document.fonts.ready.then(followAnchor)
    }
    window.addEventListener('hashchange', followAnchor)
    return () => window.removeEventListener('hashchange', followAnchor)
  }, [])

  return (
    <main>
      <nav className="nav" aria-label={t('Navigation principale', 'Main navigation')} ref={navRef}>
        <a className="brand" href="#accueil"><span className="brandName">Anis Rekima</span></a>
        <div className={`navLinks${menuOpen ? ' isOpen' : ''}`} id="main-navigation" onClick={() => setMenuOpen(false)}>
          <a href="#realisations">{t('Réalisations', 'Projects')}</a>
          <a href="#profil">{t('À propos', 'About')}</a>
          <a href="#parcours">{t('Parcours', 'Experience')}</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="navTools" onClick={() => setMenuOpen(false)}>
          <a href={profileUrl(undefined, undefined, !english)} hrefLang={t('en', 'fr')} aria-label={t('English', 'Français')}>{t('EN', 'FR')}</a>
          <ProfilePicker />
        </div>
        <button className="navToggle" ref={menuToggleRef} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label="Menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <section className="hero" id="accueil">
        <img className="heroBackground" src="./hero-portfolio.webp" alt="" width="1717" height="916" fetchPriority="high" />
        <div className="heroInner">
          <p className="availability"><strong>{contract.heading}</strong> {contract.dates}</p>
          <h1>Anis Rekima</h1>
          <p className="heroRole">{domain.name}</p>
          <p className="heroIntro">{t('Étudiant en master Informatique à Lille, parcours Cloud et Cybersécurité.', 'Computer science master’s student in Lille, specialising in cloud and cybersecurity.')} {intro}</p>
          <div className="heroActions">
            <a className="button buttonPrimary" href="#realisations">{t('Voir mes projets', 'View projects')} <ArrowDown size={17} /></a>
            <a className="heroContactLink" href={mailto}>{contract.action} <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="heroFooter">
          <div className="heroCvLinks">
            <a href={cvUrl} target="_blank" rel="noreferrer"><Eye size={16} /> {t('Voir mon CV', 'View CV')}</a>
            <a href={cvUrl} download><Download size={16} /> {t('Télécharger le PDF', 'Download PDF')}</a>
          </div>
          <div className="heroMeta">
            <span><MapPin size={16} /> Lille, France</span>
            <ExternalLink href={github}>GitHub</ExternalLink>
            <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
          </div>
        </div>
      </section>
      <ProjectShowcase />
      <section className="section introSection" id="profil">
        <div className="introLayout">
          <figure className="profilePortrait"><img src="./portrait-anis-rekima.webp" alt="Anis Rekima" width="320" height="400" loading="lazy" /></figure>
          <div className="introCopy">
            <p className="sectionLabel">{t('À propos', 'About me')}</p>
            <h2>{master}<br />{speciality}</h2>
            <p>{t('À l’Université de Lille, j’étudie le déploiement d’infrastructures cloud, les réseaux et la sécurité des systèmes. Le tutorat m’a appris à expliquer mes choix techniques et à adapter mes explications à mon interlocuteur.', 'At the University of Lille, I study cloud deployment, networks and systems security. Tutoring taught me to explain my technical decisions to different audiences.')}</p>
            <p>{domain.background}</p>
            <div className="profileFacts"><span>{mobility}</span><span>{languages}</span></div>
          </div>
        </div>
      </section>
      <section className="section journeySection" id="parcours">
        <h2 className="sectionLabel">{t('Parcours', 'Background')}</h2>
        <div className="journeyGrid">
          <Timeline title={t('Formation', 'Education')} items={education} />
          <Timeline title={t('Expérience', 'Experience')} items={experience} />
        </div>
      </section>
      <section className="contact" id="contact">
        <div className="contactInner">
          <div>
            <p className="contactEyebrow">{contract.dates}</p>
            <h2>{contract.action}</h2>
          </div>
          <div className="contactCopy">
            <p>{contract.contact}</p>
            <div className="contactActions">
              <a className="button buttonLight" href={mailto}><Mail size={18} /> {email}</a>
              <ExternalLink className="contactGithub" href={linkedin}>LinkedIn</ExternalLink>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <span>© 2026 Anis Rekima</span>
        <a href="#accueil">{t('Retour en haut', 'Back to top')} <ArrowUpRight size={15} /></a>
      </footer>
    </main>
  )
}

function Resume() {
  const portfolio = 'https://rekimaanis.github.io/portfolio/' + profileUrl()
  return (
    <main className="resume" data-file={cvName}>
      <header>
        <h1>Anis Rekima</h1>
        <h2>{contract.name} · {domain.name}</h2>
        <strong>{contract.dates}</strong>
        <p>Lille · {mobility} · <a href={mailto}>{email}</a> · +33 7 69 85 77 45</p>
        <p><a href={portfolio}>rekimaanis.github.io/portfolio</a> · <a href={linkedin}>LinkedIn</a> · <a href={github}>GitHub</a></p>
      </header>
      <p>{intro}</p>
      <h3>{t('Compétences techniques', 'Technical skills')}</h3>
      <p>{domain.skills.join(' · ')}</p>
      <p>{domain.background}</p>
      <h3>{t('Projets sélectionnés', 'Selected projects')}</h3>
      {featured.map(project => (
        <article key={project.id}>
          <h4><a href={project.source || portfolio + '#projet-' + project.id}>{project.name}</a> · {project.type}</h4>
          <p>{project.challenge}</p>
          <small>{project.tags.join(' · ')}</small>
        </article>
      ))}
      <h3>{t('Formation', 'Education')}</h3>
      {education.map(item => <article key={item.title}><b>{item.title}</b> · {item.subtitle} · {item.period}<p>{item.detail}</p></article>)}
      <h3>{t('Expérience professionnelle', 'Work experience')}</h3>
      {experience.map(item => <article key={item.title}><b>{item.title}</b> · {item.subtitle} · {item.period}<p>{item.detail}</p></article>)}
      <h3>{t('Langues', 'Languages')}</h3>
      <p>{languages}</p>
    </main>
  )
}

const previewCV = import.meta.env.DEV && new URLSearchParams(location.search).has('cv')
createRoot(document.getElementById('root')).render(previewCV ? <Resume /> : <App />)
