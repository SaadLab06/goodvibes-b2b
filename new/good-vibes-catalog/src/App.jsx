import React, { useState, useMemo, useRef, useEffect } from 'react';
import { LOTS, CATEGORIES } from './data.js';

const money = (n) => Number(n).toFixed(2).replace('.', ',') + ' €';

// Per-tier unit price for a kg quantity (tiers auto-apply, like the live site).
const unitFor = (p, qty) => {
  const kg = p.tiers.filter((t) => t.min >= 1);
  const t = kg.find((t) => qty >= t.min && (t.max == null || qty <= t.max)) || kg[kg.length - 1];
  return t.value;
};

/* ---- inline icons (no icon dep) ---- */
const I = {
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>,
  cart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.6 13a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" /></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  moon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>,
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>,
  reset: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>,
  chev: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>,
  download: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>,
  chat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.9-.9L3 21l1.9-5.6a8.5 8.5 0 0 1-.9-3.9A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z" /></svg>,
  plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>,
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
  send: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>,
  wa: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.4.6-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.2.1.7-.1 1.1z" /></svg>,
};

const CONTACT_WA = 'https://wa.me/393000000000';

const Logo = ({ light }) => (
  <div className={'logo' + (light ? ' logo-light' : '')}>
    <svg viewBox="0 0 40 40" className="logo-mark">
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="20" cy="20" rx="16" ry="6.5" />
        <ellipse cx="20" cy="20" rx="16" ry="6.5" transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="16" ry="6.5" transform="rotate(120 20 20)" />
      </g>
    </svg>
    <span className="logo-text">Good<span>Vibes</span></span>
  </div>
);

function ProductCard({ lot, onOpen, i }) {
  return (
    <article className="card" style={{ animationDelay: `${Math.min(i, 12) * 0.035}s` }}>
      <button className="card-media" onClick={() => onOpen(lot)} style={{ backgroundImage: `url(${lot.img})` }}>
        <span className="badge">{lot.category}</span>
        <span className="card-title-over">{lot.name.replace(/\s*\*$/, '').toUpperCase()}</span>
        <span className="play"><span className="play-i">{I.play}</span></span>
      </button>
      <div className="card-foot">
        <h3 className="card-name">{lot.name}</h3>
        <div className="card-row">
          <span className="price"><em>From</em> {lot.from} €<span>/kg</span></span>
          <button className="go" onClick={() => onOpen(lot)} aria-label={`Open ${lot.name}`}>{I.arrow}</button>
        </div>
      </div>
    </article>
  );
}

const TierTable = ({ tiers, dark }) => (
  <table className={'tiers' + (dark ? ' tiers-dark' : '')}>
    {!dark && <thead><tr><th>Quantity</th><th>Price / kg</th></tr></thead>}
    <tbody>
      {tiers.map((t) => (
        <tr key={t.qty}><td>{t.qty}</td><td>{t.price} €{t.unit}</td></tr>
      ))}
    </tbody>
  </table>
);

function Modal({ lot, onClose, onAdd }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-media" style={{ backgroundImage: `url(${lot.img})` }}>
          {lot.video
            ? <video className="modal-video" src={lot.video} poster={lot.img} autoPlay loop muted playsInline controls />
            : <span className="card-title-over lg">{lot.name}</span>}
        </div>
        <div className="modal-body">
          <button className="modal-x" onClick={onClose}>{I.close}</button>
          <div className="modal-tags"><b>{lot.category.toUpperCase()}</b><span>CBD</span></div>
          <div className="modal-head">
            <h2>{lot.name}</h2>
            <span className="price lg"><em>From</em> {lot.from} €<span>/kg</span></span>
          </div>
          <TierTable tiers={lot.tiers} />
          <label className="qlabel">Quantity (kg)</label>
          <div className="modal-actions">
            <div className="stepper">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>–</button>
              <input value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} />
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button className="add" onClick={() => { onAdd(lot, qty); onClose(); }}>+ Add to quote</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuoteDrawer({ items, setQty, remove, clear, onClose }) {
  const [sent, setSent] = useState(false);
  const lines = items.map((it) => {
    const lot = LOTS[it.id];
    const unit = unitFor(lot, it.qty);
    return { ...it, lot, unit, total: unit * it.qty };
  });
  const volume = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.total, 0);

  return (
    <div className="drawer-wrap" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <button className="drawer-x" onClick={onClose}>{I.close}</button>
        <div className="drawer-head">
          <span className="drawer-kicker">Quote Builder</span>
          <h2>Your quote list</h2>
          <p>Pick quantities · choose how to send to your sales rep.</p>
        </div>

        {sent ? (
          <div className="drawer-sent">
            {I.send}
            <b>Quote sent ✓</b>
            <span>Your sales rep will be in touch shortly.</span>
            <button className="add" onClick={onClose}>Done</button>
          </div>
        ) : lines.length === 0 ? (
          <div className="drawer-empty"><p>Your quote list is empty.</p><span>Add products from the catalog to build a quote.</span></div>
        ) : (
          <>
            <div className="drawer-items">
              {lines.map((l) => (
                <div className="qitem" key={l.id}>
                  <span className="qthumb" style={{ backgroundImage: `url(${l.lot.img})` }} />
                  <div className="qmain">
                    <div className="qtop">
                      <b>{l.lot.name}</b>
                      <button className="qx" onClick={() => remove(l.id)}>{I.close}</button>
                    </div>
                    <div className="qmeta"><span className="qcat">{l.lot.category}</span><span className="qunit">{money(l.unit)}/kg</span></div>
                    <div className="qbot">
                      <div className="stepper sm">
                        <button onClick={() => setQty(l.id, Math.max(1, l.qty - 1))}>–</button>
                        <input value={l.qty} onChange={(e) => setQty(l.id, Math.max(1, +e.target.value || 1))} />
                        <button onClick={() => setQty(l.id, l.qty + 1)}>+</button>
                        <span className="kg">kg</span>
                      </div>
                      <b className="qtotal">{money(l.total)}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="foot-row"><span>Total volume</span><b>{volume} kg</b></div>
              <div className="foot-row big"><span>Estimated total</span><b>{money(total)}</b></div>
              <p className="foot-note">Prices auto-applied per tier. Final quote confirmed by the sales rep.</p>
              <div className="foot-actions">
                <button className="clear" onClick={clear}>Clear all</button>
                <button className="add" onClick={() => setSent(true)}>{I.send} Send quote</button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Reels({ list, reelCat, setReelCat, onClose, onAddQuote, cartCount, onOpenCart }) {
  const [active, setActive] = useState(0);
  const feed = useRef(null);
  useEffect(() => { setActive(0); if (feed.current) feed.current.scrollTop = 0; }, [reelCat]);
  const onScroll = () => {
    const el = feed.current; if (!el) return;
    const i = Math.round(el.scrollTop / el.clientHeight);
    if (i !== active) setActive(i);
  };
  return (
    <div className="reels">
      <div className="reels-bar">
        <button className="reels-close" onClick={onClose}>{I.close}</button>
        <Logo light />
        <div className="reel-pills">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} className={'reel-pill' + (reelCat === c ? ' on' : '')} onClick={() => setReelCat(c)}>{c}</button>
          ))}
        </div>
        <span className="cbd-pill reels-cbd"><i />CBD</span>
        <button className="grid-btn" onClick={onClose}>{I.grid}<span>GRID</span></button>
      </div>

      <div className="reels-feed" ref={feed} onScroll={onScroll}>
        {list.length === 0 && <div className="reels-empty">No products in this category.</div>}
        {list.map((p, i) => (
          <section className="reel" key={p.id}>
            <div className="reel-stage">
              {i === active && p.video
                ? <video className="reel-media" src={p.video} poster={p.img} autoPlay loop muted playsInline />
                : <img className="reel-media" src={p.img} alt={p.name} loading="lazy" />}
              <div className="reel-shade" />
              <div className="reel-bottom">
                <div className="reel-rail">
                  <a className="rail-btn" href={p.video || p.img} download><span className="rail-i">{I.download}</span><small>Download</small></a>
                  <a className="rail-btn green" href={CONTACT_WA} target="_blank" rel="noreferrer"><span className="rail-i">{I.chat}</span><small>Contact</small></a>
                  <button className="rail-btn gold" onClick={() => onAddQuote(p, 1)}><span className="rail-i">{I.plus}</span><small>Quote</small></button>
                  <button className="rail-btn cart" onClick={onOpenCart}><span className="rail-i">{I.cart}{cartCount > 0 && <b className="rail-badge">{cartCount}</b>}</span><small>Cart</small></button>
                </div>
                <div className="reel-info">
                  <h2>{p.name}</h2>
                  <span className="badge">{p.category}</span>
                  <TierTable tiers={p.tiers} dark />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [cat, setCat] = useState('All products');
  const [q, setQ] = useState('');
  const [stockOnly, setStockOnly] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(null);
  const [quote, setQuote] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [reels, setReels] = useState(false);
  const [reelCat, setReelCat] = useState('All');

  const list = useMemo(() => LOTS.filter((l) =>
    (cat === 'All products' || l.category === cat) &&
    (!stockOnly || l.inStock) &&
    l.name.toLowerCase().includes(q.trim().toLowerCase())
  ), [cat, q, stockOnly]);

  const reelList = useMemo(() => LOTS.filter((l) => reelCat === 'All' || l.category === reelCat), [reelCat]);

  const addToQuote = (lot, qty) => setQuote((qs) => {
    const ex = qs.find((x) => x.id === lot.id);
    return ex ? qs.map((x) => x.id === lot.id ? { ...x, qty: x.qty + qty } : x) : [...qs, { id: lot.id, qty }];
  });
  const setQty = (id, qty) => setQuote((qs) => qs.map((x) => x.id === id ? { ...x, qty } : x));
  const removeItem = (id) => setQuote((qs) => qs.filter((x) => x.id !== id));
  const clearQuote = () => setQuote([]);
  const cartCount = quote.length;

  const reset = () => { setCat('All products'); setQ(''); setStockOnly(false); };
  const openReels = () => { setReelCat(cat === 'All products' ? 'All' : cat); setReels(true); };

  return (
    <div className={'app' + (dark ? ' dark' : '')}>
      <header className="topbar">
        <Logo />
        <button className="cbd-pill"><i />CBD</button>
        <div className="top-actions">
          <button className="reels-btn" onClick={openReels}>{I.play}<span>Reels view</span></button>
          <button className="cart-btn" onClick={() => setDrawer(true)}>{I.cart}{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}</button>
        </div>
      </header>

      <div className="body">
        <aside className="sidebar">
          <div className="side-top">
            <span className="browse"><i />BROWSE</span>
            <button className="mode" onClick={() => setDark((d) => !d)}>{I.moon}</button>
          </div>

          <div className="side-block">
            <span className="side-label">Search</span>
            <div className="search">{I.search}
              <input placeholder="Search by name, genetics..." value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>

          <label className="toggle-row">
            <span>In stock only</span>
            <button className={'toggle' + (stockOnly ? ' on' : '')} onClick={() => setStockOnly((s) => !s)}><i /></button>
          </label>

          <div className="side-block">
            <span className="side-label">Categories</span>
            <nav className="cats">
              {['All products', ...CATEGORIES].map((c) => (
                <button key={c} className={'cat' + (cat === c ? ' active' : '')} onClick={() => setCat(c)}>
                  <i />{c}
                </button>
              ))}
            </nav>
          </div>

          <button className="switch-reels" onClick={openReels}>{I.play}<span>Switch to Reels view</span></button>

          <div className="account">
            <span className="avatar">L</span>
            <div className="acc-info"><b>lukasz@cbdoo.shop</b><span>Reseller</span></div>
            {I.chev}
          </div>
        </aside>

        <main className="main">
          <div className="main-head">
            <div>
              <h1>Wholesale Catalog <em>· 2026</em> <span>· CBD Products</span></h1>
              <p className="sub"><i />{list.length} products <span>· Updated 18m ago</span></p>
            </div>
            <button className="reset" onClick={reset}>{I.reset}Reset</button>
          </div>

          {list.length ? (
            <div className="grid">
              {list.map((l, i) => <ProductCard key={l.id} lot={l} onOpen={setOpen} i={i} />)}
            </div>
          ) : (
            <div className="empty">
              <p>No products match your filters.</p>
              <button className="reset" onClick={reset}>{I.reset}Clear filters</button>
            </div>
          )}
        </main>
      </div>

      <a className="wa-fab" href={CONTACT_WA} target="_blank" rel="noreferrer" aria-label="WhatsApp">{I.wa}</a>

      {open && <Modal lot={open} onClose={() => setOpen(null)} onAdd={addToQuote} />}
      {drawer && <QuoteDrawer items={quote} setQty={setQty} remove={removeItem} clear={clearQuote} onClose={() => setDrawer(false)} />}
      {reels && <Reels list={reelList} reelCat={reelCat} setReelCat={setReelCat} onClose={() => setReels(false)} onAddQuote={addToQuote} cartCount={cartCount} onOpenCart={() => setDrawer(true)} />}
    </div>
  );
}
