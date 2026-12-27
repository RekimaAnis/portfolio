import React from 'react'
import { featured } from './ProjectShowcase'
import { cvName, domain, email, english, github, linkedin, mailto, profileUrl, t } from './profiles'
import { missionTitle, profile, projectCopy, subtitle, summary } from './resume-content'
import portrait from './resume-portrait.png'
import '../scripts/resume.css'

const portfolio = 'https://rekimaanis.github.io/portfolio/' + profileUrl()
const phone = english ? '+33 7 69 85 77 45' : '07 69 85 77 45'
const languages = [
  t('Français · Langue maternelle', 'French · Native'),
  t('Anglais · B2', 'English · B2'),
  t('Allemand · B1', 'German · B1'),
  t('Arabe · A2', 'Arabic · A2'),
]

function Project({ project }) {
  const { type, description, stack, note } = projectCopy[project.id]
  return (
    <article className="cvProject">
      <h4>
        <a href={project.source || portfolio + '#projet-' + project.id}>{project.name}</a>
        <span> | {type || project.type}</span>
      </h4>
      <p className="cvDescription">{description}</p>
      <p className="cvStack">{stack || project.tags.join(' · ')}</p>
      <p className="cvNote">{note}</p>
    </article>
  )
}

export default function Resume({ education, experience, mobility, speciality }) {
  return (
    <main className="resume" data-file={cvName}>
      <header>
        <img src={portrait} alt="Anis Rekima" />
        <h1>Anis REKIMA</h1>
        <h2>{domain.name}</h2>
        <p className="cvSubtitle">{subtitle}</p>
        <p className="cvLocation">Lille · {mobility}</p>
        <p className="cvContact"><a href={mailto}>{email}</a> · <a href="tel:+33769857745">{phone}</a></p>
        <p><a href={portfolio}>rekimaanis.github.io/portfolio</a> · <a href={github}>GitHub</a></p>
        <p><a href={linkedin}>{linkedin.replace('https://www.', '')}</a></p>
      </header>

      <p className="cvSummary">{summary}</p>
      <section className="cvMissions">
        <h3>{missionTitle}</h3>
        {profile.missions.map(line => <p key={line}>{line}</p>)}
      </section>

      <div className="cvColumns">
        <div className="cvSidebar">
          <section className="cvSkills">
            <h3>{t('Compétences', 'Skills')}</h3>
            {profile.skills.map(([heading, ...lines]) => (
              <article key={heading}>
                <h4>{heading}</h4>
                {lines.map(line => <p key={line}>{line}</p>)}
              </article>
            ))}
          </section>
          <section>
            <h3>{t('Formation', 'Education')}</h3>
            <article>
              <h4>{education[0].title}</h4>
              <p>{speciality}</p>
              <p>{education[0].subtitle} · {education[0].period}</p>
              <p>{t('Fin prévue en septembre 2028', 'Expected graduation in Sep 2028')}</p>
            </article>
            <article>
              <h4>{education[1].title}</h4>
              <p>{education[1].subtitle} · {education[1].period.replace(' — ', '–')}</p>
            </article>
          </section>
          <section>
            <h3>{t('Langues', 'Languages')}</h3>
            {languages.map(line => <p key={line}>{line}</p>)}
          </section>
        </div>

        <div>
          <section className="cvProjects">
            <h3>{t('Projets du portfolio', 'Portfolio projects')}</h3>
            {featured.map(project => <Project key={project.id} project={project} />)}
          </section>
          <section className="cvExperience">
            <h3>{t('Expériences professionnelles', 'Work experience')}</h3>
            {experience.map(item => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p className="cvStack">{item.subtitle} · {item.period.replace(' — ', '–')}</p>
                <p>{item.detail}</p>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  )
}
