import { useId, useRef, useState } from 'react';
import { image, journal } from './data';
import { clamp } from './motion';

const Arrow = () => <span aria-hidden="true">↗</span>;
const Eyebrow = ({ children }) => <p className="eyebrow"><i />{children}</p>;

export function BrewGuide() {
  const [cups, setCups] = useState(2);
  return <div className="brew-guide"><div><h3>Brew guide</h3><p>How much coffee for how many cups.</p></div><label>CUPS <input type="range" min="1" max="8" value={cups} onChange={event => setCups(Number(event.target.value))} /><output>{cups} {cups === 1 ? 'CUP' : 'CUPS'}</output></label><div className="brew-numbers" aria-live="polite"><span><strong>{Math.round(cups * 250 / 16)}</strong><small>G COFFEE</small></span><span><strong>{cups * 250}</strong><small>ML WATER</small></span><span><strong>1:16</strong><small>RATIO</small></span></div></div>;
}

const notes = [
  { name: 'Anna L.', location: 'Södermalm regular', source: 'GOOGLE', quote: 'I plan my mornings around the cinnamon buns. If you come after ten they are gone.', order: 'Cinnamon bun + flat white', photo: 1, x: 2, y: 100, rotate: -7 },
  { name: 'Jonas B.', location: 'Vasastan', source: 'GOOGLE', quote: 'The best sourdough in Stockholm. I have stopped baking my own.', order: 'Country sourdough', photo: 2, x: 22, y: 270, rotate: 4 },
  { name: 'Mei T.', location: 'Visiting from Osaka', source: 'TRIPADVISOR', quote: 'A proper matcha latte, whisked in front of me. I came back three days in a row.', order: 'Matcha latte', photo: 20, x: 51, y: 260, rotate: -3 },
  { name: 'Sara K.', location: 'Östermalm', source: 'GOOGLE', quote: 'They made our wedding cake and people still ask me about it.', order: 'Princess cake for 60', photo: 23, x: 75, y: 110, rotate: 6 },
  { name: 'David R.', location: 'Södermalm', source: 'YELP', quote: 'Warm croissant, strong coffee, nobody rushing you. That is the whole idea.', order: 'Butter croissant + filter', photo: 0, x: 42, y: 0, rotate: -8 },
];

function ReviewNote({ note, index, board, bringToFront }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  function start(event) {
    if (event.button !== 0 || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, offset, rect };
    event.currentTarget.setPointerCapture(event.pointerId);
    bringToFront();
  }
  function move(event) {
    if (!drag.current || drag.current.pointer !== event.pointerId) return;
    const bounds = board.current.getBoundingClientRect(), initial = drag.current;
    setOffset({ x: initial.offset.x + clamp(event.clientX - initial.x, bounds.left - initial.rect.left, bounds.right - initial.rect.right), y: initial.offset.y + clamp(event.clientY - initial.y, bounds.top - initial.rect.top, bounds.bottom - initial.rect.bottom) });
  }
  return <article className="review-note" tabIndex="0" aria-label={`Note from ${note.name}. Use arrow keys to move this note.`} style={{ '--note-x': `${note.x}%`, '--note-y': `${note.y}px`, '--note-rotate': `${note.rotate}deg`, '--drag-x': `${offset.x}px`, '--drag-y': `${offset.y}px` }} onPointerDown={start} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }} onKeyDown={event => {
    const directions = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
    if (!directions[event.key]) return;
    event.preventDefault(); bringToFront();
    const bounds = board.current.getBoundingClientRect(), rect = event.currentTarget.getBoundingClientRect(), [x, y] = directions[event.key];
    setOffset(current => ({ x: current.x + clamp(x, bounds.left - rect.left, bounds.right - rect.right), y: current.y + clamp(y, bounds.top - rect.top, bounds.bottom - rect.bottom) }));
  }} data-note={index}><div className="note-rating"><span aria-label="5 out of 5 stars">★★★★★</span><small>{note.source}</small></div><blockquote>{note.quote}</blockquote><div className="note-author"><b>{note.name}</b><span>{note.location}</span></div><div className="note-order"><img src={image(note.photo)} alt="" loading="lazy"/><div><small>ORDERED</small><span>{note.order}</span></div></div></article>;
}

export function Reviews() {
  const board = useRef(null);
  const [front, setFront] = useState(0);
  return <section className="reviews section" id="notes"><div className="container"><Eyebrow>What people say</Eyebrow><div className="section-heading"><h2>Notes left<br /><mark>on the counter.</mark></h2><div><p>Nobody asked for these. People write them on napkins and leave them by the till.</p><small className="review-reference">Sample notes from the reference bakery</small></div></div><div className="notes-board" ref={board} style={{ '--front-note': front }}><span className="coffee-ring" aria-hidden="true"/>{notes.map((note, index) => <div className={`note-layer ${front === index ? 'note-front' : ''}`} key={note.name}><ReviewNote note={note} index={index} board={board} bringToFront={() => setFront(index)} /></div>)}</div><p className="notes-hint mono"><span className="desktop-notes-hint">↔ DRAG THE NOTES AROUND · Arrow keys work too</span><span className="phone-notes-hint">FIVE NOTES FROM THE COUNTER</span></p></div></section>;
}

const articleMeta = [
  { tag: 'BAKERY', meta: 'SEP 26, 2026 · 4 MIN · ELIN, HEAD BAKER', summary: 'A croissant is best in its first three hours. So the oven goes on at four.' },
  { tag: 'GUIDE', meta: 'SEP 12, 2026 · 3 MIN · FIKA BAKERY', summary: 'Cut side down, no fridge, and what to do on day five.' },
  { tag: 'COFFEE BAR', meta: 'AUG 30, 2026 · 5 MIN · KENJI, BAR LEAD', summary: 'Grade, water temperature and why we whisk every cup by hand.' },
];
export function JournalSection({ onOpen }) {
  return <section className="journal section" id="journal"><div className="container"><Eyebrow>From the bakery</Eyebrow><div className="section-heading"><h2>Flour on<br /><mark>the keyboard.</mark></h2><div><p>Notes from the people who get up at four.</p><button className="text-button" onClick={event => onOpen(journal[0], event.currentTarget)}>All stories <Arrow /></button></div></div><div className="journal-stories">{journal.map((post, index) => <button className={index === 0 ? 'journal-feature' : 'journal-small'} key={post.title} onClick={event => onOpen(post, event.currentTarget)}><div className="journal-photo"><img src={image(post.photo)} alt="" loading="lazy"/><small>{articleMeta[index].tag}</small></div><div className="journal-copy"><small>{articleMeta[index].meta}</small><h3>{post.title}</h3><p>{articleMeta[index].summary}</p><span className="story-link">Read the story <Arrow /></span></div></button>)}</div></div></section>;
}

const questions = [
  ['Ordering', 'Can I preorder for the morning?', 'Yes. Build a box and choose a shop and pickup time. In this recreation, your selection stays in this browser. No real bakery order or payment is sent.'],
  ['Cakes', 'How far ahead do I order a cake?', 'Allow 48 hours for strawberry and chocolate cakes, 24 hours for lemon tart and 72 hours for princess cake. For a wedding, the reference bakery recommends about a month. The cake builder shows the lead time for your selection.'],
  ['Menu', 'Do you list allergens?', 'Yes. Select a bake to see its allergens, or open the full menu. Items can share preparation equipment; ask a real bakery directly about dietary needs.'],
  ['Menu', 'Is there anything vegan?', 'Country sourdough, seeded rye, sea salt cookie, black coffee and avocado toast are vegan. The full menu has a vegan-only filter.'],
  ['Menu', 'Why are things sold out by noon?', 'One fresh bake each morning means a small counter, not an endless one. Try the arrival-time slider to see which bakes are still available.'],
  ['Ordering', 'Do you cater for offices?', 'The reference bakery offers office breakfasts and larger boxes. You can explore a sample box here; catering enquiries and orders are not sent from this demo.'],
  ['Ordering', 'Can I buy your coffee beans?', 'Yes. Explore the four coffees and add a 250 g bag to your sample box. The brew guide helps you work out the coffee and water for your cups.'],
  ['Shops', 'Can I work from the shop?', 'The reference Vasastan shop has a laptop-friendly window bar. Check the locations above for the different spaces and opening hours.'],
];
export function FAQSection({ contact }) {
  const [category, setCategory] = useState('All');
  const id = useId();
  const filtered = questions.filter(([group]) => category === 'All' || group === category);
  return <section className="faq section" id="faq"><div className="container faq-grid"><div className="faq-intro"><Eyebrow>Good to know</Eyebrow><h2>Before you<br /><mark>come by.</mark></h2><p>The short answers.<br />For anything else, write to us.</p><div className="faq-contact mono">STILL HUNGRY?<button onClick={contact}>Write to hej@fikabakery.co <Arrow /></button></div></div><div className="faq-content"><div className="faq-tabs" role="group" aria-label="Question categories">{['All', 'Ordering', 'Cakes', 'Menu', 'Shops'].map(group => <button key={group} onClick={() => setCategory(group)} aria-pressed={category === group} aria-controls={id}>{group} <small>{group === 'All' ? questions.length : questions.filter(([type]) => type === group).length}</small></button>)}</div><div id={id} className="faq-questions">{filtered.map(([group, question, answer]) => <details key={question}><summary><span>{question}</span><i aria-hidden="true">+</i></summary><p>{answer}</p><small>{group.toUpperCase()}</small></details>)}</div></div></div></section>;
}

export function Footer({ contact, info }) {
  const [bites, setBites] = useState([]);
  const mask = useId();
  function bite(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const point = event.detail === 0 ? [300 + bites.length * 127 % 950, 240 + bites.length % 2 * 100] : [(event.clientX - rect.left) / rect.width * 1520, (event.clientY - rect.top) / rect.height * 560];
    setBites(current => current.length >= 20 ? [] : [...current, point]);
  }
  return <footer className="reference-footer"><div className="container"><div className="footer-links"><div className="footer-brand"><a className="logo" href="#top"><span className="cookie-logo" aria-hidden="true">●</span>Fika</a><p>Baked at five. Gone by noon.<br />A small bakery, a good cup,<br />and a proper pause.</p><a className="button yellow" href="#order">Pre-order for the morning <Arrow /></a></div><div><h3>EAT & DRINK</h3><a href="#menu">Menu</a><a href="#order">Order ahead</a><a href="#cakes">Cakes to order</a><a href="#coffee">Coffee beans</a><button onClick={contact}>Catering</button></div><div><h3>VISIT</h3><a href="#locations">Södermalm <small>OPEN</small></a><a href="#locations">Vasastan <small>OPEN</small></a><a href="#locations">Östermalm <small>OPEN</small></a></div><div><h3>FIKA</h3><a href="#story">About</a><a href="#journal">Journal</a><button onClick={contact}>Jobs</button><button onClick={contact}>Contact</button></div><div><h3>LEGAL</h3>{['Privacy', 'Terms', 'Cookies'].map(label => <button key={label} onClick={event => info(label, event.currentTarget)}>{label}</button>)}</div></div><div className="footer-address mono"><span>Nytorgsgatan 31, 116 40 Stockholm</span><button onClick={contact}>hej@fikabakery.co <Arrow /></button><span>INSTAGRAM · TIKTOK · FACEBOOK</span></div><div className="footer-bite-heading"><span className="mono">GO ON, TAKE A BITE ↓</span>{bites.length ? <button onClick={() => setBites([])}>Fresh wordmark ↺</button> : null}</div><button className="footer-bite" onClick={bite} aria-label={`Take a bite of the Fika wordmark. ${bites.length} bites taken.`}><svg viewBox="0 0 1520 560" aria-hidden="true"><defs><mask id={mask}><rect width="1520" height="560" fill="white"/>{bites.map(([x, y], index) => <g key={index} fill="black"><circle cx={x} cy={y} r="66"/>{[0, 1, 2, 3, 4, 5].map(n => <circle key={n} cx={x + Math.cos(n * Math.PI / 3) * 59} cy={y + Math.sin(n * Math.PI / 3) * 59} r="23"/>)}</g>)}</mask></defs><text x="760" y="470" textAnchor="middle" textLength="1460" lengthAdjust="spacingAndGlyphs" fontFamily="Caprasimo, Georgia, serif" fontSize="605" fill="currentColor" mask={`url(#${mask})`}>Fika</text></svg></button><div className="footer-bottom mono"><span>© {new Date().getFullYear()} Fika · A React recreation</span><span>Baked at five. Gone by noon.</span><a className="button outline" href="#top">Back to top ↑</a></div></div></footer>;
}
