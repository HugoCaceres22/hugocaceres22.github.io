import React from 'react';

export function PortfolioIntro() {
  return (
    <div className="intro-scroll">
      <div className="intro-scene">
        <div className="intro-grid" aria-hidden="true" />
        <div className="intro-art" aria-hidden="true">
          <div className="circuit-orbit circuit-orbit-outer" />
          <div className="circuit-orbit circuit-orbit-inner" />
          <div className="circuit-turn">
            <div className="circuit-stack">
              <div className="circuit-board circuit-board-base" />
              <div className="circuit-board circuit-board-middle" />
              <div className="circuit-board circuit-board-face">
                <i className="circuit-trace trace-top" />
                <i className="circuit-trace trace-bottom" />
                <span className="circuit-signature">HC</span>
                <i className="circuit-pin pin-one" />
                <i className="circuit-pin pin-two" />
                <i className="circuit-pin pin-three" />
                <i className="circuit-pin pin-four" />
              </div>
            </div>
          </div>
          <span className="intro-signal signal-systems">SISTEMAS</span>
          <span className="intro-signal signal-automation">AUTOMATIZACIÓN</span>
          <span className="intro-signal signal-security">SEGURIDAD</span>
        </div>
        <h1 className="intro-title">
          <span className="intro-line"><span>HUGO</span></span>
          <span className="intro-line"><span>CÁCERES<span aria-hidden="true">.</span></span></span>
        </h1>
        <div className="intro-footer">
          <p>Administración de sistemas <span>Automatización y seguridad</span></p>
          <a href="#proyectos">Ver proyectos <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>
  );
}

const covers = {
  domain: '/project-covers/windows-ansible.svg',
  security: '/project-covers/bitlocker.svg',
  treker: '/project-covers/treker.png',
};

export function ProjectIndex({ projects }) {
  return (
    <ul className="project-index" aria-label="Ir a un proyecto">
      {projects.map((project, index) => (
        <li key={project.slug} style={{'--card-angle': `${(index - 1) * 22}deg`}}>
          <a className={`index-card index-${project.type}`} href={`#proyecto-${project.slug}`}>
            <span className="index-art" aria-hidden="true">
              <img src={covers[project.type]} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="index-label">
              <span className="index-copy">
                <small>{project.category}</small>
                <strong>{project.name}</strong>
              </span>
              <span className="index-arrow" aria-hidden="true">↘</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceFeature({ experience }) {
  const [company, duration = ''] = experience.place.split(' · ');
  const [number, unit] = duration.split(' ');

  return (
    <article className="experience-feature">
      {number && <div className="experience-number" aria-hidden="true">
        <span>{number.padStart(2, '0')}</span>
        <small>{unit}</small>
      </div>}
      <div className="experience-copy">
        <p>{experience.place}</p>
        <h4>{experience.title}</h4>
        <div className="experience-detail">{experience.detail}</div>
      </div>
      <div className="experience-company" aria-hidden="true">{company}</div>
    </article>
  );
}
