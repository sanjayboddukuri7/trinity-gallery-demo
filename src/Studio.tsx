import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Camera, Check, ChevronLeft, ChevronRight, Expand, MapPin, Menu, MessageCircle, Quote, X } from 'lucide-react';
import { MODELS, UNSPLASH, creditUrl, photoUrl, type Model, type Photo } from './models';
import { FadeImg, PrototypeBar, Reveal, START_PROJECT_URL, TRINITY_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

export function Studio({ model }: { model: Model }) {
  useTheme(model.theme);
  const index = MODELS.indexOf(model);
  const [lightbox, setLightbox] = useState<{ list: Photo[]; i: number } | null>(null);
  useEffect(() => {
    document.title = `${model.studio} · ${model.kind} — Trinity Gallery (Prototype)`;
  }, [model]);

  return (
    <>
      <PrototypeBar model={model} index={index} total={MODELS.length} prev={MODELS[index - 1]} next={MODELS[index + 1]} />
      <Header model={model} />
      <Hero model={model} />
      <Gallery model={model} onOpen={(list, i) => setLightbox({ list, i })} />
      <About model={model} />
      <Packages model={model} />
      <Reviews model={model} />
      <Enquiry model={model} />
      <Footer model={model} next={MODELS[index + 1]} />
      {/* no exit animation: closing must always unmount and release page scrolling */}
      {lightbox && <Lightbox list={lightbox.list} start={lightbox.i} onClose={() => setLightbox(null)} />}
    </>
  );
}

/* ---------- header ---------- */

function Header({ model }: { model: Model }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const links = [{ id: 'work', l: 'Work' }, { id: 'about', l: 'About' }, { id: 'packages', l: 'Packages' }, { id: 'contact', l: 'Contact' }];
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  return (
    <header className={`sticky top-0 z-40 transition-colors ${solid || open ? 'bg-bg border-b border-line' : 'bg-transparent'}`}>
      <div className={`wrap h-16 flex items-center justify-between gap-4 ${solid || open ? 'text-fg' : 'text-white'}`}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-left">
          <Camera className="w-5 h-5" />
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide">{model.studio}</span>
        </button>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map(l => <button key={l.id} onClick={() => go(l.id)} className="opacity-80 hover:opacity-100">{l.l}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => go('contact')} className="btn-accent h-10 hidden sm:inline-flex">{model.enquiry.button}</button>
          <button className="md:hidden p-2 -mr-2" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden wrap pb-4 flex flex-col">
          {links.map(l => <button key={l.id} onClick={() => go(l.id)} className="py-3 text-left border-b border-line">{l.l}</button>)}
          <button onClick={() => go('contact')} className="btn-accent mt-3">{model.enquiry.button}</button>
        </nav>
      )}
    </header>
  );
}

/* ---------- full-screen slideshow ---------- */

function Hero({ model }: { model: Model }) {
  const slides = model.hero.slides.map(i => model.photos[i]);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI(n => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);
  const s = slides[i];
  return (
    <section className="relative -mt-16 h-[88vh] min-h-[520px] overflow-hidden bg-black text-white" aria-roledescription="slideshow"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <AnimatePresence initial={false}>
        <motion.img key={s.id} src={photoUrl(s.id, 2000)} alt={s.title}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover kenburns" />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />
      <div className="relative h-full wrap flex flex-col justify-end pb-14 sm:pb-20">
        <p className="text-sm tracking-[0.25em] uppercase text-white/70 flex items-center gap-2"><MapPin className="w-4 h-4" /> {model.photographer} · {model.city}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-7xl leading-[1.02] font-semibold max-w-3xl">{model.hero.title}</h1>
        <p className="mt-4 text-lg text-white/80 max-w-xl">{model.hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId('work')} className="btn bg-white text-black hover:bg-white/90">View the work</button>
          <button onClick={() => scrollToId('contact')} className="btn border border-white/40 text-white hover:bg-white/10">{model.enquiry.button}</button>
        </div>
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex gap-2" role="tablist" aria-label="Slides">
            {slides.map((x, n) => (
              <button key={x.id} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}: ${x.title}`} onClick={() => setI(n)}
                className={`h-1.5 rounded-full transition-all ${n === i ? 'w-10 bg-white' : 'w-5 bg-white/40 hover:bg-white/70'}`} />
            ))}
          </div>
          <a href={creditUrl(s.by)} target="_blank" rel="noreferrer" className="text-xs text-white/60 hover:text-white">Photo: @{s.by} / Unsplash</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- albums + masonry grid ---------- */

function Gallery({ model, onOpen }: { model: Model; onOpen: (list: Photo[], i: number) => void }) {
  const [album, setAlbum] = useState('All');
  const list = useMemo(() => (album === 'All' ? model.photos : model.photos.filter(p => p.album === album)), [album, model]);
  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="wrap">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-muted">Portfolio</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">Selected work</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by album">
            {['All', ...model.albums].map(a => {
              const n = a === 'All' ? model.photos.length : model.photos.filter(p => p.album === a).length;
              return (
                <button key={a} onClick={() => setAlbum(a)} aria-pressed={album === a}
                  className={`h-10 px-4 rounded-full text-sm font-medium border transition-colors ${album === a ? 'bg-fg text-bg border-fg' : 'border-line text-fg hover:bg-card'}`}>
                  {a} <span className="opacity-60 tabular-nums">{n}</span>
                </button>
              );
            })}
          </div>
        </Reveal>
        {/* CSS columns give the masonry layout; re-keying on the album replays a simple fade-in */}
        <div key={album} className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {list.map((p, i) => (
              <motion.figure key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }} className="mb-4 break-inside-avoid">
                <button onClick={() => onOpen(list, i)} className="group relative block w-full overflow-hidden rounded-2xl bg-card" aria-label={`Open photo: ${p.title}`}>
                  <FadeImg src={photoUrl(p.id, 800)} alt={p.title} className="w-full h-auto group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute left-4 right-4 bottom-3 flex items-end justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity text-left">
                    <span><span className="block font-medium">{p.title}</span><span className="block text-xs text-white/70">{p.album}</span></span>
                    <Expand className="w-4 h-4 shrink-0" />
                  </span>
                </button>
              </motion.figure>
            ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- lightbox ---------- */

function Lightbox({ list, start, onClose }: { list: Photo[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const [dir, setDir] = useState(0);
  const touch = useRef<number | null>(null);
  const p = list[i];
  const go = useCallback((d: number) => {
    setDir(d);
    setI(n => (n + d + list.length) % list.length);
  }, [list.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  // preload neighbours so swiping feels instant
  useEffect(() => {
    [1, -1].forEach(d => {
      const n = list[(i + d + list.length) % list.length];
      const img = new Image();
      img.src = photoUrl(n.id, 1600);
    });
  }, [i, list]);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label={`Photo viewer: ${p.title}`} className="fixed inset-0 z-[60] bg-black/95 text-white flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      onTouchStart={e => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}>
      <div className="flex items-center justify-between px-4 sm:px-6 h-14 shrink-0 text-sm">
        <span className="tabular-nums text-white/70">{i + 1} / {list.length}</span>
        <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-white/10" aria-label="Close viewer"><X className="w-6 h-6" /></button>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-16" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.img key={p.id} src={photoUrl(p.id, 1600)} alt={p.title}
            initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.25 }}
            className="max-h-full max-w-full object-contain rounded-lg select-none" draggable={false} />
        </AnimatePresence>
        <button onClick={() => go(-1)} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center" aria-label="Previous photo"><ChevronLeft className="w-6 h-6" /></button>
        <button onClick={() => go(1)} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center" aria-label="Next photo"><ChevronRight className="w-6 h-6" /></button>
      </div>
      <div className="shrink-0 px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span><b>{p.title}</b> <span className="text-white/60">· {p.album}</span></span>
        <span className="text-white/60">
          Photo by <a href={creditUrl(p.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">@{p.by}</a> on{' '}
          <a href={UNSPLASH} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">Unsplash</a>
          <span className="hidden sm:inline"> · ← → to browse, Esc to close</span>
        </span>
      </div>
    </motion.div>
  );
}

/* ---------- about, packages, reviews ---------- */

function About({ model }: { model: Model }) {
  const p = model.photos[model.about.photo];
  return (
    <section id="about" className="py-16 sm:py-24 border-t border-line">
      <div className="wrap grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-card">
            <FadeImg src={photoUrl(p.id, 1000)} alt={p.title} className="w-full h-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-sm tracking-[0.2em] uppercase text-muted">About</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">Hi, I'm {model.photographer.split(' ')[0]}.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{model.about.text}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {model.about.stats.map(s => (
              <div key={s.l} className="rounded-2xl border border-line bg-card p-4">
                <div className="font-display text-3xl font-semibold">{s.v}</div>
                <div className="text-xs text-muted mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Packages({ model }: { model: Model }) {
  return (
    <section id="packages" className="py-16 sm:py-24 border-t border-line">
      <div className="wrap">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm tracking-[0.2em] uppercase text-muted">Packages</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">Simple, clear pricing</h2>
          <p className="mt-3 text-muted">Sample prices for this prototype.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {model.packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div className={`relative h-full rounded-3xl p-7 flex flex-col border ${p.popular ? 'border-accent bg-card shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)]' : 'border-line bg-card'}`}>
                {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-accent text-on-accent text-xs font-bold px-3 py-1">Most booked</span>}
                <div className="font-display text-2xl font-semibold">{p.name}</div>
                <div className="text-sm text-muted">{p.note}</div>
                <div className="mt-5 font-display text-4xl font-semibold">{p.price}</div>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {p.items.map(x => <li key={x} className="flex gap-2.5 text-[15px]"><Check className="w-4 h-4 mt-1 text-accent shrink-0" />{x}</li>)}
                </ul>
                <button onClick={() => scrollToId('contact')} className={`mt-7 ${p.popular ? 'btn-accent' : 'btn-line'}`}>{model.enquiry.button}</button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews({ model }: { model: Model }) {
  return (
    <section className="py-16 border-t border-line">
      <div className="wrap grid md:grid-cols-2 gap-5">
        {model.reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08}>
            <figure className="rounded-3xl border border-line bg-card p-7">
              <Quote className="w-6 h-6 text-accent" />
              <blockquote className="mt-3 font-display text-2xl leading-snug">{r.text}</blockquote>
              <figcaption className="mt-4 text-sm text-muted">{r.name} · sample review</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- enquiry ---------- */

function Enquiry({ model }: { model: Model }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', pkg: model.packages.find(p => p.popular)?.name ?? model.packages[0].name, message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError('Please enter your name.');
    if (!/^\+?\d[\d\s-]{8,13}\d$/.test(form.phone.trim())) return setError('Please enter a valid phone number.');
    try {
      const key = `trinity-gallery-demo:${model.slug}:enquiries`;
      localStorage.setItem(key, JSON.stringify([...JSON.parse(localStorage.getItem(key) || '[]'), { ...form, at: new Date().toISOString() }]));
    } catch { /* ignore */ }
    setError('');
    setSent(true);
  };
  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-line">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
        <Reveal>
          <p className="text-sm tracking-[0.2em] uppercase text-muted">Contact</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">Let's plan your shoot.</h2>
          <p className="mt-4 text-lg text-muted">Tell {model.photographer.split(' ')[0]} a little about what you need. Replies usually come within a day.</p>
          <div className="mt-8 grid grid-cols-3 gap-2">
            {model.photos.slice(6, 9).map(p => (
              <div key={p.id} className="aspect-square rounded-2xl overflow-hidden bg-card"><FadeImg src={photoUrl(p.id, 400)} alt="" className="w-full h-full object-cover" /></div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            {sent ? (
              <div className="py-8 text-center" role="status">
                <span className="mx-auto w-14 h-14 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-7 h-7" /></span>
                <h3 className="mt-4 font-display text-3xl font-semibold">Thanks, {form.name.trim().split(' ')[0]}!</h3>
                <p className="mt-2 text-muted">In a real site, {model.studio} gets your enquiry right away. Prototype only: nothing was sent.</p>
                <button onClick={() => setSent(false)} className="btn-line mt-6">Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block"><span className="text-sm font-medium">Your name</span><input className="field mt-1.5" value={form.name} onChange={set('name')} autoComplete="name" /></label>
                  <label className="block"><span className="text-sm font-medium">Phone / WhatsApp</span><input className="field mt-1.5" value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block"><span className="text-sm font-medium">{model.enquiry.dateLabel}</span><input type="date" className="field mt-1.5" value={form.date} onChange={set('date')} /></label>
                  <label className="block"><span className="text-sm font-medium">Package</span>
                    <select className="field mt-1.5" value={form.pkg} onChange={set('pkg')}>
                      {model.packages.map(p => <option key={p.name}>{p.name}</option>)}
                      <option>Not sure yet</option>
                    </select>
                  </label>
                </div>
                <label className="block"><span className="text-sm font-medium">Message <span className="text-muted font-normal">(optional)</span></span>
                  <textarea rows={4} className="field mt-1.5 h-auto py-3 resize-none" value={form.message} onChange={set('message')} placeholder="Venue, number of people, ideas…" />
                </label>
                {error && <p className="text-sm font-medium text-red-500">{error}</p>}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button className="btn-accent">{model.enquiry.button}</button>
                  <a href={trinityWhatsapp(`the ${model.kind.toLowerCase()} model`)} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
                </div>
                <p className="text-xs text-muted">Prototype: the form saves only in your browser. The WhatsApp button reaches Trinity Tech.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ model, next }: { model: Model; next?: Model }) {
  const people = [...new Set(model.photos.map(p => p.by))];
  return (
    <footer className="border-t border-line bg-card">
      <div className="wrap py-10 grid gap-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <div className="font-display text-2xl font-semibold">{model.studio}</div>
          <p className="mt-2 text-sm text-muted">
            A sample {model.kind.toLowerCase()} website from <a href="#/" className="font-semibold text-fg underline underline-offset-2">Trinity Gallery (Prototype)</a> by{' '}
            <a href={TRINITY_URL} target="_blank" rel="noreferrer" className="font-semibold text-fg underline underline-offset-2">Trinity Tech</a>. {model.studio}, {model.photographer}, the prices and reviews are made up.
          </p>
          <p className="mt-3 text-xs text-muted leading-relaxed">
            Photos are free images from <a href={UNSPLASH} target="_blank" rel="noreferrer" className="underline underline-offset-2">Unsplash</a> by{' '}
            {people.map((u, i) => (
              <span key={u}><a href={creditUrl(u)} target="_blank" rel="noreferrer" className="underline underline-offset-2">@{u}</a>{i < people.length - 1 ? ', ' : '.'}</span>
            ))}{' '}A real site shows the photographer's own work.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-accent">Get a gallery like this <ArrowUpRight className="w-4 h-4" /></a>
          {next ? <a href={`#/${next.slug}`} className="text-sm font-semibold hover:underline">Next: {next.kind} →</a> : <a href="#/" className="text-sm font-semibold hover:underline">All gallery models →</a>}
          <TrinityCredit dark={model.theme.dark} />
        </div>
      </div>
    </footer>
  );
}
