'use client';
import {useState,useRef,useLayoutEffect,useEffect} from 'react';import {menu,featured} from '../data/menu';
const money=(n:number)=>'$'+n;const wa='https://api.whatsapp.com/send?phone=5219622115417';
function Logo(){return <span className="logo-crop"><img src="/images/grano-logo.webp" alt="GRANO Panadería Gourmet" width="370" height="125"/></span>}
export default function Home(){const [active,setActive]=useState(0),[category,setCategory]=useState(0),[nav,setNav]=useState(false);const touch=useRef(0);const move=(n:number)=>setActive(a=>(a+n+featured.length)%featured.length);const product=featured[active];
const [playing,setPlaying]=useState(false);
const [playbackReady,setPlaybackReady]=useState(false);
useEffect(()=>{
 let enabled=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{const saved=localStorage.getItem('grano:hero-autoplay');if(saved==='play'||saved==='pause')enabled=saved==='play';}catch{}
 setPlaying(enabled);setPlaybackReady(true);
},[]);
useEffect(()=>{
 if(!playbackReady||!playing)return;
 const timer=window.setInterval(()=>{if(!document.hidden)setActive(current=>(current+1)%featured.length);},3000);
 return ()=>window.clearInterval(timer);
},[playing,playbackReady,active]);
const togglePlayback=()=>{const next=!playing;setPlaying(next);try{localStorage.setItem('grano:hero-autoplay',next?'play':'pause');}catch{}};
const tabsRef=useRef<HTMLDivElement>(null);
const panelRef=useRef<HTMLDivElement>(null);
const [indicator,setIndicator]=useState({left:0,width:0});
const [panelHeight,setPanelHeight]=useState<number>();
useLayoutEffect(()=>{
 const tabs=tabsRef.current;
 const panel=panelRef.current;
 if(!tabs||!panel)return;
 const measure=()=>{
  const selected=tabs.querySelector<HTMLButtonElement>('[aria-selected="true"]');
  if(selected)setIndicator({left:selected.offsetLeft,width:selected.offsetWidth});
  setPanelHeight(panel.offsetHeight);
 };
 measure();
 const observer=new ResizeObserver(measure);
 observer.observe(tabs);observer.observe(panel);
 tabs.querySelectorAll('button').forEach(button=>observer.observe(button));
 const selected=tabs.querySelector<HTMLButtonElement>('[aria-selected="true"]');
 if(selected){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  tabs.scrollTo({left:Math.max(0,selected.offsetLeft-(tabs.clientWidth-selected.offsetWidth)/2),behavior:reduce?'instant':'smooth'});
 }
 return ()=>observer.disconnect();
},[category]);
return <>
<div className="load-line" aria-hidden="true"/><a className="skip" href="#contenido">Saltar al contenido</a>
<header><a className="brand" href="#" aria-label="GRANO inicio"><Logo/></a><button className="mobile-toggle" aria-expanded={nav} aria-controls="navigation" onClick={()=>setNav(!nav)}>{nav?'Cerrar':'Menú'}</button><nav id="navigation" className={nav?'open':''}>{[['La panadería','panaderia'],['Menú','menu'],['Visítanos','visitanos']].map(([t,id])=><a key={id} href={'#'+id} onClick={()=>setNav(false)}>{t}</a>)}<a className="nav-contact" href={wa}>WhatsApp</a></nav></header>
<main id="contenido"><section className="hero" aria-labelledby="hero-title" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>45)move(d<0?1:-1)}}>
<div className="hero-photos" aria-hidden="true">{featured.map((p,i)=><img key={p.id} className={i===active?'active':''} src={p.image} alt="" fetchPriority={i===0?'high':'auto'} />)}</div><div className="hero-shade"/>
<div className="hero-copy"><h1 id="hero-title"><span>El pan,</span><em>primero.</em></h1><a className="hero-link" href="#menu">Ver el menú</a></div>
<div className="hero-location">Tapachula, Chiapas<span>Panadería gourmet & café</span></div>
<div className="exhibit" role="region" aria-roledescription="carrusel" aria-label="Selección de panadería" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='Home'){e.preventDefault();setActive(0)}if(e.key==='End'){e.preventDefault();setActive(featured.length-1)}}}>
<div className="selection" aria-live={playing?'off':'polite'}><div className="selection-copy" key={product.id}><h2>{product.name}</h2><p>Desde {money(product.prices[0])} <small>MXN</small></p></div><button type="button" className="autoplay-toggle" aria-label={playing?'Pausar carrusel':'Reproducir carrusel'} title={playing?'Pausar carrusel':'Reproducir carrusel'} aria-pressed={playing} onClick={togglePlayback}>{playing?<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>:<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7Z"/></svg>}</button></div><div className="product-deck">{featured.map((p,i)=>{const d=(i-active+featured.length)%featured.length;return <button key={p.id} className={'product-object '+(i===active?'selected':'')} style={{'--position':d} as React.CSSProperties} onClick={()=>setActive(i)} aria-label={'Seleccionar '+p.name} aria-pressed={i===active}><img src={p.image} alt={p.name} loading="lazy"/></button>})}</div><div className="carousel-controls"><button onClick={()=>move(-1)} aria-label="Producto anterior">Anterior</button><div className="dots">{featured.map((p,i)=><button key={p.id} aria-label={p.name} aria-current={i===active?'true':undefined} onClick={()=>setActive(i)}/>)}</div><button onClick={()=>move(1)} aria-label="Producto siguiente">Siguiente</button></div></div>
</section>
<section id="panaderia" className="story section"><div className="story-copy"><h2>Un café.<br/>Tu pan favorito.<br/><em>Una mesa en GRANO.</em></h2><p>Panadería dulce, masa madre y café en Tapachula. Ven por algo para llevar o quédate a disfrutarlo aquí.</p><a className="text-link" href="#visitanos">Encuéntranos</a></div><figure className="story-photo"><img src="/images/grano-exhibidor.webp" alt="Exhibidor de panadería en GRANO" loading="lazy"/><figcaption>Nuestro pan, en GRANO.</figcaption></figure></section>
<section className="highlights"><a className="feature-large" href="#menu" onClick={()=>setCategory(0)}><img src="/images/grano-roles.webp" alt="Roles de GRANO en una canasta" loading="lazy"/><div><h2>El último bocado<br/><em>también cuenta.</em></h2><span>Panadería dulce</span></div></a><a className="feature-small" href="#menu" onClick={()=>setCategory(1)}><img src="/images/grano-orejas.webp" alt="Orejas de GRANO" loading="lazy"/><div><h3>Para llevar.<br/>Para compartir.</h3><span>Descubre nuestra carta</span></div></a></section>
<section id="menu" className="menu-section section"><div className="section-heading"><h2>El menú.</h2></div><div ref={tabsRef} className="tabs" role="tablist" aria-label="Categorías del menú">{menu.map((c,i)=><button key={c.name} id={'tab-'+i} role="tab" aria-selected={category===i} aria-controls="menu-panel" tabIndex={category===i?0:-1} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=(category+(e.key==='ArrowRight'?1:-1)+menu.length)%menu.length;setCategory(next);document.getElementById('tab-'+next)?.focus()}}} onClick={()=>setCategory(i)}>{c.name}</button>)}<span aria-hidden="true" className="tab-indicator" style={{width:indicator.width,transform:`translateX(${indicator.left}px)`}}/></div><div className="menu-stage" style={{height:panelHeight}}><div key={category} ref={panelRef} id="menu-panel" role="tabpanel" aria-labelledby={'tab-'+category} className="menu-panel"><div className="menu-label"><h3>{menu[category].name}</h3><p>{category===2?'Dos precios: 12 oz / 16 oz, salvo espresso (tradicional / doble).':category===3?'Bebidas frías: 16 oz.':'Precios en pesos mexicanos.'}</p></div><div className="menu-items">{menu[category].items.map((p,i)=><article key={p.id} style={{'--row':Math.min(i,7)} as React.CSSProperties}><div><h4>{p.name}</h4>{p.description&&<p>{p.description}</p>}</div><span className="price">{p.prices.map(money).join(' / ')}</span></article>)}</div></div></div><p className="menu-note">Precios en MXN. Consulta disponibilidad y variantes con nosotros.</p></section>

<section id="galeria" className="gallery"><figure><img src="/images/grano-local.webp" alt="Interior de GRANO Panadería Gourmet en Tapachula" loading="lazy"/></figure><div><h2>Hay días<br/>que piden<br/><em>quedarse.</em></h2><a className="text-link" href="https://instagram.com/grano.panaderia" target="_blank" rel="noreferrer">@grano.panaderia</a></div><figure><img src="/images/grano-conchas.webp" alt="Concha de GRANO sobre su papel de marca" loading="lazy"/></figure></section>
<section id="visitanos" className="visit section"><div><h2>Nos vemos<br/>en GRANO.</h2><p>Plaza Paseo las Hortensias, Los Naranjos.<br/>Tapachula, Chiapas, México.</p><small>Plaza Paseo Las Hortensias. Ubicación consultada en Google Maps.</small><p>Consulta nuestros horarios por WhatsApp.</p><a className="button" href={wa}>Consultar con GRANO</a></div><div className="visit-links"><a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=GRANO+Panaderia+Gourmet+Tapachula">Cómo llegar · Google Maps</a><a href="tel:+529622115417">962 211 5417</a><a href="https://instagram.com/grano.panaderia">Instagram · @grano.panaderia</a><a href="https://www.facebook.com/GranoPanaderiaGourmet">Facebook · GRANO</a></div></section></main><footer><a className="brand" href="#"><Logo/></a><a href="#menu">Menú</a><a href="https://instagram.com/grano.panaderia">Instagram</a><span>Tapachula, Chiapas · México</span><small>Fotografías de GRANO publicadas por el propietario en Google Maps. Las variantes fotografiadas pueden diferir de la carta; consulta disponibilidad.</small></footer><a className="floating-contact" href={wa} target="_blank" rel="noreferrer" aria-label="Contactar a GRANO por WhatsApp: 962 211 5417"><svg className="contact-grain" viewBox="0 0 40 48" aria-hidden="true"><path d="M19 4C5 10 3 29 11 39c5 6 15 5 21-3 8-11 6-26-3-31-3-2-7-2-10-1Z"/><path d="M27 8c-13 6-3 22-14 31"/></svg><span>Hablemos<span>por WhatsApp</span></span></a></>}
