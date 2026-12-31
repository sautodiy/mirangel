import { useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, Instagram, Mail, Menu, PawPrint, Phone, X, Heart, ShieldCheck, Award, House, Medal, CalendarDays, BadgeCheck } from 'lucide-react';
import { cats, news, siteSettings } from './data/content.js';

const publishedCats = cats.filter((cat) => cat.published);
const visibleCats = publishedCats.filter((cat) => cat.showInCatalog !== false);
const catsBySlug = new Map(publishedCats.map((cat) => [cat.slug, cat]));
const visibleNews = news.filter((item) => item.published);

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="header"><Link className="brand" to="/" onClick={close}><span className="brand-mark" aria-hidden="true"><img src="/images/uploads/%D0%AD%D0%BB%D0%B5%D0%B3%D0%B0%D0%BD%D1%82%D0%BD%D1%8B%D0%B9%20%D0%BA%D0%BE%D1%82%20%D1%81%20%D0%B7%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%B9%20%D0%BA%D0%BE%D1%80%D0%BE%D0%BD%D0%BE%D0%B9.png" alt=""/></span><span>mirangel<small>BRITISH CATTERY</small></span></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Открыть меню">{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav nav-open' : 'nav'}><NavLink to="/cats" onClick={close}>Наши кошки</NavLink><a href="/#about" onClick={close}>О питомнике</a><NavLink to="/news" onClick={close}>Новости</NavLink><a href="/#contacts" onClick={close}>Контакты</a><Link className="nav-cta" to="/cats" onClick={close}>Познакомиться <ArrowRight size={15}/></Link></nav></header>;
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
  return <Link className="cat-card" to={`/cats/${cat.slug}`}><CatVisual cat={cat}/><div className="cat-card-info"><div><h3>{cat.name}</h3><p>{cat.color}{cat.color && cat.sex ? ' · ' : ''}{cat.sex.toLowerCase()}</p></div><span className={cat.status === 'Свободен' ? 'status status-free' : cat.status === 'Резерв' ? 'status status-reserved' : cat.status === 'Продан' ? 'status status-sold' : cat.status === 'Оставлен в питомнике' ? 'status status-home' : 'status'}>{cat.status}</span></div></Link>;
}

function Home() {
  const aboutStats = [
    { Icon: CalendarDays, value: siteSettings.aboutStat1Value || '2021', title: siteSettings.aboutStat1Title || 'Год основания', text: siteSettings.aboutStat1Text || 'Временный пример, заменить на реальный' },
    { Icon: Medal, value: siteSettings.aboutStat2Value || '12+', title: siteSettings.aboutStat2Title || 'Выставочных наград', text: siteSettings.aboutStat2Text || 'Демонстрационное значение' },
    { Icon: BadgeCheck, value: siteSettings.aboutStat3Value || 'WCF', title: siteSettings.aboutStat3Title || 'Породная регистрация', text: siteSettings.aboutStat3Text || 'Временная подпись, требует проверки' },
    { Icon: PawPrint, value: siteSettings.aboutStat4Value || '2', title: siteSettings.aboutStat4Title || 'Типа шерсти', text: siteSettings.aboutStat4Text || 'Короткошёрстные и длинношёрстные' }
  ];
  const aboutValues = [
    { Icon: Heart, title: siteSettings.value1Title || 'Забота и любовь', text: siteSettings.value1Text || 'Тепло, внимание и бережное отношение с первых дней.' },
    { Icon: ShieldCheck, title: siteSettings.value2Title || 'Здоровье и контроль', text: siteSettings.value2Text || 'Внимание к самочувствию, уходу и развитию каждого котёнка.' },
    { Icon: Award, title: siteSettings.value3Title || 'Породные стандарты', text: siteSettings.value3Text || 'Уважение к особенностям и характеру британской породы.' },
    { Icon: House, title: siteSettings.value4Title || 'Поддержка семьи', text: siteSettings.value4Text || 'Остаёмся на связи и после переезда малыша в новый дом.' }
  ];
  return <><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> {siteSettings.tagline || 'Небольшой семейный питомник'}</div><h1>Красота в<br/><em>каждой детали.</em></h1><p className="hero-lead">{siteSettings.heroText || 'Mirangel — мир британских кошек с благородным характером, выразительным взглядом и большим сердцем.'}</p><div className="hero-actions"><Link className="button button-dark" to="/cats">Наши кошки <ArrowRight size={17}/></Link><a className="text-link" href="#about">О питомнике <ArrowDown size={15}/></a></div><div className="hero-note"><span className="note-line"/>Британские короткошёрстные<br/>и длинношёрстные</div></div><div className="hero-art"><img className="hero-cat-photo" src="/images/uploads/%D0%9A%D0%BE%D1%80%D0%BE%D0%BB%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BA%D0%BE%D1%82%20%D0%B2%20%D1%82%D1%91%D0%BF%D0%BB%D0%BE%D0%BC%20%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D1%8C%D0%B5%D1%80%D0%B5.png" alt="Британская кошка питомника Mirangel"/><img className="hero-cat-detail" src="/images/uploads/Kremowa%20i%20szara%20para%20kot%C3%B3w%20w%20przytulnym%20wn%C4%99trzu.png" alt="Ещё одна кошка питомника Mirangel"/><div className="hero-photo-shade"/><div className="hero-caption">A little world<br/>of elegance</div><div className="hero-stamp">RAISED WITH LOVE</div></div><div className="hero-bottom">MIRANGEL CATTERY <span>·</span> RUSSIA</div></section><section className="about-story section" id="about">
  <div className="section-kicker">01 / О питомнике</div>
  <div className="about-story-grid">
    <div className="about-story-media">
      <div className="about-photo-main"><img src="/images/about/mirangel-about.webp" alt="Британская длинношёрстная кошка в уютном светлом интерьере"/><span className="about-photo-label">MIRANGEL / CATTERY</span></div>
      <div className="about-photo-detail"><img src="/images/about/mirangel-about.webp" alt="Портрет кошки питомника Mirangel"/><span>Маленький мир большой нежности</span></div>
      <div className="about-photo-seal"><PawPrint size={17}/><span>RAISED<br/>WITH LOVE</span></div>
    </div>
    <div className="about-story-copy">
      <span className="about-overline">A LITTLE WORLD OF ELEGANCE</span>
      <h2>Тихая роскошь.<br/><em>Настоящая нежность.</em></h2>
      <p className="about-lead">{siteSettings.aboutTitle || 'Мы верим, что характер важнее громких слов, а забота начинается задолго до первой встречи.'}</p>
      <p className="about-description">{siteSettings.aboutText || 'Mirangel — пространство, где британские короткошёрстные и длинношёрстные кошки растут в атмосфере внимания и заботы. Для нас важны здоровье, уравновешенный характер и бережная социализация каждого малыша.'}</p>
      <div className="about-signature"><span className="signature-line"/><span>С теплом, команда Mirangel</span></div>
      <a className="about-contact-button" href="#contacts">Познакомиться с питомником <ArrowRight size={17}/></a>
    </div>
  </div>
  <div className="about-achievements" aria-label="Информация о питомнике">
    {siteSettings.aboutStatsNote && <div className="about-demo-note">{siteSettings.aboutStatsNote}</div>}
    <div className="about-achievements-grid">
      {aboutStats.map(({ Icon, value, title, text }, index) => <article className="about-achievement" key={index}><span className="achievement-icon"><Icon size={28}/></span><div><strong>{value}</strong><h3>{title}</h3><p>{text}</p></div></article>)}
    </div>
  </div>
</section><section className="values-panel" aria-label="Принципы питомника">
  <div className="values-inner">
    <div className="values-intro"><span className="section-kicker">{siteSettings.valuesKicker || 'МИР MIRANGEL'}</span><h2>{(siteSettings.valuesTitle || 'Важное — в каждой детали.').split(' — ')[0]} —<br/><em>{(siteSettings.valuesTitle || 'Важное — в каждой детали.').split(' — ')[1] || 'в каждой детали.'}</em></h2><p>{siteSettings.valuesIntro || 'Забота о питомцах и доверие будущих владельцев — основа нашей работы.'}</p></div>
    <div className="values-grid">
      {aboutValues.map(({ Icon, title, text }, index) => <article className="value-card" key={index}><span className="value-icon"><Icon size={25} strokeWidth={1.35}/></span><h3>{title}</h3><p>{text}</p></article>)}
    </div>
    <span className="values-watermark" aria-hidden="true"><PawPrint size={112} strokeWidth={.7}/></span>
  </div>
</section><section className="featured section"><div className="section-head"><div><div className="section-kicker">02 / Знакомство</div><h2>Наши <em>кошки</em></h2></div><Link className="under-link" to="/cats">Весь каталог <ArrowRight size={15}/></Link></div><div className="cat-grid">{visibleCats.slice(0, 3).map(cat => <CatCard key={cat.slug} cat={cat}/>)}</div></section><section className="quote-band"><span className="quote-mark">“</span><p>Дом там, где тебя встречают<br/><em>мягкими лапами.</em></p><span className="quote-sign">MIRANGEL</span></section><section className="contact section" id="contacts"><div className="section-kicker">03 / Контакты</div><div className="contact-grid"><h2>Будем рады<br/><em>знакомству.</em></h2><div><p className="large-copy">Расскажем о питомнике, наших кошках и планируемых помётах.</p><a className="contact-link" href={`mailto:${siteSettings.email || "hello@mirangel.ru"}`}><Mail size={18}/> {siteSettings.email || "hello@mirangel.ru"}</a>{siteSettings.phone && <a className="contact-link" href={`tel:${siteSettings.phone.replace(/[^+\d]/g, "")}`}><Phone size={18}/> {siteSettings.phone}</a>}{siteSettings.instagram && <a className="contact-link" href={siteSettings.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a>}</div></div></section></>;
}

function CatsPage() {
  const [breed, setBreed] = useState('Все');
  const [status, setStatus] = useState('Все');
  const filtered = useMemo(() => visibleCats.filter(c => (breed === 'Все' || c.breed.includes(breed)) && (status === 'Все' || c.status === status)), [breed, status]);
  return <main className="page section"><div className="section-kicker">КОЛЛЕКЦИЯ / MIRANGEL</div><div className="page-heading"><h1>Наши <em>кошки</em></h1><p>Каждый характер — отдельная история.</p></div><div className="filters"><label>Порода <select value={breed} onChange={e => setBreed(e.target.value)}><option>Все</option><option>короткошёрстная</option><option>длинношёрстная</option></select></label><label>Статус <select value={status} onChange={e => setStatus(e.target.value)}><option>Все</option><option>Свободен</option><option>Резерв</option><option>Продан</option><option>Оставлен в питомнике</option><option>Недоступен</option></select></label><span>{filtered.length} питомца</span></div><div className="cat-grid">{filtered.map(cat => <CatCard key={cat.slug} cat={cat}/>)}</div>{!filtered.length && <p className="empty">По выбранным параметрам пока никого нет.</p>}</main>;
}

function ParentCard({ cat, label, fallback }) {
  if (!cat) return fallback ? <div className="pedigree-parent pedigree-parent-empty"><span>{label}</span><strong>{fallback}</strong><small>Профиль не добавлен</small></div> : null;
  return <Link className="pedigree-parent" to={`/cats/${cat.slug}`}>
    {cat.image ? <img src={cat.image} alt={cat.name}/> : <div className="pedigree-parent-placeholder"><PawPrint size={22}/></div>}
    <span>{label}</span><strong>{cat.name}</strong><small>{[cat.breed, cat.color].filter(Boolean).join(' · ') || 'Питомник Mirangel'}</small>
    <em>Открыть профиль <ArrowRight size={12}/></em>
  </Link>;
}

function CatPage() {
  const { slug } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showAncestors, setShowAncestors] = useState(false);
  const cat = publishedCats.find(item => item.slug === slug);
  if (!cat) return <main className="page section"><h1>Страница не найдена</h1><Link to="/cats" className="under-link">Вернуться в каталог</Link></main>;

  const gallery = [...new Set([cat.image, ...(cat.gallery || [])].filter(Boolean))];
  const mother = cat.parents?.motherSlug ? catsBySlug.get(cat.parents.motherSlug) : null;
  const father = cat.parents?.fatherSlug ? catsBySlug.get(cat.parents.fatherSlug) : null;
  const parentText = value => typeof value === 'string' ? value.trim() : (typeof value === 'number' && value > 0 ? String(value) : '');
  const legacyMother = parentText(cat.parents?.motherName) || (!mother ? parentText(cat.parents?.motherSlug) || parentText(cat.parents?.mother) : '');
  const legacyFather = parentText(cat.parents?.fatherName) || (!father ? parentText(cat.parents?.fatherSlug) || parentText(cat.parents?.father) : '');
  const hasParents = Boolean(mother || father || legacyMother || legacyFather);
  const ancestors = [
    { label: 'Бабушка по маме', cat: mother?.parents?.motherSlug ? catsBySlug.get(mother.parents.motherSlug) : null, fallback: mother?.parents?.motherName || mother?.parents?.mother || cat.maternalGrandmother },
    { label: 'Дедушка по маме', cat: mother?.parents?.fatherSlug ? catsBySlug.get(mother.parents.fatherSlug) : null, fallback: mother?.parents?.fatherName || mother?.parents?.father || cat.maternalGrandfather },
    { label: 'Бабушка по папе', cat: father?.parents?.motherSlug ? catsBySlug.get(father.parents.motherSlug) : null, fallback: father?.parents?.motherName || father?.parents?.mother || cat.paternalGrandmother },
    { label: 'Дедушка по папе', cat: father?.parents?.fatherSlug ? catsBySlug.get(father.parents.fatherSlug) : null, fallback: father?.parents?.fatherName || father?.parents?.father || cat.paternalGrandfather }
  ].filter(item => item.cat || item.fallback);
  const birthDate = formatBirthDate(cat.birthDate);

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
        <span className={cat.status === 'Свободен' ? 'status status-free' : cat.status === 'Резерв' ? 'status status-reserved' : cat.status === 'Продан' ? 'status status-sold' : cat.status === 'Оставлен в питомнике' ? 'status status-home' : 'status'}>{cat.status}</span>
        {cat.description && <p className="large-copy">{cat.description}</p>}
        <dl className="facts">
          {cat.breed && <div><dt>Порода</dt><dd>{cat.breed}</dd></div>}
          {cat.sex && <div><dt>Пол</dt><dd>{cat.sex}</dd></div>}
          {cat.color && <div><dt>Окрас</dt><dd>{cat.color}</dd></div>}
          {birthDate && <div><dt>Дата рождения</dt><dd>{birthDate}</dd></div>}
          {mother && <div><dt>Мама</dt><dd><Link to={`/cats/${mother.slug}`}>{mother.name}</Link></dd></div>}
          {!mother && legacyMother && <div><dt>Мама</dt><dd>{legacyMother}</dd></div>}
          {father && <div><dt>Папа</dt><dd><Link to={`/cats/${father.slug}`}>{father.name}</Link></dd></div>}
          {!father && legacyFather && <div><dt>Папа</dt><dd>{legacyFather}</dd></div>}
        </dl>
        {(cat.pedigree || hasParents || ancestors.length > 0) && <section className="pedigree">
          <div className="pedigree-heading"><div><span className="section-kicker">MIRANGEL / FAMILY</span><h3>Родословная</h3></div><span className="pedigree-generation-count">до 3 поколений</span></div>
          <div className="pedigree-tree">
            <span className="pedigree-label">Первое поколение · родители</span>
            <div className="pedigree-parent-grid">
              <ParentCard cat={mother} label="Мама" fallback={legacyMother}/>
              <ParentCard cat={father} label="Папа" fallback={legacyFather}/>
            </div>
            {ancestors.length > 0 && <><button type="button" className="pedigree-toggle" onClick={() => setShowAncestors(value => !value)}>{showAncestors ? 'Скрыть предков' : 'Показать бабушек и дедушек'} <span>{showAncestors ? '−' : '+'}</span></button>
              {showAncestors && <div className="pedigree-ancestors"><span className="pedigree-label">Второе поколение · предки родителей</span><div className="pedigree-parent-grid">
                {ancestors.map(item => <ParentCard key={item.label} cat={item.cat} label={item.label} fallback={item.fallback}/>)}
              </div></div>}
            </>}
          </div>
          {cat.pedigree && <p className="muted pedigree-note">{cat.pedigree}</p>}
          {cat.pedigreeDocument && <a className="pedigree-document" href={cat.pedigreeDocument} target="_blank" rel="noreferrer"><span><strong>Официальная родословная</strong><small>Открыть прикреплённый документ</small></span><ArrowRight size={17}/></a>}
        </section>}
      </div>
    </div>
    {lightboxIndex !== null && <GalleryLightbox images={gallery} index={lightboxIndex} name={cat.name} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex}/>}
  </main>;
}

function NewsPage() {
  return <main className="page section"><div className="section-kicker">MIRANGEL / JOURNAL</div><div className="page-heading"><h1>Новости и <em>истории</em></h1><p>Жизнь питомника, заметки и важные события.</p></div><div className="news-list">{visibleNews.map(item => <article className="news-item" key={item.slug}><time>{item.date}</time><div><h2>{item.title}</h2><p>{item.excerpt}</p><p className="muted">{item.body}</p></div><ArrowRight/></article>)}</div></main>;
}

function Footer() {
  return <footer className="footer"><Link className="brand brand-footer" to="/"><span className="brand-mark" aria-hidden="true"><img src="/images/uploads/Footer-%D0%97%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%B9%20%D0%BA%D0%BE%D1%80%D0%BE%D0%BB%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BA%D0%BE%D1%82%20%D0%B2%20%D0%BA%D0%BE%D1%80%D0%BE%D0%BD%D0%B5.png" alt=""/></span><span>mirangel<small>BRITISH CATTERY</small></span></Link><p>Британские кошки с любовью и заботой.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} MIRANGEL</span><span>Сделано с заботой о маленьких лапах</span><a href="/admin/">Администрирование</a></div></footer>;
}

export default function App() {
  return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/cats" element={<CatsPage/>}/><Route path="/cats/:slug" element={<CatPage/>}/><Route path="/news" element={<NewsPage/>}/><Route path="*" element={<main className="page section"><h1>Страница не найдена</h1><Link to="/">На главную</Link></main>}/></Routes><Footer/></>;
}