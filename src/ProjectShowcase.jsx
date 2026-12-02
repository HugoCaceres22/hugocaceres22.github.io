import React, {useState} from 'react';

export function ProjectShowcase({project:p}){
 const [brightness,setBrightness]=useState(65);
 const [volume,setVolume]=useState(-18);
 const steps=[['El problema',p.problem],['Mi trabajo',p.work],['Resultado',p.result]];
 return <article id={'proyecto-'+p.slug} className={'project showcase project-'+p.type}>
  <div className="project-top"><span>{p.category}</span><span>PROYECTO / {p.id}</span></div>
  <div className="showcase-layout">
   <div className="project-narrative">
    <div className="project-intro"><span className="project-name">{p.name}</span><h3>{p.title.split('\n').map((line,i)=><React.Fragment key={line}>{i>0&&<br/>}{line}</React.Fragment>)}</h3><p className="project-description">{p.description}</p><div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><a className="project-link" href={'https://github.com/HugoCaceres22/'+p.slug} target="_blank" rel="noreferrer">Código y documentación <span aria-hidden="true">↗</span></a>{p.release&&<a className="project-link" href={p.release} target="_blank" rel="noreferrer">Descargar app <span aria-hidden="true">↗</span></a>}</div></div>
    <div className="story-steps">{steps.map(([title,text],i)=><section className="story-step" data-step={i} key={title}><span className="step-index">0{i+1} / {title}</span><h4>{title}</h4><p>{text}</p></section>)}</div>
    <div className="evidence"><span className="step-index">DENTRO DEL PROYECTO</span><code>{p.evidence}</code><a href={p.evidenceUrl} target="_blank" rel="noreferrer">Ver fuente original <span aria-hidden="true">↗</span></a></div>
   </div>
   <div className="project-stage">
    <div className="stage-sticky">
     {p.type==='treker'?<div className="treker-demo"><div className="demo-caption"><span>PRUEBA LA IDEA</span><span>ANDROID / JAVA</span></div><div className="phone"><div className="phone-camera"/><div className="phone-preview" style={{'--shade':1-brightness/100}}><div className="moon"/><div className="night-lines"/><span>Un poco menos de luz.<br/>Un poco más de calma.</span><div className="screen-shade"/></div><div className="phone-panel"><img src="/project-covers/treker.png" width="48" height="48" alt="Treker, la mascota de la app"/><strong>Descansa Treker</strong><span>Una noche a tu medida.</span><label htmlFor="demo-brightness">Brillo <output>{brightness}%</output></label><input id="demo-brightness" type="range" min="5" max="100" value={brightness} onChange={e=>setBrightness(Number(e.target.value))}/><label htmlFor="demo-volume">Volumen <output>{volume} dB</output></label><input id="demo-volume" type="range" min="-50" max="0" step="0.5" value={volume} onChange={e=>setVolume(Number(e.target.value))}/><div className="audio-wave" style={{'--level':Math.max(.06,Math.pow(10,volume/20))}} aria-hidden="true">{Array.from({length:17},(_,i)=><i key={i} style={{'--bar':(Math.sin(i*1.7)+1)*15+8+'px','--delay':i*.07+'s'}}/>)}</div></div></div><p className="demo-note">Demo visual del concepto. No modifica la pantalla ni reproduce audio.</p></div>:<div className="architecture"><div className="blueprint-head"><span>FLUJO DEL SISTEMA</span><span aria-hidden="true">⊕</span></div><div className="architecture-flow">{p.flow.map((item,i)=><React.Fragment key={item}>{i>0&&<div className="signal-path" aria-hidden="true"><i/></div>}<div className={'architecture-node architecture-node-'+i}><span className="architecture-icon" aria-hidden="true">{p.type==='security'?['▣','⌘','◇'][i]:['⌘','⇌','▤'][i]}</span><span>{item}</span><i/></div></React.Fragment>)}</div>{p.type==='domain'?<div className="client-fan" aria-hidden="true"><span>PC 01</span><span>PC 02</span><span>PC 03</span></div>:<div className="recovery-vault" aria-hidden="true"><span>•••• — •••• — ••••</span><span>CLAVE → ACTIVE DIRECTORY</span></div>}<div className="stage-status"><i/><span className="status-0">01 / El punto de partida</span><span className="status-1">02 / Conectar las piezas</span><span className="status-2">03 / Resultado documentado</span></div><p className="diagram-note">REPRESENTACIÓN CONCEPTUAL DE LA ARQUITECTURA</p></div>}
    </div>
   </div>
  </div>
 </article>
}
