import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Instagram, MapPin, Menu, MessageCircle, MoveRight, X } from 'lucide-react';
import './styles.css';

const store = {
  name: 'Bella Casa', city: 'Alagoinhas', state: 'BA', instagram: '_bellacasa_',
  whatsapp: '', address: 'Alagoinhas, Bahia', mapsUrl: '', openingHours: 'Atendimento personalizado'
};
const waUrl = (message = 'Olá! Conheci a Bella Casa pelo site e gostaria de falar com uma consultora.') =>
  store.whatsapp ? `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}` : '#contato';
const images = {
  hero: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=88',
  story: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85',
  dining: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
  bedroom: 'https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=85',
  vase: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85',
  look: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=88'
};
const categories = [
  ['Sala', 'Conforto que recebe.', images.hero], ['Mesa', 'Ritual para compartilhar.', images.dining],
  ['Quarto', 'Calma para desacelerar.', images.bedroom], ['Decoração', 'Detalhes com intenção.', images.vase],
  ['Organização', 'Beleza que também funciona.', 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=85'],
  ['Presentes', 'Escolhas que aproximam.', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85']
];
const products = [
  ['Vasos decorativos', 'Peças de destaque', images.vase], ['Mesa posta', 'Receber com charme', images.dining], ['Almofadas e tecidos', 'Texturas naturais', 'https://images.unsplash.com/photo-1583845112203-454c7b5d5c6a?auto=format&fit=crop&w=900&q=85']
];
const stories = [
  ['Casa viva', 'Texturas para uma casa acolhedora', images.story], ['Mesa posta', 'Inspiração para receber com cuidado', images.dining], ['Essenciais', 'Tons naturais para uma rotina mais leve', images.bedroom]
];

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        obs.disconnect();
      }
    }, { threshold: .12 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}
function Button({ children = 'Explorar', href = '#contato', light = false }) { return <a className={`button ${light ? 'button--light' : ''}`} href={href}>{children}<ArrowUpRight size={16} /></a>; }
function Header() {
  const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);
  const navItems = [['Ambientes', '#ambientes'], ['Coleções', '#colecoes'], ['Inspirações', '#inspiracoes'], ['Sobre', '#sobre']];
  return <header className={`header ${scrolled ? 'header--solid' : ''}`}><a className="logo" href="#top">bella<span>casa</span></a><nav>{navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><a className="header-contact" href={waUrl()}><MessageCircle size={16} /> Falar com uma consultora</a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <X /> : <Menu />}</button>{open && <div className="mobile-menu">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href={waUrl()} onClick={() => setOpen(false)}>Falar com uma consultora <ArrowUpRight size={16} /></a></div>}</header>;
}
function SectionTitle({ eyebrow, title, text }) { return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>; }
function App() {
  return <div id="top"><Header /><main id="conteudo">
    <section className="hero"><img src={images.hero} alt="Sala elegante com tons naturais e peças decorativas" /><div className="hero-shade" /><div className="hero-content"><p className="eyebrow">Casa • decoração • lifestyle</p><h1>Sua casa.<br /><em>Seu jeito de viver.</em></h1><p className="hero-copy">Peças escolhidas para fazer cada ambiente contar uma história.</p><Button href="#ambientes" light>Explorar ambientes</Button><span className="scroll-cue">Deslize para explorar <MoveRight size={16} /></span></div><span className="hero-place">Alagoinhas · Bahia</span></section>
    <section className="intro wrap" id="sobre"><Reveal><div className="intro-image"><img src={images.story} alt="Detalhe de sala com poltrona, luminária e objetos naturais" /></div></Reveal><Reveal className="intro-copy"><p className="eyebrow">Uma casa com presença</p><h2>Detalhes que mudam o jeito de viver a casa.</h2><p>Na Bella Casa, a curadoria encontra o cotidiano. Há beleza nas peças que acolhem, organizam e dão personalidade aos seus espaços.</p><a className="text-link" href="#colecoes">Conheça nosso olhar <ArrowUpRight size={16} /></a><div className="stats"><div><strong>Curadoria</strong><span>com intenção</span></div><div><strong>Atendimento</strong><span>próximo e atento</span></div></div></Reveal></section>
    <section className="section wrap" id="ambientes"><SectionTitle eyebrow="Para cada canto" title="Encontre inspiração para cada espaço." text="Uma seleção para acompanhar os diferentes momentos da sua casa." /><div className="category-grid">{categories.map(([name, desc, img], i) => <Reveal key={name} className={`category category-${i + 1}`}><a href="#colecoes"><img src={img} alt={`${name}: ${desc}`} /><div><span>{name}</span><p>{desc}</p></div><ArrowUpRight className="card-arrow" size={20} /></a></Reveal>)}</div></section>
    <section className="section dark-section" id="colecoes"><div className="wrap"><SectionTitle eyebrow="Escolhas Bella Casa" title="Peças para transformar ambientes." text="Objetos com textura, forma e propósito, para você compor do seu jeito." /><div className="product-row">{products.map(([name, cat, img]) => <Reveal key={name} className="product"><img src={img} alt={name} loading="lazy" /><p className="eyebrow">{cat}</p><h3>{name}</h3><a href={waUrl(`Olá! Vi a categoria ${name} no site da Bella Casa e gostaria de saber mais informações.`)}>Consultar curadoria <ArrowUpRight size={15} /></a></Reveal>)}</div></div></section>
    <section className="look wrap"><div className="look-photo"><img src={images.look} alt="Ambiente integrado com sofá, mesa e objetos decorativos" loading="lazy" /><span className="hotspot hotspot-a">+</span><span className="hotspot hotspot-b">+</span><span className="hotspot hotspot-c">+</span></div><div className="look-copy"><p className="eyebrow">Componha seu ambiente</p><h2>O todo mora nos detalhes.</h2><p>Uma luminária, um vaso, uma textura. Quando as escolhas conversam, a casa ganha uma nova atmosfera.</p><Button href={waUrl()}>Solicitar curadoria</Button><div className="look-list"><span>01</span><b>Texturas que acolhem</b><span>02</span><b>Formas que equilibram</b><span>03</span><b>Objetos com história</b></div></div></section>
    <section className="section wrap inspiration" id="inspiracoes"><SectionTitle eyebrow="Caderno Bella Casa" title="Inspire sua casa." /><div className="story-row">{stories.map(([cat, title, img]) => <Reveal key={title} className="story-card"><img src={img} alt={title} loading="lazy" /><p className="eyebrow">{cat}</p><h3>{title}</h3><a href={`https://instagram.com/${store.instagram}`} aria-label={`Ver inspiração: ${title}`}>Ver inspiração <ArrowUpRight size={15} /></a></Reveal>)}</div></section>
    <section className="quote"><div className="wrap quote-inner"><p className="eyebrow">Experiência Bella Casa</p><blockquote>Uma curadoria pensada para transformar a casa em um lugar mais bonito, prático e seu.</blockquote><span>Atendimento próximo em Alagoinhas, Bahia</span></div></section>
    <section className="visit wrap" id="contato"><div><p className="eyebrow">Venha nos visitar</p><h2>Tem coisa que só se sente de perto.</h2><p>Conheça a loja, toque nas texturas e converse com uma consultora. Estamos em Alagoinhas, Bahia.</p><Button href={store.mapsUrl || '#contato'}>Como chegar</Button></div><div className="visit-info"><div><MapPin size={18} /><span>{store.address}<small>{store.city} · {store.state}</small></span></div><div><MessageCircle size={18} /><span>Atendimento Bella Casa<small>{store.openingHours}</small></span></div><div><Instagram size={18} /><span>@{store.instagram}<small>Inspiração todos os dias</small></span></div></div></section>
  </main><footer><div className="wrap footer-grid"><div><a className="logo" href="#top">bella<span>casa</span></a><p>Sua casa começa nos detalhes.</p></div><div><p className="eyebrow">Explorar</p><a href="#ambientes">Ambientes</a><a href="#colecoes">Coleções</a><a href="#inspiracoes">Inspirações</a></div><div><p className="eyebrow">Atendimento</p><a href={waUrl()}>Atendimento</a><a href="#contato">Visite a loja</a><a href="#contato">Como chegar</a></div><div><p className="eyebrow">Siga de perto</p><a href={`https://instagram.com/${store.instagram}`}><Instagram size={15} /> @{store.instagram}</a></div></div><div className="wrap footer-bottom"><span>© 2026 Bella Casa</span><span>Alagoinhas · Bahia</span></div></footer><div className="mobile-bottom"><a href={waUrl()}><MessageCircle size={17} /> Chamar no WhatsApp</a><a href="#contato" aria-label="Ver localização"><MapPin size={17} /></a><a href={`https://instagram.com/${store.instagram}`} aria-label="Abrir Instagram"><Instagram size={17} /></a></div></div>;
}
createRoot(document.getElementById('root')).render(<App />);
