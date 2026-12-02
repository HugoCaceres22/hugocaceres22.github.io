import React,{useState,useRef,useEffect} from 'react';
import {flushSync} from 'react-dom';
import {profile} from '../data/profile.js';
import {roomProjects, tilth} from './content.js';
import './experiences.css';

const projectNames=['Windows + Ansible','Minecraft · MeT','Control Nexus','Descansa Treker','BitLocker'];
const projectClasses=['infrastructure','enchanting','nexus','treker','security'];
const projectImages=['windows-ansible.svg',null,'pc-control.png','treker.png','bitlocker.svg'];
const projectNotes=[
 {about:'Un laboratorio para gestionar un dominio Windows desde Ubuntu, sin configurar cada equipo a mano.',build:'Ansible centraliza la administración. Kerberos autentica los equipos y WinRM usa HTTPS. El entorno incluye Active Directory, GPO y certificados.',result:'Arquitectura y configuración documentadas para poder repetir el montaje.'},
 {about:'Proyecto en equipo con dos versiones de una misma idea: elegir encantamientos y obtener una propuesta para combinarlos gastando menos niveles.',build:'Vue 3 en la interfaz y FastAPI en el servidor. La API valida los datos, consulta a OpenRouter y comprueba los pasos y sus costes.',result:'La segunda versión añade acceso con Clerk, Docker y despliegue en AWS.'},
 {about:'Una app local de Windows para ver cómo va el PC y adaptar el panel a lo que necesitas.',build:'C# + WPF sobre .NET 8. Incluye tarjetas configurables, perfiles, alertas y un overlay que se activa manualmente.',result:'Monitoriza mientras está abierta. Los sensores disponibles dependen del hardware.'},
 {about:roomProjects[3].description,build:roomProjects[3].work,result:roomProjects[3].result},
 {about:'Cifrar un equipo está bien; tener a mano su clave de recuperación también cuenta.',build:'Políticas de grupo y una tarea de PowerShell respaldan la clave de recuperación en Active Directory y generan registros.',result:'La activación del cifrado es manual. El respaldo posterior de la clave se automatiza.'}
];
export function ProjectArt({index,large=false}){return <div className={'project-art project-art-real art-'+projectClasses[index]+(large?' art-large':'')}>
 {index===1?<div className="met-project-brand"><img src="../project-covers/met-book.svg" alt="Icono del libro de MeT"/><strong>MeT</strong><small>Minecraft<br/>Enchanting Tool</small></div>:<img className="project-real-image" src={'../project-covers/'+projectImages[index]} alt={['Composición de Windows y Ansible','','Logo de PC Control','Treker, la mascota de Descansa Treker','Windows con BitLocker y recuperación en Active Directory'][index]}/>}
 </div>}
function Tags({items}){return <div className="experience-tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
function useAnimatedSwap(){
 const viewport=useRef(null),locked=useRef(false),animation=useRef(null);
 useEffect(()=>()=>animation.current?.cancel(),[]);
 async function swap(change,direction=1){
  const el=viewport.current;if(locked.current)return;
  if(!el||el.closest('[data-motion]')?.dataset.motion==='reduced'){change();return}
  locked.current=true;el.dataset.changing='true';
  try{
   animation.current=el.animate([{opacity:1,transform:'translateX(0) scale(1)'},{opacity:0,transform:`translateX(${-direction*45}px) scale(.975)`}],{duration:260,easing:'ease-in',fill:'forwards'});
   await animation.current.finished;
   if(!el.isConnected)return;
   animation.current.cancel();flushSync(change);el.scrollTop=0;
   animation.current=el.animate([{opacity:0,transform:`translateX(${direction*55}px) scale(.975)`},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'});
   await animation.current.finished;
  }catch{}finally{locked.current=false;el.dataset.changing='false'}
 }
 return [viewport,swap];
}
export function ProjectLibrary(){
 const [selected,setSelected]=useState(0),[detail,setDetail]=useState(false);const p=roomProjects[selected],notes=projectNotes[selected];
 const [viewport,swap]=useAnimatedSwap();
 const previousDetail=useRef(false);
 useEffect(()=>{
  if(detail)viewport.current?.querySelector('.library-back')?.focus({preventScroll:true});
  else if(previousDetail.current)viewport.current?.querySelector('.library-cover.is-selected')?.focus({preventScroll:true});
  previousDetail.current=detail;
 },[detail,selected,viewport]);
 return <div className={'library-screen'+(detail?' has-project-open':'')} aria-label="Biblioteca de proyectos dentro del monitor"><div className="library-top"><strong>HC<span>PLAY</span></strong><span className="library-tab">BIBLIOTECA</span><span className="library-top-right">Hugo Cáceres <i>HC</i></span></div><div className="library-content" ref={viewport}>{detail?<div className="library-project-page" key={selected}><div className="library-project-nav"><button className="library-back" onClick={()=>swap(()=>setDetail(false),-1)}>← Volver a la biblioteca</button><div className="library-project-pager"><button onClick={()=>swap(()=>setSelected((selected+roomProjects.length-1)%roomProjects.length),-1)}>← Anterior</button><span>{selected+1} / {roomProjects.length}</span><button onClick={()=>swap(()=>setSelected((selected+1)%roomProjects.length),1)}>Siguiente →</button></div></div><div className="library-detail-layout"><div className="library-visual-column"><ProjectArt index={selected} large/><a className="library-open" href={p.url} target="_blank" rel="noreferrer">Código y documentación ↗</a>{selected===1&&<a className="library-demo" href="https://met-frontend-zeta.vercel.app/" target="_blank" rel="noreferrer">Abrir app Vue ↗</a>}</div><div className="library-reading"><span className="eyebrow-small">{p.label}</span><h2>{p.name}</h2><p className="library-summary">{notes.about}</p><div className="library-build"><h3>Cómo lo monté</h3><p>{notes.build}</p></div><div className="library-result"><h3>El resultado</h3><p>{notes.result}</p></div><Tags items={p.tech}/></div></div></div>:<><div className="library-title"><div><span className="eyebrow-small">CONSTRUIR TAMBIÉN ES EXPLORAR</span><h2>Mis proyectos</h2></div><span>Selecciona un proyecto</span></div><div className="library-covers" aria-label="Elegir proyecto">{roomProjects.map((project,i)=><button key={project.name} className={'library-cover '+(selected===i?'is-selected':'')} aria-pressed={selected===i} onClick={()=>swap(()=>{setSelected(i);setDetail(true)},i>=selected?1:-1)}><ProjectArt index={i}/><strong>{projectNames[i]}</strong><small>{project.tech.slice(0,2).join(' · ')}</small></button>)}</div></>}</div><div className="library-status"><span><i/> PROYECTOS PERSONALES Y EN EQUIPO</span><span>SISTEMAS · DESARROLLO · IA</span></div></div>
}

const spells=[
 {chapter:'I',title:'Una idea con magia.',subtitle:'Minecraft Enchanting Tool',text:'Elige un objeto y sus encantamientos. La herramienta propone el orden de combinación en el yunque para reducir el gasto de niveles.',rightTitle:'El viaje del objeto',steps:['Elige el objeto y su material.','Añade los libros encantados.','Consulta la propuesta de la IA.','Revisa los pasos y el coste estimado.']},
 {chapter:'II',title:'Detrás del hechizo.',subtitle:'Interfaz, servidor e inteligencia artificial',text:'Vue muestra la selección. FastAPI valida los datos y consulta a OpenRouter. El servidor revisa la estructura y la suma de los costes antes de devolver el resultado.',rightTitle:'Las piezas del proyecto',steps:['Vue 3 + Tailwind para la interfaz.','FastAPI para la API y sus validaciones.','OpenRouter como proveedor de IA.','Docker y despliegue en AWS en App2.']},
 {chapter:'III',title:'¿Quieres verlo?',subtitle:'Del libro a la app',text:'Puedes abrir la herramienta y probar el formulario, o entrar al repo para ver cómo está montada. Elige por dónde quieres empezar.',rightTitle:'Elige tu siguiente paso',steps:[],links:true}
];
export function MagicBook({onTurn}){
 const [page,setPage]=useState(0),[turning,setTurning]=useState(false);const timer=useRef([]);const s=spells[page];
 useEffect(()=>()=>timer.current.forEach(clearTimeout),[]);
 function turn(direction){if(turning)return;setTurning(true);onTurn?.();timer.current=[setTimeout(()=>setPage(v=>Math.max(0,Math.min(spells.length-1,v+direction))),350),setTimeout(()=>setTurning(false),700)]}
 return <div className={'magic-reader '+(turning?'is-turning':'')} aria-label="Libro mágico del proyecto Minecraft"><div className="book-spread" key={page}><section className="book-page book-page-left"><span className="book-kicker">GRIMORIO / CAPÍTULO {s.chapter}</span><div className="rune-mark">◇</div><h2>{s.title}</h2><h3>{s.subtitle}</h3><p>{s.text}</p><span className="book-folio">{page*2+1}</span></section><section className="book-page book-page-right"><span className="book-kicker">MeT · MINECRAFT ENCHANTING TOOL</span><h3>{s.rightTitle}</h3>{s.links?<div className="minecraft-direct-links"><a href={roomProjects[1].url} target="_blank" rel="noreferrer"><span>⌘</span><strong>Ver el repositorio</strong><small>Código y documentación ↗</small></a><a href="https://met-frontend-zeta.vercel.app/" target="_blank" rel="noreferrer"><span>▶</span><strong>Abrir la app Vue</strong><small>Probar MeT en el navegador ↗</small></a></div>:<><ol className="spell-steps">{s.steps.map((step,i)=><li key={step}><span>0{i+1}</span>{step}</li>)}</ol><span className="book-doodle" aria-hidden="true">✧ ⌁ ✧</span></>}<span className="book-folio">{page*2+2}</span></section></div><div className="book-binding" aria-hidden="true"/><div className="book-turn-leaf" aria-hidden="true"/><nav className="book-pagination" aria-label="Pasar páginas del libro mágico"><button onClick={()=>turn(-1)} disabled={page===0||turning}>← Anterior</button><span>{page+1} / {spells.length}</span><button onClick={()=>turn(1)} disabled={page===spells.length-1||turning}>Siguiente →</button></nav></div>
}

export const educationBooks=[
 {short:'IA & Big Data',title:'El siguiente capítulo.',period:'2026 — ACTUALIDAD',place:'IES Zaidín-Vergeles',text:'Ahora estoy con la especialización de IA y Big Data. Después de ASIR, me apetecía ir un paso más allá y entender qué podemos hacer con los datos. Aquí toca limpiar, analizar y probar modelos con Python. Me quedo con lo práctico: ver qué funciona, entender los fallos y dejarlo bien documentado.',topics:['Python y cuadernos Jupyter','Preparación y calidad de datos','Análisis exploratorio','Aprendizaje automático'],color:'#397b79'},
 {short:'ASIR',title:'La base del sistema.',period:'2024 — 2026',place:'IES Zaidín-Vergeles',text:'ASIR fue mi entrada de lleno en sistemas y redes. Entre Linux, Windows, VMs, DNS y DHCP, aprendí a conectar las piezas y a buscar qué falla cuando algo no va. Lo que más me llevo es eso: montar un entorno, probarlo y dejar los pasos claros para poder repetirlo.',topics:['Linux y Windows','Redes: DNS y DHCP','Virtualización y laboratorios','Seguridad y documentación'],color:'#705d99'},
 {short:'Bachillerato',title:'Las primeras piezas.',period:'2022 — 2024',place:'IES Pedro Soto de Rojas',text:'En el Bachillerato Tecnológico empecé a construir la base para lo que vino después. De ahí salté a ASIR, con ganas de pasar de la teoría a hacer cosas por mi cuenta. Me quedo con esa forma de aprender: darle vueltas a un problema, probar y entender por qué funciona.',topics:['Bachillerato Tecnológico','Resolución de problemas','Base para seguir con ASIR','Aprender desde la práctica'],color:'#9e7861'},
 {short:'Certificaciones',title:'Más herramientas.',period:'REDES · INGLÉS · MOVILIDAD',place:'Cisco · Cambridge',text:'Además de los estudios, tengo la formación de Introducción a Redes de Cisco y el B2 de inglés de Cambridge. Me vienen bien para entender sistemas, leer docs y seguir aprendiendo. También tengo los permisos B y A2, coche propio y disponibilidad para viajar.',topics:['Cisco: Introducción a redes','Inglés B2: Cambridge','Documentación técnica','Permiso de conducir B y A2'],color:'#426787'},
 {short:'Experiencia',title:'Mi paso por Input for You.',period:'PRÁCTICAS · 4 MESES',place:'Input for You',text:'En Input for You hice cuatro meses de prácticas y pude ver cómo es el día a día en un entorno de trabajo real. Apoyé en tareas técnicas y en incidencias básicas de software y sistemas. Me llevo el trabajo en equipo y algo igual de útil: escuchar al usuario y explicarle las cosas con claridad.',topics:['4 meses de prácticas en Input for You','Soporte y tareas técnicas diarias','Incidencias de software y sistemas','Trabajo en equipo y atención al usuario'],color:'#817a4b'}
];
export function EducationBook({index,onSelect}){
 const b=educationBooks[index];
 return <div className="education-reader" style={{'--book-color':b.color}} aria-label="Libro de formación abierto"><nav className="bookmarks" aria-label="Elegir libro de la estantería">{educationBooks.map((book,i)=><button key={book.short} aria-pressed={index===i} style={{'--bookmark-color':book.color}} onClick={()=>onSelect(i)}>{book.short}</button>)}</nav><div className="education-spread"><section className="education-page"><span className="book-kicker">LA ESTANTERÍA DE HUGO / 0{index+1}</span><span className="education-symbol">{['✦','⌘','⌁','◎','↗'][index]}</span><h2>{b.title}</h2><h3>{b.short}</h3><span className="education-period">{b.period}</span><p>{b.text}</p></section><section className="education-page"><span className="book-kicker">{b.place}</span><h3>{index===4?'En Input for You':'Con lo que me quedo'}</h3><ul>{b.topics.map(t=><li key={t}>{t}</li>)}</ul><blockquote>«La teoría es el inicio.<br/>La práctica, el siguiente paso.»</blockquote></section></div><div className="book-binding" aria-hidden="true"/><span className="education-bottom">{b.short}</span></div>
}

const muralNotes=[
 {id:'story',title:'Soy Hugo.',symbol:'HC',className:'note-profile',preview:'Sistemas, código y curiosidad.',detail:profile.intro+' '+profile.about},
 {id:'cisco',title:'Conectar las piezas.',symbol:'⌁',className:'note-cisco',preview:'Cisco · Introducción a redes',detail:'Formación introductoria en redes de Cisco. Me interesa entender cómo se comunican los equipos, cómo se organiza una red y cómo localizar un fallo.'},
 {id:'english',title:'También en inglés.',symbol:'B2',className:'note-english',preview:'Cambridge · Inglés B2',detail:'Nivel B2 de inglés de Cambridge. Una herramienta para comunicarme, aprender y consultar documentación técnica.'},
 {id:'driving',title:'Listo para moverme.',symbol:'↗',className:'note-driving',preview:'Carnets B y A2 · Coche propio',detail:'Permisos de conducir B y A2, coche propio y disponibilidad para viajar.'},
 {id:'football',title:'Fuera de la pantalla.',symbol:'⚽',className:'note-football',preview:'Cinco años de fútbol sala federado',detail:'También hay vida fuera del setup. He sido jugador de fútbol sala federado durante cinco años: un espacio para compartir equipo y disfrutar del deporte.'},
 {id:'next',title:'Siempre aprendiendo.',symbol:'✦',className:'note-next',preview:'ASIR → IA y Big Data',detail:'Tras terminar ASIR, continúo con el curso de especialización en Inteligencia Artificial y Big Data en el IES Zaidín-Vergeles. Busco mi siguiente oportunidad para aprender y aportar.'}
];
export function PersonalMural(){
 const [note,setNote]=useState(null);const n=muralNotes.find(n=>n.id===note);
 return <div className="personal-mural" aria-label="Mural personal de Hugo"><div className="mural-title"><span>PIEZAS DE MI HISTORIA</span><h2>Mucho más que un setup.</h2><span className="mural-signature">Hugo Cáceres / Granada</span></div><div className="mural-strings" aria-hidden="true"/><div className="mural-notes" inert={n?true:undefined}>{muralNotes.map(n=><button key={n.id} className={'mural-note '+n.className} onClick={()=>setNote(n.id)}><span className="note-tape"/><span className="note-symbol">{n.symbol}</span><strong>{n.title}</strong><small>{n.preview}</small><span className="note-open">Ver nota ↗</span></button>)}</div>{n&&<div className="mural-expanded" key={n.id}><div className={'expanded-paper '+n.className}><button className="note-close" autoFocus onClick={()=>setNote(null)} aria-label="Devolver nota al mural">×</button><span className="note-tape"/><span className="note-symbol">{n.symbol}</span><h3>{n.title}</h3><p>{n.detail}</p><button className="note-return" onClick={()=>setNote(null)}>← Devolver al mural</button></div></div>}<span className="mural-caption">ELIGE UNA NOTA. CADA UNA CUENTA ALGO.</span></div>
}

export function ResumePaper(){return <div className="resume-paper" aria-label="Currículum sobre la hoja"><img src="../cv-preview.webp" alt="Currículum de Hugo Cáceres Martín: perfil, experiencia, formación, habilidades e idiomas"/><div className="resume-paper-actions"><a href="../cv.pdf" target="_blank" rel="noreferrer">Abrir PDF ↗</a><a href="../cv.pdf" download="Hugo-Caceres-CV.pdf">Descargar ↓</a></div></div>}

export function ContactPhone(){
 const [app,setApp]=useState(null),[copied,setCopied]=useState(false);const now=new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});
 async function copy(){try{await navigator.clipboard.writeText(profile.email);setCopied(true)}catch{setCopied(false)}}
 return <div className="contact-phone" aria-label="Pantalla del teléfono de contacto"><div className="phone-status"><span>{now}</span><div className="phone-island"/><span>▮▮▮ ▰</span></div>{app?<div className="phone-app" key={app}><button className="phone-back" onClick={()=>setApp(null)}>‹ Inicio</button><div className={'phone-app-icon app-'+app}>{app==='mail'?'✉':app==='github'?'⌘':app==='cv'?'↓':'⧉'}</div><h2>{app==='mail'?'¿Hablamos?':app==='github'?'Mi GitHub':app==='cv'?'Mi currículum':'Mi correo'}</h2><p>{app==='mail'?'Una oportunidad, una idea o una conversación. Puedes escribirme aquí.':app==='github'?'Código, documentación y los proyectos que voy construyendo.':app==='cv'?'Mi formación y experiencia en el documento original.':'Guarda mi dirección para cuando quieras hablar.'}</p>{(app==='mail'||app==='copy')&&<span className="phone-email">{profile.email}</span>}{app==='mail'?<a className="phone-primary" href={'mailto:'+profile.email}>Abrir correo ↗</a>:app==='github'?<a className="phone-primary" href={profile.github} target="_blank" rel="noreferrer">HugoCaceres22 ↗</a>:app==='cv'?<a className="phone-primary" href="../cv.pdf" target="_blank" rel="noreferrer">Abrir PDF ↗</a>:<button className="phone-primary" onClick={copy}>{copied?'Copiado ✓':'Copiar dirección'}</button>}<span className="sr-only" role="status">{copied?'Correo copiado':''}</span></div>:<div className="phone-home"><div className="phone-clock">{now}</div><span className="phone-welcome">Buen momento para conectar.</span><div className="phone-widget"><span>HC</span><div><strong>Hugo Cáceres</strong><small>Sistemas · Código · IA</small></div></div><div className="phone-apps">{[['mail','✉','Correo'],['github','⌘','GitHub'],['cv','↓','Currículum'],['copy','⧉','Copiar email']].map(([id,icon,title])=><button key={id} onClick={()=>setApp(id)}><span className={'app-icon app-'+id}>{icon}</span><small>{title}</small></button>)}</div><p className="phone-home-caption">Cada proyecto empieza<br/>con una conversación.</p></div>}<button className="phone-home-indicator" onClick={()=>setApp(null)} aria-label="Volver al inicio del teléfono"/></div>
}

function TilthCard(){
 return <article className="tilth-card">
  <p className="tilth-team">{tilth.team}</p>
  <h2>{tilth.name}<span aria-hidden="true">.</span></h2>
  <p>{tilth.description}</p>
  <a href={tilth.url} target="_blank" rel="noreferrer">Visitar Tilth <span aria-hidden="true">↗</span></a>
 </article>;
}

export function Experience({id,bookIndex,onBook,onTurn}){switch(id){case 'projects':return <ProjectLibrary/>;case 'minecraft':return <MagicBook onTurn={onTurn}/>;case 'education':return <EducationBook index={bookIndex} onSelect={onBook} onTurn={onTurn}/>;case 'about':return <PersonalMural/>;case 'cv':return <ResumePaper/>;case 'contact':return <ContactPhone/>;case 'tilth':return <TilthCard/>;default:return null}}
