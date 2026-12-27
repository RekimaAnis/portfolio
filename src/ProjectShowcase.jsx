import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Maximize2, X } from 'lucide-react'
import { dacProjects } from './dac'
import { projectCases } from './project-cases'
import { domain, english, github, t } from './profiles'
import { additions, evidence, translateCase } from './evidence'

const projects = [...projectCases.map(project => {
  const [challenge, flow] = evidence[project.id]
  return { ...(english ? translateCase(project) : project), challenge, flows: [flow] }
}), ...dacProjects, ...additions]
export const featured = domain.projects.map(id => projects.find(project => project.id === id))
const selection = t('Sélection', 'Featured')
const all = t('Tous les projets', 'All projects')
const categories = [selection, all, ...new Set(projects.map(project => project.category))]

const archive = [
  [t('Gestion de groupes étudiants', 'Student group management'), 'todo_list', 'Express · MongoDB'],
  [t('Jeu de plateau en équipe', 'Team board game project'), 'zombie', 'Java · UML · JUnit'],
  [t('Comparateur météo', 'Weather comparison'), 'meteo', 'React'],
  ['Paint', 'Paint', 'Python'],
  ['Retro Mario', 'retro-mario', 'Unity · C#'],
  ['Greedy', 'greedy', 'JavaScript'],
]

function ProjectGallery({ project }) {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const imageCount = project.slides.length
  const slide = project.slides[active]
  const alt = `${project.name} · ${slide.label || t('Aperçu', 'Preview') + ' ' + (active + 1)}`

  useEffect(() => {
    if (!expanded) return
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      openerRef.current?.focus({ preventScroll: true })
    }
  }, [expanded])

  function changeImage(direction) {
    setActive((index) => (index + direction + imageCount) % imageCount)
  }

  return (
    <div className={`caseGallery ${project.id === 'my-ufc' ? 'caseGalleryMobile' : ''}`}>
      {slide.label && (
        <div className="galleryStep">
          <select
            aria-label={`${t('Étape du projet', 'Project step')} ${project.name}`}
            value={active}
            onChange={event => setActive(Number(event.target.value))}
          >
            {project.slides.map((step, index) => (
              <option value={index} key={step.src}>{index + 1}. {step.label}</option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" size={18} />
        </div>
      )}
      <button
        className="caseImageButton"
        type="button"
        ref={openerRef}
        onClick={() => setExpanded(true)}
        aria-label={`${t('Agrandir l’aperçu de', 'Expand preview of')} ${project.name}`}
      >
        <img src={slide.src} alt={alt} loading="lazy" />
        <span className="imageExpand"><Maximize2 aria-hidden="true" size={17} /> {!slide.caption && t('Agrandir', 'Expand')}</span>
      </button>
      <div className="galleryToolbar">
        <span>{t('Aperçu', 'Preview')} {active + 1} / {imageCount}</span>
        {imageCount > 1 && <div className="galleryArrows">
          <button type="button" onClick={() => changeImage(-1)} aria-label={`${t('Aperçu précédent de', 'Previous preview of')} ${project.name}`}><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => changeImage(1)} aria-label={`${t('Aperçu suivant de', 'Next preview of')} ${project.name}`}><ArrowRight size={18} /></button>
        </div>}
      </div>
      {slide.caption && <p className="galleryCaption" aria-live="polite">{slide.caption}</p>}
      <dialog
        className="imageDialog"
        ref={dialogRef}
        aria-label={`${t('Galerie', 'Gallery')} ${project.name}`}
        onClose={() => setExpanded(false)}
        onClick={(event) => { if (event.target === event.currentTarget) setExpanded(false) }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' && imageCount > 1) changeImage(-1)
          if (event.key === 'ArrowRight' && imageCount > 1) changeImage(1)
        }}
      >
        <div className="dialogHeader">
          <span>{project.name} <span className="dialogCount">{active + 1} / {imageCount}</span></span>
          <button type="button" onClick={() => setExpanded(false)} aria-label={t('Fermer la galerie', 'Close gallery')} title={t('Fermer', 'Close')}><X size={22} /></button>
        </div>
        {expanded && <img src={slide.src} alt={alt} />}
        {slide.caption && <p className="galleryCaption" aria-live="polite">{slide.caption}</p>}
        {imageCount > 1 && <div className="dialogNavigation">
          <button type="button" onClick={() => changeImage(-1)} aria-label={t('Image précédente', 'Previous image')} title={t('Image précédente', 'Previous image')}><ArrowLeft size={22} /></button>
          {slide.caption && <a href={slide.src} target="_blank" rel="noreferrer">{t('Taille réelle', 'Full size')} ↗</a>}
          <button type="button" onClick={() => changeImage(1)} aria-label={t('Image suivante', 'Next image')} title={t('Image suivante', 'Next image')}><ArrowRight size={22} /></button>
        </div>}
      </dialog>
    </div>
  )
}

function ComparisonChart({ chart }) {
  const max = Math.max(...chart.rows.map(([, count]) => count))
  return (
    <figure className="comparison">
      <figcaption>{chart.title}</figcaption>
      {chart.rows.map(([mode, count]) => (
        <div key={mode}>
          <span>{mode}</span>
          <span aria-hidden="true"><i style={{ width: `${100 * count / max}%` }} /></span>
          <strong>{count}</strong>
        </div>
      ))}
    </figure>
  )
}

function Project({ project }) {
  return (
    <article className={`caseStudy accent-${project.accent || 'cyan'}`} id={`projet-${project.id}`}>
      <div className="caseOverview">
        <span className="caseCategory">{project.category}</span>
        <h3>{project.name}</h3>
        <p className="caseType">{project.type}</p>
        <p className="caseSummary">{project.summary}</p>
        <div className="projectTags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.source && (
          <div className="projectSources">
            <a className="source" href={project.source} target="_blank" rel="noreferrer">
              {project.sourceLabel || t('Voir le code sur GitHub', 'View code on GitHub')} ↗
            </a>
            {project.related && <a className="source" href={project.related.href} target="_blank" rel="noreferrer">{project.related.label} ↗</a>}
          </div>
        )}
      </div>
      <div className="casePresentation">
        {project.slides && <ProjectGallery project={project} />}
        <details className="caseDetails" open={!project.slides}>
          <summary>{t('Défi technique et fonctionnement', 'Technical challenge and design')} <ChevronDown aria-hidden="true" size={19} /></summary>
          <div className="caseDetailsBody">
            <p>{project.challenge}</p>
            {project.chart && <ComparisonChart chart={project.chart} />}
            {project.flows?.map(flow => <div key={flow[0]} className="flow">
              {flow.map(step => <span key={step}>{step}</span>)}
            </div>)}
            {project.features && <>
              <h4>Le besoin</h4><p>{project.objective}</p>
              <h4>Fonctionnalités</h4>
              <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <h4>Architecture technique</h4><p>{project.engineering}</p>
            </>}
            {project.note && <p className="caseNote">{project.note}</p>}
          </div>
        </details>
      </div>
    </article>
  )
}

export default function ProjectShowcase() {
  const [category, setCategory] = useState(location.hash.startsWith('#projet-') ? all : selection)
  const visible = category === selection ? featured : projects.filter(p => category === all || p.category === category)
  return (
    <section className="section caseSection" id="realisations" aria-labelledby="cases-title">
      <div className="caseHeading">
        <div>
          <p className="caseEyebrow">{domain.name}</p>
          <h2 id="cases-title">{t('Mes réalisations', 'Selected work')}</h2>
        </div>
        <p>{domain.skills.join(' · ')}</p>
      </div>
      <div className="caseFilters" role="group" aria-label={t('Filtrer les projets', 'Filter projects')}>
        {categories.map(item => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <p className="caseCount" role="status">{visible.length} {t('projet', 'project')}{visible.length > 1 ? 's' : ''}</p>
      {visible.map(project => <Project key={project.id} project={project} />)}
      {category === all && (
        <details className="caseDetails">
          <summary>{t('Archives GitHub', 'GitHub archive')} <ChevronDown size={19} /></summary>
          <div className="archiveLinks">
            {archive.map(([name, slug, stack]) => (
              <a key={slug} href={github + '/' + slug} target="_blank" rel="noreferrer">
                {name} ↗ <span>{stack}</span>
              </a>
            ))}
          </div>
        </details>
      )}
      <div className="moreProjects">
        <button className="button buttonGhost" onClick={() => {
          setCategory(category === all ? selection : all)
          document.querySelector('.caseFilters button').focus({ preventScroll: true })
          document.getElementById('realisations').scrollIntoView()
        }}>{category === all ? t('Retour à la sélection', 'Back to featured') : t('Voir tous mes projets', 'See all projects')}</button>
        <a href={github}>{t('Autres dépôts GitHub', 'More on GitHub')} ↗</a>
      </div>
    </section>
  )
}
