import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createPortal} from 'react-dom';
import {profile} from '../data/profile.js';
import {stations} from './content.js';
import {Experience} from './experiences.jsx';
import './room.css';
import './room-layout.css';

function Room(){
 const stage=useRef(null),scene=useRef(null),lastFocus=useRef(null),activeRef=useRef(null),readingPanel=useRef(null);
 const [ready,setReady]=useState(false),[error,setError]=useState(''),[active,setActive]=useState(null),[phase,setPhase]=useState('overview'),[motion,setMotion]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches),[surfaces,setSurfaces]=useState({}),[busy,setBusy]=useState(false),[reading,setReading]=useState(false),[bookIndex,setBookIndex]=useState(0),[labels,setLabels]=useState(true),[paused,setPaused]=useState(false),[help,setHelp]=useState(false);
 const activeStation=stations.find(s=>s.id===active);
 function open(id,index){
  if(!activeRef.current)lastFocus.current=document.activeElement;
  activeRef.current=id;
  setActive(id);
  setPhase(error?'focused':'entering');
  setHelp(false);
  setReading(true);
  setBusy(!error);
  if(Number.isInteger(index))setBookIndex(index);
  if(!error)scene.current?.select(id,Number.isInteger(index)?index:bookIndex);
 }
 function close(){if(!activeRef.current)return;activeRef.current=null;setReading(false);if(scene.current&&!error){setPhase('leaving');setBusy(true);scene.current.reset()}else{setActive(null);setPhase('overview');setBusy(false);if(lastFocus.current?.isConnected)lastFocus.current.focus()}}
 useEffect(()=>{
  let cancel=false;
  function showReadingFallback(message){
   if(cancel)return;
   setError(message);
   setBusy(false);
   setPhase(activeRef.current?'focused':'overview');
   if(!activeRef.current)setActive(null);
  }
  function cameraArrived(id){
   if(cancel||id!==activeRef.current)return;
   setBusy(false);
   setPhase(id?'focused':'overview');
   if(id)return;
   setActive(null);
   requestAnimationFrame(()=>{
    if(!cancel&&!activeRef.current&&lastFocus.current?.isConnected)lastFocus.current.focus({preventScroll:true});
   });
  }
  import('./scene.js').then(({createRoom})=>{if(cancel)return;try{
   scene.current=createRoom(stage.current,{
    onOpen:open,onReady:elements=>{setSurfaces(elements);setReady(true)},
    onBookChanged:setBookIndex,onFocused:cameraArrived,onError:showReadingFallback,
   });
   scene.current.pause(paused);scene.current.motion(motion);if(activeRef.current){setBusy(true);scene.current.select(activeRef.current,0)}
  }catch(e){console.error(e);showReadingFallback('Tu navegador no ha podido abrir la vista 3D. Puedes usar la vista de lectura.')}}).catch(()=>showReadingFallback('No se ha podido cargar la escena. Puedes explorar los contenidos desde el menú.'));
  return()=>{cancel=true;scene.current?.dispose()};
 },[]);
 useEffect(()=>{
  function onEscape(event){
   if(event.key!=='Escape'||!activeRef.current)return;
   event.preventDefault();
   close();
  }
  window.addEventListener('keydown',onEscape);
  return()=>window.removeEventListener('keydown',onEscape);
 },[close]);
 useEffect(()=>{
  for(const [id,el] of Object.entries(surfaces))el.inert=reading||Boolean(error)||id!==active||busy;
 },[reading,error,active,busy,surfaces]);
 const readMode=Boolean(active&&phase==='focused'&&(reading||error||!surfaces[active]));
 useEffect(()=>{
  if(readMode&&!readingPanel.current?.contains(document.activeElement))readingPanel.current?.focus({preventScroll:true});
  if(active&&!reading&&!busy&&!error&&surfaces[active]){
   const surface=surfaces[active];
   (surface.querySelector('[aria-pressed="true"]')||surface.querySelector('button:not(:disabled), a'))?.focus({preventScroll:true});
  }
 },[active,reading,busy,error,surfaces,readMode]);
 function pause(){setPaused(v=>{scene.current?.pause(!v);return !v})}
 function selectBook(index){if(!error&&scene.current&&!reading){setBusy(true);scene.current.education(index)}else{setBookIndex(index);scene.current?.education(index)}}
 function toggleMotion(){setMotion(v=>{scene.current?.motion(!v);return !v})}
 const experience=id=><Experience id={id} bookIndex={bookIndex} onBook={selectBook} onTurn={()=>scene.current?.turnPage()}/>;
 return <div data-motion={motion?'full':'reduced'} data-view={phase} className={'room-app '+(active?'exploring exploring-'+active:'')+(busy?' is-travelling':'')+(readMode?' reading-mode':'')}>
  <a className="room-skip" href="#room-navigation">Saltar al menú de contenidos</a>
  <div className="ambient ambient-cyan"/><div className="ambient ambient-violet"/>
  <header className="room-header"><a className="room-brand" href="../" aria-label="Volver al portfolio de Hugo Cáceres">HC<span>✦</span></a><span className="header-divider"/><span className="room-header-caption">{activeStation?activeStation.object.toUpperCase()+' / '+activeStation.title.toUpperCase():'LA HABITACIÓN DE HUGO'}</span><a className="back-link" href="../"><span>↖</span> Portfolio clásico</a></header>
  <nav id="room-navigation" className="station-nav" aria-label="Explorar la habitación">{stations.map(s=><button key={s.id} onClick={()=>open(s.id)} aria-pressed={active===s.id}><span className="nav-icon" aria-hidden="true">{s.icon}</span><span><small>{s.number} / {s.object}</small>{s.title}</span><span className="nav-arrow" aria-hidden="true">↗</span></button>)}</nav>
  <div className={'experience-toolbar '+(!active?'toolbar-overview':'')} aria-hidden={!active} inert={!active?true:undefined}><button className="return-room" onClick={close} aria-label="Volver a la habitación (Escape)"><span className="return-arrow" aria-hidden="true">←</span><span>Volver a la habitación</span><kbd>ESC</kbd></button><div className="experience-context"><span className="active-object-dot"/>{phase==='leaving'?'Volviendo a la habitación…':busy&&!readMode?'Acercándonos…':active==='projects'?'Biblioteca de proyectos':active==='education'?'Elige un libro de la estantería':active==='minecraft'?'El grimorio de MeT':active==='about'?'Cada nota cuenta una historia':active==='cv'?'Currículum':active==='tilth'?'Tilth · Agrotech':'Contacto'}</div>{!error&&surfaces[active]&&<button className="reading-toggle" aria-pressed={reading} disabled={busy} onClick={()=>setReading(!reading)}>{reading?'Ver en el objeto ◇':'Ampliar lectura ⤢'}</button>}</div>
  <main className="room-main"><h1 className="sr-only">La habitación de Hugo</h1>
  <section className={'room-stage '+(!labels?'labels-hidden':'')} ref={stage} inert={readMode?true:undefined} aria-hidden={readMode} aria-label="Habitación interactiva">
   {!ready&&!error&&<div className="loading" role="status"><span className="loading-orbit"/>Encendiendo el setup…</div>}
   {error&&!active&&<div className="scene-error" role="status"><span>⌘</span><h2>El contenido sigue aquí.</h2><p>{error}</p><button onClick={()=>open('projects')}>Explorar proyectos ↗</button></div>}
   {ready&&!error&&stations.map(s=><button className="hotspot" data-station={s.id} key={s.id} aria-label={s.title+' · '+s.object} onClick={()=>open(s.id)}><span className="hotspot-number">{s.number}</span><span className="hotspot-label">{s.title}<small>{s.object}</small></span></button>)}
  </section>
  {Object.entries(surfaces).map(([id,element])=>createPortal(experience(id),element,id))}
  {readMode&&phase!=='leaving'&&<section className="reading-stage" ref={readingPanel} tabIndex={-1} aria-label={'Vista de lectura de '+activeStation.title}><div className={'reading-experience read-'+active}>{experience(active)}</div></section>}
  {!active&&<><div className="room-tools" aria-label="Controles de la escena"><button onClick={toggleMotion} aria-pressed={motion} title={motion?'Movimiento de cámara completo':'Movimiento de cámara reducido'} aria-label="Animaciones de cámara completas">{motion?'✦':'◇'}</button><button onClick={()=>{scene.current?.reset();setHelp(false)}} title="Restablecer cámara" aria-label="Restablecer cámara">⌂</button><button onClick={()=>setLabels(!labels)} aria-pressed={labels} title="Mostrar etiquetas" aria-label="Mostrar etiquetas">⌖</button><button onClick={()=>setHelp(!help)} aria-label="Ayuda para explorar" aria-pressed={help}>?</button><button onClick={pause} aria-pressed={paused} title={paused?'Reanudar animación':'Pausar animación'} aria-label={paused?'Reanudar animación':'Pausar animación'}>{paused?'▷':'Ⅱ'}</button></div></>}
  {help&&ready&&!error&&!active&&<div className="room-hint"><span>↔</span><p>Arrastra para mirar alrededor.<br/><strong>Pulsa un objeto para entrar en su historia.</strong></p><button onClick={()=>setHelp(false)} aria-label="Ocultar ayuda">×</button></div>}
  <span className="sr-only" role="status">{phase==='leaving'?'Volviendo a la vista general de la habitación':busy?'Animando la cámara hacia '+activeStation?.object:activeStation?'Explorando '+activeStation.title:''}</span>
  </main>

  <footer className="room-footer"><span>© {new Date().getFullYear()} HUGO CÁCERES</span><span>HECHO CON CURIOSIDAD <i>✦</i></span><a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a></footer>
 </div>
}
createRoot(document.getElementById('room-root')).render(<Room/>);
