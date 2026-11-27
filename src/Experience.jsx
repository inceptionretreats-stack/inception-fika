import { useEffect, useId, useRef, useState } from 'react';
import { boxProducts, image } from './data';
import { clamp, reducedMotion } from './motion';

const money = value => `${value} kr`;
const clock = value => `${String(Math.floor(value)).padStart(2, '0')}:${String(Math.floor((value % 1) * 60)).padStart(2, '0')}`;
const Arrow = () => <span aria-hidden="true">→</span>;
const Eyebrow = ({ children }) => <p className="eyebrow"><i />{children}</p>;

function Crumbs({ burst }) {
  if (!burst) return null;
  return <span className="crumb-burst" aria-hidden="true" key={burst}>
    {Array.from({ length: 12 }, (_, index) => <i key={index} style={{ '--crumb-x': `${Math.sin(index * 2.4) * (30 + index * 6)}px`, '--crumb-y': `${-25 - (index % 4) * 19}px`, '--crumb-r': `${index * 71}deg`, '--crumb-delay': `${index % 3 * 15}ms` }} />)}
  </span>;
}

export function Hero() {
  const [bites, setBites] = useState([]);
  const [bake, setBake] = useState(0);
  const [burst, setBurst] = useState(0);
  const foodRef = useRef(null);
  const cursorRef = useRef(null);
  const maskId = useId();
  const food = boxProducts[bake % boxProducts.length];
  const gone = bites.length >= 6;
  useEffect(() => {
    if (!gone || reducedMotion()) return;
    const timeout = setTimeout(() => { setBake(value => value + 1); setBites([]); }, 2700);
    return () => clearTimeout(timeout);
  }, [gone]);
  function next() { setBake(value => value + 1); setBites([]); }
  function bite(event) {
    if (gone) { next(); return; }
    const bounds = event.currentTarget.getBoundingClientRect();
    const fallback = [[700,220],[600,380],[430,140],[300,330],[540,270],[450,300]][bites.length];
    const point = event.detail === 0 ? fallback : [clamp((event.clientX - bounds.left) / bounds.width * 900, 150, 750), clamp((event.clientY - bounds.top) / bounds.height * 650, 140, 480)];
    setBites(current => [...current, point]);
    setBurst(value => value + 1);
    if (!reducedMotion()) foodRef.current?.querySelector('svg')?.animate([
      { scale: '1', rotate: '0deg' }, { scale: '.94', rotate: '-3deg', offset: .22 }, { scale: '1.035', rotate: '1deg', offset: .58 }, { scale: '1', rotate: '0deg' },
    ], { duration: 430, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function pointer(event) {
    if (reducedMotion() || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    foodRef.current.style.setProperty('--tilt', `${(x / rect.width - .5) * 13 - 3}deg`);
    foodRef.current.style.setProperty('--rotate-y', `${(x / rect.width - .5) * 17}deg`);
    foodRef.current.style.setProperty('--rotate-x', `${-(y / rect.height - .5) * 13}deg`);
    cursorRef.current.style.translate = `${x}px ${y}px`;
  }
  return <section className={`hero animated-hero ${gone ? 'hero-gone' : ''}`} id="top">
    <div className="hero-backdrop" />
    <div className="hero-stage container"><span className="status mobile-hero-status"><i/>Open now · until 6 pm</span>
      <h1 aria-label={gone ? 'Gone by noon.' : 'Baked at five.'}>
        <span className="hero-title-line"><span className="hero-title-inner" key={`${gone}-top`} aria-hidden="true">{gone ? <mark>Gone</mark> : 'Baked'}</span></span>
        <span className="hero-title-line"><span className="hero-title-inner" key={`${gone}-bottom`} aria-hidden="true">{gone ? <><mark>by</mark> <mark>noon.</mark></> : <>at five.</>}</span></span>
      </h1>
      <div className="hero-food-row">
        <button className="hero-food" key={`bake-${food.id}`} ref={foodRef} onPointerMove={pointer} onPointerLeave={() => { foodRef.current?.style.setProperty('--tilt', '-3deg'); foodRef.current?.style.setProperty('--rotate-y', '0deg'); foodRef.current?.style.setProperty('--rotate-x', '0deg'); }} onClick={bite} aria-label={gone ? 'Try the next bake' : `Take a bite of the ${food.name.toLowerCase()}. ${6-bites.length} bites left.`}>
          <svg viewBox="0 0 900 650" role="img" aria-label={gone ? 'Only crumbs left' : food.name}><defs><mask id={maskId}><rect width="900" height="650" fill="white" />{bites.map(([x,y], i) => <g key={i}><circle cx={x} cy={y} r={gone ? 950 : 105} fill="black" />{[0,1,2,3,4,5].map(n => <circle key={n} cx={x+Math.cos(n*Math.PI/3)*91} cy={y+Math.sin(n*Math.PI/3)*91} r="38" fill="black" />)}</g>)}</mask></defs><image href={image(food.photo)} x="0" y="40" width="900" height="552" preserveAspectRatio="xMidYMid meet" mask={`url(#${maskId})`} />{gone ? [0,1,2,3,4,5,6].map(i => <ellipse key={i} cx={250+i*65} cy={390+(i%2)*12} rx={9-i%3} ry="4" fill="#b2933c" />) : null}</svg>
          <span className="bite-cursor" ref={cursorRef} aria-hidden="true">{gone ? 'NEXT' : 'BITE'}</span>
          <Crumbs burst={burst} />
        </button>
        {!gone ? <div className="food-note" key={`ticket-${food.id}`}><small>LAST FEW</small><b>{food.name}</b><strong>{money(food.price)}</strong><span>out of the oven {clock(food.ready)}</span></div> : <button className="next-bake" onClick={next}>Next bake, please <Arrow /></button>}
      </div>
      <div className="hero-bottom"><div><span className="status"><i />Open daily · 7 am to 6 pm</span><p>A small bakery and coffee shop. Everything is baked here before sunrise and poured to order until the shelves are empty.</p></div><div className="hero-actions"><p className="mono">{gone ? '12:00 · GONE · NEXT ONE COMING' : '05:00 · JUST OUT · GONE BY NOON'}</p><a className="button outline" href="#order">Pre-order <Arrow /></a><a className="button dark" href="#menu">See the menu <Arrow /></a><span className="bite-hint">Go on, tap the bake. Take a bite.</span></div></div>
    </div>
  </section>;
}

const morningSteps = [
  { time: '04:00', title: 'The oven goes on', text: 'The street is still sleeping. We warm the oven, wake the starter, and start a very good morning.', photo: 7, bake: 2 },
  { time: '05:00', title: 'Shaping', text: 'Every fold, twist and little knot is done by hand. Good dough deserves a little time.', photo: 8, bake: 1 },
  { time: '06:10', title: 'Out of the oven', text: 'The first trays come out. Golden edges, a soft centre, and that smell coming down the street.', photo: 9, bake: 0 },
  { time: '07:00', title: 'Doors open', text: 'The coffee is ready. The counter is full. All we need now is you.', photo: 4, bake: 10 },
];

export function Story() {
  const sectionRef = useRef(null), handRef = useRef(null), clockRef = useRef(null), progressRef = useRef(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const section = sectionRef.current;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, target = 0, current = 0, index = 0;
    function tick() {
      frame = 0;
      current += (target-current)*.16;
      if (Math.abs(target-current)<.001) current=target;
      const next = Math.min(3, Math.floor(current*4));
      if (next!==index) { index=next;setStep(next); }
      const times=[4,5,6+10/60,7,7];
      const part=clamp(current*4-index);
      const time=times[index]+(times[index+1]-times[index])*part;
      if (clockRef.current) clockRef.current.textContent=clock(time);
      handRef.current?.style.setProperty('--hand',`${(time-4)*360}deg`);
      handRef.current?.style.setProperty('--hour-hand',`${time*30}deg`);
      progressRef.current?.style.setProperty('--morning-progress',current);
      section.style.setProperty('--story-progress',current);
      if (current!==target) frame=requestAnimationFrame(tick);
    }
    function update() {
      if(preference.matches) { section.classList.remove('story-pinned'); return; }
      section.classList.add('story-pinned');
      const rect=section.getBoundingClientRect();
      target=clamp(-rect.top/Math.max(1,rect.height-innerHeight));
      if(!frame) frame=requestAnimationFrame(tick);
    }
    addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});preference.addEventListener('change',update);update();
    return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',update);removeEventListener('resize',update);preference.removeEventListener('change',update);};
  },[]);
  function choose(index) {
    setStep(index);
    if(reducedMotion()) { if(clockRef.current)clockRef.current.textContent=morningSteps[index].time;handRef.current?.style.setProperty('--hand',`${120+index*270}deg`);return; }
    const element=sectionRef.current;
    const progress=[.015,.345,.675,.99][index];
    scrollTo({top:element.getBoundingClientRect().top+scrollY+(element.offsetHeight-innerHeight)*progress,behavior:'smooth'});
  }
  return <section className="story morning-story" id="story" ref={sectionRef} aria-label="How our morning goes">
    <div className="story-pin"><div className="container story-grid">
      <div className="story-copy"><Eyebrow>05:00 — How the morning goes</Eyebrow><h2>Up at four.<br /><mark>So you can<br />sleep in.</mark></h2><div className="clock-scene"><div className="clock-face" ref={handRef}><span>12</span><span>3</span><span>6</span><span>9</span><i /></div><div><p className="clock-number" ref={clockRef}>04:00</p><small className="mono">STEP {String(step+1).padStart(2,'0')} / 04</small></div></div><div className="morning-steps" ref={progressRef}>{morningSteps.map((s,index)=><button className={step===index?'is-current':''} aria-pressed={step===index} key={s.time} onClick={()=>choose(index)}><span>{s.time}</span><b>{s.title}</b><i /></button>)}</div></div>
      <div className="morning-picture"><div className="morning-photo-stack">{morningSteps.map((s,index)=><img key={s.time} src={image(s.photo)} alt={s.title} className={step===index?'current':''} loading="lazy" />)}</div><img className="morning-cutout" key={step} src={image(morningSteps[step].bake)} alt="" loading="lazy" /></div>
      <div className="morning-caption" key={step}><Eyebrow>{morningSteps[step].time}</Eyebrow><h3>{morningSteps[step].title}</h3><p>{morningSteps[step].text}</p><span className="scroll-cue mono">{step<3?'KEEP SCROLLING ↓':'A GOOD MORNING STARTS HERE'}</span></div>
    </div></div>
  </section>;
}

const statItems=[['1,186','CROISSANTS A WEEK',0,1186,''],['36 h','IN EVERY SOURDOUGH',2,36,' h'],['27','LAYERS OF BUTTER',1,27,''],['0','KEPT FOR TOMORROW',6,0,'']];
export function Numbers() {
  const sectionRef=useRef(null);
  const [eaten,setEaten]=useState([]);
  useEffect(()=>{
    const section=sectionRef.current;
    let frame=0;
    const observer=new IntersectionObserver(entries=>{if(!entries.some(entry=>entry.isIntersecting))return;observer.disconnect();const start=performance.now();const values=[...section.querySelectorAll('[data-count]')];function animate(time){const progress=reducedMotion()?1:clamp((time-start)/1550);const eased=1-Math.pow(1-progress,3);values.forEach((element,index)=>element.textContent=Math.round(statItems[index][3]*eased).toLocaleString('en-US')+statItems[index][4]);if(progress<1)frame=requestAnimationFrame(animate);}frame=requestAnimationFrame(animate);},{threshold:.25});observer.observe(section);return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[]);
  return <section className="numbers animated-count" ref={sectionRef}><div className="container"><Eyebrow>Every crumb counts</Eyebrow><div className="section-heading"><h2>Counted every<br /><mark>morning.</mark></h2><p>One bake a day, at five. These are the<br />numbers we check before the doors open.</p></div><div className="stats">{statItems.map(([n,t,p],i)=><div key={t}><img src={image(p)} alt="" loading="lazy"/><strong data-count={i}>{n}</strong><span>{t}</span></div>)}</div><div className="bake-march">{[5,0,1,6,0].map((photo,index)=><button key={index} className={`march-pastry ${eaten.includes(index)?'eaten':''}`} style={{'--march-index':index}} onClick={()=>setEaten(current=>current.includes(index)?current.filter(x=>x!==index):[...current,index])} aria-label={eaten.includes(index)?'Bring back this bake':'Take a bite of this bake'}><img src={image(photo)} alt="" loading="lazy"/><span className="march-crumbs">••••</span></button>)}</div><div className="crumb-line"><span>05:00 · OUT OF THE OVEN</span><span>GO ON, TAKE A BITE</span><span>12:00 · HALF GONE ALREADY</span></div></div></section>;
}

const cakeOptions=[
  {name:'Strawberry layer cake',photo:3,base:580,serves:'8 to 20',hours:48,flavours:['Strawberry','Raspberry','Lemon'],detail:'Vanilla sponge, strawberry jam and cream.'},
  {name:'Chocolate drip cake',photo:22,base:640,serves:'10 to 24',hours:48,flavours:['Dark chocolate','Salted caramel','Hazelnut'],detail:'Dark chocolate sponge, ganache and a glossy drip.'},
  {name:'Lemon meringue tart',photo:6,base:460,serves:'8 to 12',hours:24,flavours:['Lemon','Lime','Passion fruit'],detail:'Sharp curd and a torched meringue crown.'},
  {name:'Princess cake',photo:23,base:620,serves:'10 to 16',hours:72,flavours:['Classic','Raspberry','Blueberry'],detail:'Sponge, raspberry, vanilla cream and green marzipan.'}
];
export function Cakes({add}) {
  const [cake,setCake]=useState(0),[size,setSize]=useState(8),[flavour,setFlavour]=useState('Strawberry'),[message,setMessage]=useState('Happy birthday'),[nibble,setNibble]=useState(false);
  const active=cakeOptions[cake],total=Math.round(active.base*({8:1,14:1.6,20:2.2}[size]));
  function selectCake(index){setCake(index);setFlavour(cakeOptions[index].flavours[0]);setNibble(false);}
  const maskId=useId();
  return <section className="cakes-section section" id="cakes"><div className="container cakes-layout"><div className="cake-scene-copy"><Eyebrow>10:00 — Cakes to order</Eyebrow><h2>Tell us the day.<br /><mark>We bake the cake.</mark></h2><p>Birthdays, weddings and Fridays. Pick it up from any shop, boxed and ready.</p><div className="cake-links"><small>ALL CAKES</small>{cakeOptions.map((option,i)=><button onClick={()=>selectCake(i)} key={option.name} aria-pressed={cake===i}><b>{option.name}</b><span>from {money(option.base)} · serves {option.serves}</span><Arrow /></button>)}</div></div><div className="cake-scene-visual"><span className="cake-flag">{message||'A little celebration'}</span><button className={`cake-bite ${nibble?'nibbled':''}`} onClick={()=>setNibble(value=>!value)} aria-label={nibble?'Bring back the cake':'Take a bite of the cake'}><svg viewBox="0 0 900 900" key={`${cake}-${nibble}`}><defs><mask id={maskId}><rect width="900" height="900" fill="white"/>{nibble?<g fill="black"><circle cx="600" cy="250" r="105"/><circle cx="540" cy="190" r="44"/><circle cx="620" cy="150" r="44"/><circle cx="690" cy="190" r="44"/><circle cx="700" cy="280" r="44"/><circle cx="650" cy="340" r="44"/></g>:null}</mask></defs><image href={image(active.photo)} width="900" height="900" mask={`url(#${maskId})`} preserveAspectRatio="xMidYMid meet"/></svg></button><svg className="cake-fork" viewBox="0 0 200 70" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" aria-hidden="true"><path d="M190 34H45M45 34C22 34 15 28 8 28M43 34C25 40 17 41 8 41M42 34C25 22 17 18 8 15M42 34C25 46 17 52 8 54"/></svg></div><div className="cake-order-panel"><h3>Build your order</h3><fieldset><legend>CAKE</legend><div className="cake-chips">{cakeOptions.map((option,i)=><button key={option.name} onClick={()=>selectCake(i)} aria-pressed={cake===i}>{option.name}</button>)}</div><p>{active.detail}</p></fieldset><fieldset><legend>SIZE</legend><div className="cake-chips">{[8,14,20].map(n=><button key={n} onClick={()=>setSize(n)} aria-pressed={size===n}>{n} people</button>)}</div></fieldset><fieldset><legend>FLAVOUR</legend><div className="cake-chips">{active.flavours.map(f=><button key={f} onClick={()=>setFlavour(f)} aria-pressed={flavour===f}>{f}</button>)}</div></fieldset><label>MESSAGE ON THE CAKE <small>{30-message.length} letters left</small><input maxLength={30} value={message} onChange={e=>setMessage(e.target.value)}/></label><div className="cake-total"><small>YOUR CAKE</small><strong key={total}>{money(total)}</strong><span className="mono">Order {active.hours} hours ahead · Paid when you collect</span></div><button className="button yellow" onClick={()=>add({id:`customcake-${Date.now()}`,name:`${active.name} · ${size} people · ${flavour}${message?' · '+message:''}`,price:total,photo:active.photo})}>Add this cake to my box <Arrow /></button></div></div></section>;
}
