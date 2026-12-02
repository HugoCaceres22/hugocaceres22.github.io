import React, {useLayoutEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {profile, projects} from './data/profile';
import './styles.css';
import './showcase.css';
import './intro.css';
import './circuit.css';
import {PortfolioIntro, ProjectIndex, ExperienceFeature} from './PortfolioIntro';
import {ProjectShowcase} from './ProjectShowcase';
import {installMotion} from './motion';
import {installScrollReveals} from './scroll-reveal.js';

const Arrow = () => <span aria-hidden="true">↗</span>;
function App(){
 const [menu,setMenu]=useState(false);
 useLayoutEffect(installScrollReveals,[]);
 useLayoutEffect(installMotion,[]);
 return <><a className="skip" href="#contenido">Saltar al contenido</a>
 <header><a className="brand" href="#inicio" aria-label="Hugo Cáceres, inicio">HC<span>↗</span></a><span className="header-label">SISTEMAS CON CRITERIO.</span><button className="menu-button" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?'Cerrar':'Menú'} <span aria-hidden="true">{menu?'−':'+'}</span></button><a className="room-nav-entry" href="/room/">Habitación 3D ↗</a><nav id="navigation" className={menu?'open':''} aria-label="Principal">{[['sobre-mi','Perfil'],['proyectos','Proyectos'],['conocimientos','Conocimientos'],['trayectoria','Formación'],['contacto','Contacto']].map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav></header>
 <div className="reading-progress" aria-hidden="true"/><main id="contenido"><section id="inicio" className="hero"><PortfolioIntro/><section className="room-entry room-entry-hero" aria-labelledby="room-entry-title"><div className="room-entry-copy"><span className="section-label"><i/> MI LADO MÁS INTERACTIVO</span><h2 id="room-entry-title">Mi espacio.<br/><em>Mis ideas, en 3D.</em></h2><p>Otra forma de conocerme: entra en mi habitación y explora los proyectos, los libros y las ideas que hay detrás de este portfolio.</p><a className="room-entry-cta" href="/room/">Explorar mi habitación <span aria-hidden="true">↗</span></a><span className="room-entry-note">Proyectos · Formación · Sobre mí</span></div><a className="room-entry-visual" href="/room/" aria-label="Entrar en la habitación 3D de Hugo"><img src="/room-preview.png" alt="Vista previa de mi habitación: setup con luces neón, ordenador, estantería y mesa de encantamientos" width="1200" height="800" decoding="async"/><span className="room-entry-badge"><span aria-hidden="true">◇</span> HUGO’S ROOM <span aria-hidden="true">↗</span></span></a></section></section>
<section id="sobre-mi" className="about section"><div className="section-label">01 / PERFIL</div><div><h2>La teoría es el inicio.<br/><em>La práctica, el siguiente paso.</em></h2><div className="about-copy"><p>{profile.intro}</p><p>{profile.about}</p></div></div></section>
 <section id="proyectos" className="projects"><div className="section section-heading"><div className="section-label">02 / TRABAJO SELECCIONADO</div><h2>Ideas llevadas<br/><em>a la práctica.</em></h2><p>Proyectos para entender cómo trabajo.<br/>El contexto, las decisiones y la documentación.</p></div><ProjectIndex projects={projects}/>{projects.map(p=><ProjectShowcase key={p.slug} project={p}/>)}</section>
 <section id="conocimientos" className="section knowledge"><div className="section-label">03 / CONOCIMIENTOS</div><div className="knowledge-heading"><h2>Entender el sistema.<br/><em>No solo la herramienta.</em></h2><p>Áreas que conecto a través de mis prácticas y proyectos. Un aprendizaje que avanza con cada nuevo entorno.</p></div><div className="areas">{profile.areas.map((area,i)=><article className="area" key={area.title}><span className="area-number">0{i+1}</span><h3>{area.title}</h3><p>{area.text}</p><div className="area-tech">{area.tech.join(' / ')}</div></article>)}</div></section>
 <section id="trayectoria" className="section trajectory"><div className="section-label">04 / EN CONTINUO APRENDIZAJE</div><div><h2>Formación<br/><em>y recorrido.</em></h2><div className="timeline">{[['Formación',profile.education],['Experiencia',profile.experience],['Certificaciones',profile.certifications],['Idiomas',profile.languages]].map(([label,items])=><div className="timeline-group" key={label}><h3 className="timeline-label">{label}</h3>{items.map(e=>label==='Experiencia'
   ? <ExperienceFeature key={e.title} experience={e}/>
   : <article key={e.title}><span>{e.place}</span><h4>{e.title}</h4><p>{e.detail}</p></article>)}</div>)}</div>{profile.cv&&<a className="project-link" href={profile.cv} download>Descargar CV ↓</a>}</div></section>
 <section className="github-section section"><span className="section-label">EL CÓDIGO Y LA DOCUMENTACIÓN</span><a href={profile.github} target="_blank" rel="noreferrer">Más contexto.<br/>En GitHub. <Arrow/></a><p>Repositorios, prácticas y decisiones técnicas.<br/>HugoCaceres22</p></section>
 <section id="contacto" className="section contact"><div className="section-label">05 / CONTACTO</div><h2>¿HABLAMOS<span>?</span></h2><div className="contact-row"><p>Una conversación también puede ser<br/>el comienzo de un buen proyecto.</p><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a>{profile.linkedin&&<a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a>}</div></div>{profile.email&&<p className="contact-email">{profile.email}</p>}<footer><span>© {new Date().getFullYear()} {profile.fullName}</span><span>SISTEMAS / CURIOSIDAD / PRÁCTICA</span><a href="#inicio">Volver arriba ↑</a></footer></section></main></>
}
createRoot(document.getElementById('root')).render(<App/>);
