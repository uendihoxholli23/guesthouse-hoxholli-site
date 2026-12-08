'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { T } from '../lib/i18n';
import site from '../data/site.json';
import menu from '../data/menu.json';
import area from '../data/area.json';

const WA = 'https://wa.me/355683930039';
const MAPS = 'https://maps.app.goo.gl/Gnz9X8YHvhcMNP15A';
const fmt = d => d.split('-').reverse().join('/');
const FACS = [['🛏️','c1'],['🌿','c2'],['🌄','c3'],['🚗','c4'],['📶','c5']];
const L = (o, lang) => typeof o === 'string' ? o : (o?.[lang] || o?.en || '');
const month = d => +d.slice(5, 7);
const nightPrice = (d, g) => site.prices[g];
const addDay = d => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };
// every external link opens in a new tab
const X = ({ children, ...p }) => <a target="_blank" rel="noopener noreferrer" {...p}>{children}</a>;

function Photo({ p, i, lang, open }) {
  const [err, setErr] = useState(false);
  const label = L(p.label, lang);
  return (
    <button type="button" className={'ph rv' + (i === 0 ? ' big' : '')} onClick={() => !err && open(i)} aria-label={label}>
      {!err && <Image src={'/photos/' + p.file} alt={label} fill sizes="(max-width:640px) 100vw, 50vw" onError={() => setErr(true)} />}
      <span>{label}</span>
    </button>
  );
}

export default function Site({ reviews = [], rating, count, booked = [], rate = site.lekRate }) {
  const [lang, setLang] = useState('en');
  const [ci, setCi] = useState(''), [co, setCo] = useState(''), [gu, setGu] = useState('2'), [nm, setNm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false), [scrolled, setScrolled] = useState(false), [lb, setLb] = useState(null);
  const [rc, setRc] = useState(0);

  useEffect(() => {
    const s = localStorage.getItem('lang');
    if (s && T[s]) setLang(s); else if (navigator.language?.toLowerCase().startsWith('sq')) setLang('sq');
    const sc = () => setScrolled(window.scrollY > 30);
    sc(); window.addEventListener('scroll', sc, { passive: true });
    return () => window.removeEventListener('scroll', sc);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [reviews]);
  useEffect(() => {
    if (lb === null) return;
    const n = site.photos.length;
    const k = e => { if (e.key === 'Escape') setLb(null); if (e.key === 'ArrowRight') setLb(v => (v + 1) % n); if (e.key === 'ArrowLeft') setLb(v => (v - 1 + n) % n); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [lb]);

  const t = T[lang];
  const today = new Date().toISOString().slice(0, 10);
  const bad = ci && co && booked.some(b => ci < b.end && co > b.start);
  const cur = site.currency, pr = site.prices;
  const minP = Math.min(...Object.values(pr));
  const days = []; if (ci && co) { for (let d = ci; d < co && days.length < 366; d = addDay(d)) days.push(d); }
  const nights = days.length;
  const closed = days.some(d => !site.openMonths.includes(month(d)));
  const total = days.reduce((a, d) => a + nightPrice(d, +gu), 0);
  const fullName = nm.trim().split(/\s+/).filter(Boolean).length >= 2;
  const blocked = bad || closed || !fullName;
  const fx = v => `≈ ${(Math.round(v * rate / 10) * 10).toLocaleString('en-US')} L`;
  const msg = `${t.m_hi}${nm ? t.m_iam + nm : ''}${t.m_want}${ci && co ? t.m_from + fmt(ci) + t.m_to + fmt(co) : ''}${t.m_for}${gu}${t.m_g}`;
  const txt = r => typeof r.text === 'string' ? r.text : (r.text[lang] || r.text.en);
  const hasMenu = menu.categories?.length > 0;
  const go = () => setMenuOpen(false);
  const links = [['#rooms', t.n_rooms], ...(hasMenu ? [['#menu', t.n_menu]] : []), ['#area', t.n_area], ['#reviews', t.n_rev], ['#info', t.n_info]];
  const slide = d => { const el = document.getElementById('car'); el?.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' }); };

  return (<>
    <header className={'top' + (scrolled || menuOpen ? ' solid' : '')}><nav className="pillnav">
      <a className="logo" href="#top">Guesthouse Hoxholli</a>
      <div className={'links' + (menuOpen ? ' open' : '')}>
        {links.map(([h, l]) => <a key={h} href={h} onClick={go}>{l}</a>)}
        <a className="pill" href="#top" onClick={go}>{t.n_book}</a>
        <span className="lang">{['en', 'sq'].map(l => (
          <button key={l} className={lang === l ? 'on' : ''} onClick={() => { setLang(l); localStorage.setItem('lang', l); }}>{l.toUpperCase()}</button>
        ))}</span>
      </div>
      <a className="mbook" href="#top">{t.n_book}</a>
      <button className="burger" aria-label="Menu" onClick={() => setMenuOpen(o => !o)}><i /><i /><i /></button>
    </nav></header>

    <div className="hero" id="top">
      <Image src={'/photos/' + site.hero} alt="" fill priority sizes="100vw" className="herobg" onError={e => { e.currentTarget.style.display = 'none'; }} />
      <div className="shade" />
      <div className="wrap hero-in">
        <span className="chip">📍 Gramsh · Albania{rating ? ` · ★ ${rating.toFixed(1)}` : ''}</span>
        <h1>Guesthouse Hoxholli</h1>
        <p>{t.h_sub}</p>
        <div className="bookbar">
      <h2>{t.b_h}</h2><p className="muted bp">{t.b_p}</p>
      <div className="form">
        <label>{t.f_ci}<input type="date" min={today} value={ci} onChange={e => { setCi(e.target.value); if (co && co <= e.target.value) setCo(''); }} /></label>
        <label>{t.f_co}<input type="date" min={ci || today} value={co} onChange={e => setCo(e.target.value)} /></label>
        <label>{t.f_gu}<select value={gu} onChange={e => setGu(e.target.value)}>{['1','2','3','4'].map(n => <option key={n}>{n}</option>)}</select></label>
        <label>{t.f_nm}<input type="text" required autoComplete="name" placeholder={t.f_nmp} value={nm} onChange={e => setNm(e.target.value)} /></label>
      </div>
      <p className="muted" style={{ fontSize: 14, margin: '0 0 8px' }}>{t.f_max}</p>
      {nights > 0 && !bad && !closed && <p className="total">{t.p_est}: <b>{cur}{total}</b> ({fx(total)}) · {nights} {t.p_nights}</p>}
      {bad && <p className="warn">{t.f_na}</p>}
      {closed && !bad && <p className="warn">{t.f_closed}</p>}
      {!fullName && <p className="hint">{t.f_need}</p>}
      <X className={'btn wa' + (blocked ? ' off' : '')} aria-disabled={blocked} href={blocked ? '#top' : `${WA}?text=${encodeURIComponent(msg)}`}>{t.b_send}</X>
      <p className="muted" style={{ fontSize: 14 }}>{t.b_q} <X className="ln" href={WA}>+355 68 393 0039</X></p>
    
        </div>
        <div className="chips">{FACS.map(([i, k]) => <span key={k}>{i} {t[k + 'h']}</span>)}<span>📅 {t.p_open}</span></div>
      </div>
    </div>

    <section id="stay"><div className="wrap">
      <h2 className="rv">{t.s_h}</h2><p className="muted rv">{t.s_p}</p>
      <div className="grid">{FACS.map(([i, k]) => (
        <div className="card rv" key={k}><span className="ico">{i}</span><h3>{t[k + 'h']}</h3><p>{t[k + 'p']}</p></div>
      ))}</div>
    </div></section>

    <section className="band" id="rooms"><div className="wrap">
      <h2 className="rv">{t.g_h}</h2><p className="muted rv">{t.g_p}</p>
      <div className="gal">{site.photos.map((p, i) => <Photo key={p.file} p={p} i={i} lang={lang} open={setLb} />)}</div>
      <div className="card price rv">
        <div className="big-price"><small>{t.p_from}</small> {cur}{minP} <small>{t.p_night}</small></div>
        <p className="lekp">{fx(minP)} {t.p_night}</p>
        <div className="seasons">
          <div>{[1, 2, 3, 4].map(g => <span key={g} className="gp"><i>{g} {g === 1 ? t.p_g1 : t.p_gn}</i><em>{cur}{pr[g]} <small>{fx(pr[g])}</small></em></span>)}</div>
        </div>
        <p>{t.p_gnote}</p><p>📅 {t.p_open}</p><p>{t.p_note}</p><p style={{ fontSize: 13 }}>{t.p_fx}</p>
      </div>
    </div></section>

    {hasMenu && (
      <section id="menu"><div className="wrap">
        <h2 className="rv">{t.mn_h}</h2><p className="muted rv">{t.mn_p}</p>
        <div className="dishes">{menu.categories.flatMap(c => c.items).map((it, j) => (
          <article className="dish rv" key={j}>
            <div className="dimg">{it.photo && <Image src={'/photos/' + it.photo} alt={L(it.name, lang)} fill sizes="(max-width:640px) 100vw, 340px" />}</div>
            <div className="dbody">
              <div className="dtop"><h3>{L(it.name, lang)}</h3><span className="dpill">{cur}{it.price} · {it.people} {t.mn_ppl}</span></div>
              <p>{L(it.desc, lang)}</p>
              <p className="lekp2">{fx(it.price)}</p>
              <X className="btn wa sm" href={`${WA}?text=${encodeURIComponent(t.mm_a + L(it.name, lang) + ' (' + cur + it.price + ', ' + it.people + ' ' + t.mn_ppl + ')' + t.mm_b)}`}>{t.mn_order}</X>
            </div>
          </article>
        ))}</div>
        <div className="note rv"><b>⏱️ {t.mn_note}</b><br />{t.mn_all}</div>
      </div></section>
    )}

    <section className={hasMenu ? 'band' : ''} id="area"><div className="wrap"><h2 className="rv">{t.a_h}</h2><p className="muted rv">{t.a_p}</p>
      <div className="grid places">{area.places.map((p, i) => (
        <div className="card rv" key={i}><span className="ico">{p.icon}</span><h3>{L(p.name, lang)}</h3><p>{L(p.desc, lang)}</p>
          <X className="ln" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.q)}`}>{t.a_map} →</X></div>
      ))}</div>
    </div></section>

    <section className={hasMenu ? '' : 'band'} id="reviews"><div className="wrap">
      <h2 className="rv">{t.r_h}</h2>
      {rating && <p className="muted">★ {rating.toFixed(1)} · {count} {t.r_n}</p>}
      {reviews.length > 0 && (<>
        <div className="car" id="car">{reviews.map((r, i) => (
          <div className="card" key={i}>
            {r.rating && <div className="stars">{'★'.repeat(r.rating)}</div>}
            <p style={{ color: 'var(--text)' }}>“{txt(r)}”</p>
            <h3 style={{ marginTop: 10 }}>{r.name}{r.from ? ', ' + r.from : ''}</h3>
            <p>{[r.src, r.when].filter(Boolean).join(' · ')}</p>
          </div>
        ))}</div>
        {reviews.length > 1 && <div className="revnav">
          <button aria-label="Previous" onClick={() => slide(-1)}>‹</button>
          <button aria-label="Next" onClick={() => slide(1)}>›</button>
        </div>}
      </>)}
      <div className="card rv" style={{ marginTop: 22, textAlign: 'center' }}>
        <h3>{t.r_t}</h3><p style={{ marginBottom: 14 }}>{t.r_p}</p>
        <X className="btn" href={MAPS}>{t.r_g}</X>
        <X className="btn ghost-d" href={`${WA}?text=${encodeURIComponent(t.m_fb)}`}>{t.r_w}</X>
      </div>
    </div></section>

    <section id="info"><div className="wrap"><h2 className="rv">{t.i_h}</h2>
      <div className="rules">
        <div className="card rv"><h3>{t.i1h}</h3><p>{t.i1p}</p></div>
        <div className="card rv"><h3>{t.i2h}</h3><p>{t.i2p}</p></div>
        <div className="card rv"><h3>{t.o_h}</h3><p>{t.p_open}</p></div>
        <div className="card rv"><h3>{t.i3h}</h3><p>{t.i3p}<br /><X className="ln" href={MAPS}>{t.i3l}</X></p></div>
      </div>
    </div></section>


    <footer><div className="wrap">© {new Date().getFullYear()} Guesthouse Hoxholli · Gramsh, Albania</div></footer>
    <X className="btn wa fab" aria-label="WhatsApp" href={`${WA}?text=${encodeURIComponent(t.m_ask)}`}>💬 <span className="fl">WhatsApp</span></X>

    {lb !== null && (
      <div className="lb" onClick={() => setLb(null)}>
        <Image src={'/photos/' + site.photos[lb].file} alt={L(site.photos[lb].label, lang)} width={1600} height={1200} sizes="100vw" style={{ width: 'auto', height: 'auto' }} onClick={e => { e.stopPropagation(); setLb((lb + 1) % site.photos.length); }} />
        <span>{L(site.photos[lb].label, lang)} · {lb + 1}/{site.photos.length}</span>
      </div>
    )}
  </>);
}
