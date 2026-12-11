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
      {!err && <Image quality={85} src={'/photos/' + p.file} alt={label} fill sizes="(max-width:640px) 100vw, 700px" onError={() => setErr(true)} />}
      <span>{label}</span>
    </button>
  );
}

function Scene({ k }) {
  const stars = [[120,80],[260,150],[400,60],[540,130],[680,50],[820,110],[960,70],[1100,140],[1260,60],[1380,120],[1560,90],[200,260],[470,230],[760,210],[1020,200],[90,190],[1200,230],[1540,250],[610,300],[930,300]];
  const flies = [[1060,650],[1210,610],[1560,650],[1180,700],[1000,690],[1320,545]];
  return (<>
    <defs>
      <linearGradient id={'sky' + k} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1923" /><stop offset=".6" stopColor="#22344a" /><stop offset="1" stopColor="#3b4c5a" /></linearGradient>
      <radialGradient id={'glow' + k} cx="82%" cy="76%" r="40%"><stop offset="0" stopColor="#f0b27a" stopOpacity=".3" /><stop offset="1" stopColor="#f0b27a" stopOpacity="0" /></radialGradient>
      <radialGradient id={'fg' + k}><stop offset="0" stopColor="#f08a3c" stopOpacity=".5" /><stop offset="1" stopColor="#f08a3c" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="1600" height="900" fill={`url(#sky${k})`} />
    <rect width="1600" height="900" fill={`url(#glow${k})`} />
    {stars.map(([x, y], i) => <circle key={i} className="tw" style={{ animationDelay: (i * 0.37) + 's' }} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.4} fill="#fff" />)}
    <circle cx="1500" cy="190" r="86" fill="#f4f0e4" opacity=".08" />
    <circle cx="1500" cy="190" r="40" fill="#f4f0e4" />
    {/* mountains */}
    <path d="M0 600 L140 520 L260 560 L420 450 L560 540 L700 480 L820 560 L980 400 L1150 290 L1270 410 L1420 330 L1540 420 L1600 380 V900 H0Z" fill="#2b3f50" />
    <polygon points="1150,290 1112,342 1150,328 1186,346" fill="#d5dde3" opacity=".6" />
    <polygon points="1420,330 1392,368 1420,358 1446,372" fill="#d5dde3" opacity=".5" />
    <path d="M820 560 L980 400 L1010 440 L930 560Z" fill="#364c5e" opacity=".7" />
    {/* green hills */}
    <path d="M0 700 C250 640 500 690 800 652 S1300 620 1600 660 V900 H0Z" fill="#2d5a44" />
    <path d="M0 765 C300 715 700 765 1000 725 S1450 705 1600 745 V900 H0Z" fill="#244a38" />
    {/* trees */}
    <rect x="1024" y="718" width="10" height="72" fill="#3a2a22" />
    <g fill="#1f4a35"><circle cx="1029" cy="690" r="40" /><circle cx="1005" cy="716" r="28" /><circle cx="1054" cy="714" r="30" /></g>
    <g fill="#183a2b"><ellipse cx="1548" cy="708" rx="14" ry="64" /><ellipse cx="1524" cy="722" rx="11" ry="48" /><circle cx="1592" cy="724" r="36" /></g>
    {/* barbecue / outdoor stove */}
    <circle className="glowp" cx="1124" cy="766" r="90" fill={`url(#fg${k})`} />
    <rect x="1116" y="648" width="16" height="44" fill="#5a5247" />
    <polygon points="1092,738 1156,738 1140,690 1108,690" fill="#5a5247" />
    <rect x="1080" y="738" width="88" height="46" fill="#6d6457" />
    <path d="M1080 754 H1168 M1080 769 H1168 M1102 738 V754 M1130 754 V769 M1112 769 V784 M1146 738 V754" stroke="#52493c" strokeWidth="2" fill="none" />
    <rect x="1100" y="752" width="48" height="28" rx="5" fill="#2a1a12" />
    <path className="fire" d="M1108 780 C1112 762 1120 766 1122 752 C1128 764 1134 762 1136 772 C1140 766 1142 772 1140 780 Z" fill="#f08a3c" />
    <path className="fire" d="M1118 780 C1121 770 1126 772 1127 764 C1131 771 1134 770 1134 780 Z" fill="#ffd27a" />
    <path className="smoke" d="M1124 646 C1110 626 1140 614 1124 590 C1116 576 1130 566 1126 552" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
    {/* villa */}
    <rect x="1445" y="572" width="18" height="46" fill="#6f3623" />
    <polygon points="1255,628 1385,556 1515,628" fill="#9b4a2e" />
    <path d="M1288 610 H1482 M1322 592 H1448 M1354 574 H1416" stroke="#7d3a24" strokeWidth="3" opacity=".6" fill="none" />
    <rect x="1285" y="626" width="200" height="74" fill="#cfc8b6" />
    <rect x="1265" y="700" width="240" height="82" fill="#c4bda9" />
    <g fill="#f6c76f"><rect x="1300" y="640" width="32" height="42" /><rect x="1369" y="640" width="32" height="42" /><rect x="1438" y="640" width="32" height="42" /><rect x="1283" y="720" width="36" height="40" /><rect x="1451" y="720" width="36" height="40" /></g>
    <g fill="#f6c76f" opacity=".14"><rect x="1294" y="634" width="44" height="54" /><rect x="1363" y="634" width="44" height="54" /><rect x="1432" y="634" width="44" height="54" /></g>
    <rect x="1369" y="718" width="32" height="64" fill="#5b3a28" />
    <circle cx="1394" cy="752" r="2" fill="#f6c76f" />
    <rect x="1283" y="698" width="204" height="6" fill="#5a4a3a" />
    <rect x="1283" y="678" width="204" height="3" fill="#5a4a3a" />
    <path d="M1290 680 V698 M1310 680 V698 M1330 680 V698 M1350 680 V698 M1370 680 V698 M1390 680 V698 M1410 680 V698 M1430 680 V698 M1450 680 V698 M1470 680 V698" stroke="#5a4a3a" strokeWidth="3" />
    <rect x="1255" y="778" width="260" height="6" fill="#2a2b2b" />
    {/* the white dog */}
    <g transform="translate(1218 774) scale(1.2)">
      <ellipse cx="2" cy="22" rx="36" ry="5" fill="#000" opacity=".25" />
      <path className="wag" d="M30 0 Q50 -8 46 -28" stroke="#f7f4ee" strokeWidth="7" strokeLinecap="round" fill="none" />
      <ellipse cx="2" cy="2" rx="26" ry="20" fill="#f7f4ee" />
      <circle cx="14" cy="6" r="17" fill="#f7f4ee" />
      <ellipse cx="22" cy="21" rx="12" ry="5" fill="#ece8de" />
      <rect x="-24" y="2" width="10" height="22" rx="5" fill="#f2efe6" />
      <ellipse cx="-17" cy="-14" rx="14" ry="19" fill="#f7f4ee" />
      <circle cx="-24" cy="-34" r="15" fill="#f7f4ee" />
      <ellipse cx="-37" cy="-30" rx="9" ry="7" fill="#f7f4ee" />
      <ellipse cx="-16" cy="-34" rx="6" ry="12" transform="rotate(18 -16 -34)" fill="#e6e1d6" />
      <circle cx="-45" cy="-32" r="2.8" fill="#1d1d1b" />
      <circle cx="-29" cy="-37" r="2" fill="#1d1d1b" />
    </g>
    {/* front ground and bushes */}
    <path d="M0 822 C400 792 1100 802 1600 822 V900 H0Z" fill="#173226" />
    <g fill="#10261c"><circle cx="1250" cy="842" r="30" /><circle cx="1302" cy="850" r="24" /><circle cx="1522" cy="846" r="34" /><circle cx="1080" cy="846" r="28" /></g>
    {flies.map(([x, y], i) => <circle key={i} className="ff" style={{ animationDelay: (i * 1.3) + 's' }} cx={x} cy={y} r="2.4" fill="#ffe9a8" />)}
  </>);
}

function HeroArt() {
  return (<>
    <svg className="herobg art desk" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><Scene k="d" /></svg>
    <svg className="herobg art mob" viewBox="900 230 700 670" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><Scene k="m" /></svg>
  </>);
}

function DateField({ label, ph, value, min, lang, onChange }) {
  const txt = value
    ? new Date(value + 'T00:00:00').toLocaleDateString(lang === 'sq' ? 'sq-AL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : ph;
  return (
    <label>{label}
      <span className={'dfield' + (value ? '' : ' empty')}>
        <span className="dval">{txt}</span><span className="dico" aria-hidden="true">📅</span>
        <input type="date" min={min} value={value} onChange={e => onChange(e.target.value)}
          onClick={e => { try { e.currentTarget.showPicker?.(); } catch (_) {} }} />
      </span>
    </label>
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
      {site.heroStyle === 'photo' ? (
        <Image quality={90} src={'/photos/' + site.hero} alt="" fill priority sizes="100vw" className="herobg" onError={e => { e.currentTarget.style.display = 'none'; }} />
      ) : <HeroArt />}
      <div className="shade" />
      <div className="wrap hero-in">
        <span className="chip">📍 Gramsh · Albania{rating ? ` · ★ ${rating.toFixed(1)}` : ''}</span>
        <h1>Guesthouse Hoxholli</h1>
        <p>{t.h_sub}</p>
        <div className="bookbar">
      <h2>{t.b_h}</h2><p className="muted bp">{t.b_p}</p>
      <div className="form">
        <DateField label={t.f_ci} ph={t.f_pick} value={ci} min={today} lang={lang} onChange={v => { setCi(v); if (co && co <= v) setCo(''); }} />
        <DateField label={t.f_co} ph={t.f_pick} value={co} min={ci || today} lang={lang} onChange={setCo} />
        <label>{t.f_gu}<select value={gu} onChange={e => setGu(e.target.value)}>{['1','2','3','4'].map(n => <option key={n}>{n}</option>)}</select></label>
        <label>{t.f_nm}<input type="text" required autoComplete="name" placeholder={t.f_nmp} value={nm} onChange={e => setNm(e.target.value)} /></label>
      </div>
      <p className="muted" style={{ fontSize: 14, margin: '0 0 4px' }}>{t.f_max}</p>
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
            <div className="dimg">{it.photo && <Image quality={85} src={'/photos/' + it.photo} alt={L(it.name, lang)} fill sizes="(max-width:640px) 100vw, 340px" />}</div>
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
        <Image quality={85} src={'/photos/' + site.photos[lb].file} alt={L(site.photos[lb].label, lang)} width={1600} height={1200} sizes="100vw" style={{ width: 'auto', height: 'auto' }} onClick={e => { e.stopPropagation(); setLb((lb + 1) % site.photos.length); }} />
        <span>{L(site.photos[lb].label, lang)} · {lb + 1}/{site.photos.length}</span>
      </div>
    )}
  </>);
}
