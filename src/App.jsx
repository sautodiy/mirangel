import { useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, Instagram, Mail, Menu, PawPrint, Phone, X } from 'lucide-react';
import { cats, news, siteSettings } from './data/content.js';

const visibleCats = cats.filter((cat) => cat.published);
const visibleNews = news.filter((item) => item.published);

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="header"><Link className="brand" to="/" onClick={close}><span className="brand-mark">M</span><span>mirangel<small>BRITISH CATTERY</small></span></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Открыть меню">{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav nav-open' : 'nav'}><NavLink to="/cats" onClick={close}>Наши кошки</NavLink><a href="/#about" onClick={close}>О питомнике</a><NavLink to="/news" onClick={close}>Новости</NavLink><a href="/#contacts" onClick={close}>Контакты</a><Link className="nav-cta" to="/cats" onClick={close}>Познакомиться <ArrowRight size={15}/></Link></nav></header>;
}

function CatVisual({ cat, large = false }) {
  return <div className={large ? 'cat-visual cat-visual-large' : 'cat-visual'}>{cat.image ? <img src={cat.image} alt={cat.name}/> : <div className="cat-placeholder"><PawPrint size={large ? 52 : 38}/><span>Фотография скоро появится</span></div>}<span className="visual-breed">{cat.breed}</span></div>;
}

function GalleryLightbox({ images, index, name, onClose, onChange }) {
  const current = images[index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр фотографий" onClick={onClose}>
    <button className="lightbox-close" onClick={onClose} aria-label="Закрыть"><X size={25}/></button>
    {images.length > 1 && <button className="lightbox-arrow lightbox-prev" onClick={event => { event.stopPropagation(); onChange((index - 1 + images.length) % images.length); }} aria-label="Предыдущее фото">‹</button>}
    <img src={current} alt={name} onClick={event => event.stopPropagation()}/>
    {images.length > 1 && <button className="lightbox-arrow lightbox-next" onClick={event => { event.stopPropagation(); onChange((index + 1) % images.length); }} aria-label="Следующее фото">›</button>}
    <span className="lightbox-count">{index + 1} / {images.length}</span>
  </div>;
}

function formatBirthDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function CatCard({ cat }) {
  return <Link className="cat-card" to={`/cats/${cat.slug}`}><CatVisual cat={cat}/><div className="cat-card-info"><div><h3>{cat.name}</h3><p>{cat.color}{cat.color && cat.sex ? ' · ' : ''}{cat.sex.toLowerCase()}</p></div><span className={cat.status === 'Свободен' ? 'status status-free' : 'status'}>{cat.status}</span></div></Link>;
}

function Home() {
  return <><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> {siteSettings.tagline || 'Небольшой семейный питомник'}</div><h1>Красота в<br/><em>каждой детали.</em></h1><p className="hero-lead">{siteSettings.heroText || 'Mirangel — мир британских кошек с благородным характером, выразительным взглядом и большим сердцем.'}</p><div className="hero-actions"><Link className="button button-dark" to="/cats">Наши кошки <ArrowRight size={17}/></Link><a className="text-link" href="#about">О питомнике <ArrowDown size={15}/></a></div><div className="hero-note"><span className="note-line"/>Британские короткошёрстные<br/>и длинношёрстные</div></div><div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-sun"/><div className="hero-monogram">M</div><div className="hero-caption">A little world<br/>of elegance</div><div className="hero-stamp">EST. WITH LOVE</div></div><div className="hero-bottom">MIRANGEL CATTERY <span>·</span> RUSSIA</div></section><section className="intro section" id="about"><div className="section-kicker">01 / О питомнике</div><div className="intro-grid"><h2>Тихая роскошь.<br/><em>Настоящая нежность.</em></h2><div><p className="large-copy">{siteSettings.aboutTitle || 'Мы верим, что характер важнее громких слов, а забота начинается задолго до первой встречи.'}</p><p className="muted">{siteSettings.aboutText || 'В Mirangel растут британские короткошёрстные и длинношёрстные кошки. Мы уделяем внимание здоровью, темпераменту и бережной социализации каждого малыша.'}</p><a className="under-link" href="#contacts">Связаться с нами <ArrowRight size={15}/></a></div></div></section><section className="featured section"><div className="section-head"><div><div className="section-kicker">02 / Знакомство</div><h2>Наши <em>кошки</em></h2></div><Link className="under-link" to="/cats">Весь каталог <ArrowRight size={15}/></Link></div><div className="cat-grid">{visibleCats.slice(0, 3).map(cat => <CatCard key={cat.slug} cat={cat}/>)}</div></section><section className="quote-band"><span className="quote-mark">“</span><p>Дом там, где тебя встречают<br/><em>мягкими лапами.</em></p><span className="quote-sign">MIRANGEL</span></section><section className="contact section" id="contacts"><div className="section-kicker">03 / Контакты</div><div className="contact-grid"><h2>Будем рады<br/><em>знакомству.</em></h2><div><p className="large-copy">Расскажем о питомнике, наших кошках и планируемых помётах.</p><a className="contact-link" href={`mailto:${siteSettings.email || "hello@mirangel.ru"}`}><Mail size={18}/> {siteSettings.email || "hello@mirangel.ru"}</a>{siteSettings.phone && <a className="contact-link" href={`tel:${siteSettings.phone.replace(/[^+\d]/g, "")}`}><Phone size={18}/> {siteSettings.phone}</a>}{siteSettings.instagram && <a className="contact-link" href={siteSettings.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a>}</div></div></section></>;
}

function CatsPage() {
  const [breed, setBreed] = useState('Все');
  const [status, setStatus] = useState('Все');
  const filtered = useMemo(() => visibleCats.filter(c => (breed === 'Все' || c.breed.includes(breed)) && (status === 'Все' || c.status === status)), [breed, status]);
  return <main className="page section"><div className="section-kicker">КОЛЛЕКЦИЯ / MIRANGEL</div><div className="page-heading"><h1>Наши <em>кошки</em></h1><p>Каждый характер — отдельная история.</p></div><div className="filters"><label>Порода <select value={breed} onChange={e => setBreed(e.target.value)}><option>Все</option><option>короткошёрстная</option><option>длинношёрстная</option></select></label><label>Статус <select value={status} onChange={e => setStatus(e.target.value)}><option>Все</option><option>Свободен</option><option>Резерв</option><option>Дома</option></select></label><span>{filtered.length} питомца</span></div><div className="cat-grid">{filtered.map(cat => <CatCard key={cat.slug} cat={cat}/>)}</div>{!filtered.length && <p className="empty">По выбранным параметрам пока никого нет.</p>}</main>;
}

function CatPage() {
  const { slug } = useParams();
  const cat = visibleCats.find(item => item.slug === slug);
  if (!cat) return <main className="page section"><h1>Страница не найдена</h1><Link to="/cats" className="under-link">Вернуться в каталог</Link></main>;

  const gallery = [...new Set([cat.image, ...(cat.gallery || [])].filter(Boolean))];
  const parents = cat.parents || {};
  const hasParents = Boolean(parents.mother || parents.father);
  const birthDate = formatBirthDate(cat.birthDate);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const grandparents = [
    { label: 'Бабушка по маме', value: cat.maternalGrandmother },
    { label: 'Дедушка по маме', value: cat.maternalGrandfather },
    { label: 'Бабушка по папе', value: cat.paternalGrandmother },
    { label: 'Дедушка по папе', value: cat.paternalGrandfather }
  ].filter(item => item.value);

  return <main className="page section">
    <Link to="/cats" className="under-link">← Все кошки</Link>
    <div className="detail-grid">
      <div className="detail-media">
        <CatVisual cat={cat} large/>
        {gallery.length > 1 && <div className="cat-gallery" aria-label="Фотогалерея">
          {gallery.map((src, index) => <button className="gallery-photo" type="button" onClick={() => setLightboxIndex(index)} key={src} aria-label={`Открыть фотографию ${index + 1}`}>
            <img src={src} alt={`${cat.name}, фотография ${index + 1}`}/>
          </button>)}
        </div>}
      </div>
      <div className="detail-copy">
        <div className="section-kicker">MIRANGEL / PROFILE</div>
        <h1>{cat.name}</h1>
        <span className={cat.status === 'Свободен' ? 'status status-free' : 'status'}>{cat.status}</span>
        {cat.description && <p className="large-copy">{cat.description}</p>}
        <dl className="facts">
          {cat.breed && <div><dt>Порода</dt><dd>{cat.breed}</dd></div>}
          {cat.sex && <div><dt>Пол</dt><dd>{cat.sex}</dd></div>}
          {cat.color && <div><dt>Окрас</dt><dd>{cat.color}</dd></div>}
          {birthDate && <div><dt>Дата рождения</dt><dd>{birthDate}</dd></div>}
          {parents.mother && <div><dt>Мама</dt><dd>{parents.mother}</dd></div>}
          {parents.father && <div><dt>Папа</dt><dd>{parents.father}</dd></div>}
        </dl>
        {(cat.pedigree || hasParents || grandparents.length) && <section className="pedigree">
          <h3>Родословная</h3>
          {cat.pedigree && <p className="muted">{cat.pedigree}</p>}
          {(hasParents || grandparents.length > 0) && <div className="pedigree-tree">
            <div className="pedigree-generation"><span className="pedigree-label">Родители</span><div className="pedigree-pair">
              {parents.mother && <div className="pedigree-node"><small>Мама</small>{parents.mother}</div>}
              {parents.father && <div className="pedigree-node"><small>Папа</small>{parents.father}</div>}
            </div></div>
            {grandparents.length > 0 && <div className="pedigree-generation"><span className="pedigree-label">Предыдущее поколение</span><div className="pedigree-pair">
              {grandparents.map(item => <div className="pedigree-node" key={item.label}><small>{item.label}</small>{item.value}</div>)}
            </div></div>}
          </div>}
        </section>}
        <a className="button button-dark" href={`mailto:${siteSettings.email || "hello@mirangel.ru"}?subject=Вопрос%20о%20котёнке`}>Узнать о котёнке <ArrowRight size={16}/></a>
      </div>
    </div>
    {lightboxIndex !== null && <GalleryLightbox images={gallery} index={lightboxIndex} name={cat.name} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex}/>}
  </main>;
}

function NewsPage() {
  return <main className="page section"><div className="section-kicker">MIRANGEL / JOURNAL</div><div className="page-heading"><h1>Новости и <em>истории</em></h1><p>Жизнь питомника, заметки и важные события.</p></div><div className="news-list">{visibleNews.map(item => <article className="news-item" key={item.slug}><time>{item.date}</time><div><h2>{item.title}</h2><p>{item.excerpt}</p><p className="muted">{item.body}</p></div><ArrowRight/></article>)}</div></main>;
}

function Footer() {
  return <footer className="footer"><Link className="brand brand-footer" to="/"><span className="brand-mark">M</span><span>mirangel<small>BRITISH CATTERY</small></span></Link><p>Британские кошки с любовью и заботой.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} MIRANGEL</span><span>Сделано с заботой о маленьких лапах</span><a href="/admin/">Администрирование</a></div></footer>;
}

export default function App() {
  return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/cats" element={<CatsPage/>}/><Route path="/cats/:slug" element={<CatPage/>}/><Route path="/news" element={<NewsPage/>}/><Route path="*" element={<main className="page section"><h1>Страница не найдена</h1><Link to="/">На главную</Link></main>}/></Routes><Footer/></>;
}