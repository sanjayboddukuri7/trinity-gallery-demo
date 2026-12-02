import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Expand, MapPin } from 'lucide-react';
import { creditUrl, photoUrl, type Model, type Photo } from './models';
import { reducedMotion, scrollToId, useHorizontal } from './trinity/kit';

/* Each studio gets its own hero and its own way of showing photos. */

const ease = [0.16, 1, 0.3, 1] as const;
/** Heroes with a dark full-bleed photo let the header sit on top, white. */
export const darkHero = (m: Model) => m.slug === 'portrait' || m.slug === 'travel';

export function Hero({ model }: { model: Model }) {
  if (model.slug === 'wedding') return <WeddingHero m={model} />;
  if (model.slug === 'portrait') return <PortraitHero m={model} />;
  if (model.slug === 'travel') return <TravelHero m={model} />;
  return <FoodHero m={model} />;
}

type Open = (list: Photo[], i: number) => void;
export function Gallery({ model, onOpen }: { model: Model; onOpen: Open }) {
  if (model.slug === 'portrait') return <PortraitWork m={model} onOpen={onOpen} />;
  if (model.slug === 'travel') return <TravelWork m={model} onOpen={onOpen} />;
  if (model.slug === 'food-product') return <FoodWork m={model} onOpen={onOpen} />;
  return <WeddingWork m={model} onOpen={onOpen} />;
}

function Title({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.05em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 + i * 0.07, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

function Credit({ p, className = '' }: { p: Photo; className?: string }) {
  return <a href={creditUrl(p.by)} target="_blank" rel="noreferrer" className={'text-[11px] opacity-60 hover:opacity-100 ' + className}>Photo: @{p.by} / Unsplash</a>;
}

/* ------------------------------------------------------------------ wedding */

function WeddingHero({ m }: { m: Model }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rm = reducedMotion();
  const ys = [useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -60]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -160]), useTransform(scrollYProgress, [0, 1], [0, rm ? 0 : -90])];
  const pics = m.hero.slides.slice(0, 3).map(i => m.photos[i]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm tracking-[0.3em] uppercase text-muted">{m.photographer} · {m.city}</motion.p>
        <h1 className="mt-5 font-display text-[54px] sm:text-[104px] leading-[0.95] font-medium italic"><Title text={m.hero.title} /></h1>
        <p className="mt-5 text-lg text-muted max-w-xl mx-auto">{m.hero.text}</p>
      </div>
      <div className="wrap mt-12 grid grid-cols-3 gap-3 sm:gap-6 items-end pb-16">
        {pics.map((p, i) => (
          <motion.div key={p.id} style={{ y: ys[i] }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.12, duration: 1.1, ease }}
            className={'overflow-hidden rounded-t-full ' + (i === 1 ? 'h-[300px] sm:h-[520px]' : 'h-[220px] sm:h-[400px]')}>
            <img src={photoUrl(p.id, 900)} alt={p.title} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function WeddingWork({ m, onOpen }: { m: Model; onOpen: Open }) {
  const [ref, x] = useHorizontal();
  const [album, setAlbum] = useState('All');
  const list = useMemo(() => (album === 'All' ? m.photos : m.photos.filter(p => p.album === album)), [album, m]);
  const chapters = m.albums.map(a => ({ a, p: m.photos.find(p => p.album === a)! })).filter(c => c.p);
  return (
    <>
      <section className="bg-fg text-bg">
        <div ref={ref} className="lg:h-[240vh] relative">
          <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
            <div className="wrap"><p className="text-sm tracking-[0.3em] uppercase opacity-60">A wedding, chapter by chapter</p><h2 className="mt-2 font-display text-5xl sm:text-7xl italic">The story</h2></div>
            <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-8 mt-12 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
              {chapters.map((c, i) => <Chapter key={c.a} c={c} i={i} onClick={() => setAlbum(c.a)} />)}
            </motion.div>
            <div className="lg:hidden mt-10 flex gap-4 overflow-x-auto snap-x px-5" data-lenis-prevent>{chapters.map((c, i) => <Chapter key={c.a} c={c} i={i} onClick={() => setAlbum(c.a)} />)}</div>
          </div>
        </div>
      </section>
      <Masonry id="work" m={m} album={album} setAlbum={setAlbum} list={list} onOpen={onOpen} title="Every moment" />
    </>
  );
}

function Chapter({ c, i, onClick }: { c: { a: string; p: Photo }; i: number; onClick: () => void }) {
  return (
    <button onClick={() => { onClick(); scrollToId('work'); }} className="group shrink-0 snap-start w-[72vw] sm:w-[360px] text-left">
      <div className="h-[420px] overflow-hidden rounded-t-full"><img src={photoUrl(c.p.id, 700)} alt={c.p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]" /></div>
      <div className="mt-4 flex items-baseline gap-3"><span className="font-display text-2xl italic opacity-60">0{i + 1}</span><span className="font-display text-3xl">{c.a}</span></div>
    </button>
  );
}

function Masonry({ id, m, album, setAlbum, list, onOpen, title }: { id: string; m: Model; album: string; setAlbum: (a: string) => void; list: Photo[]; onOpen: Open; title: string }) {
  return (
    <section id={id} className="py-20 sm:py-28 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-5xl sm:text-6xl italic">{title}</h2>
          <Albums m={m} album={album} setAlbum={setAlbum} />
        </div>
        <div key={album} className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {list.map((p, i) => (
            <motion.figure key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }} className="mb-4 break-inside-avoid">
              <PhotoButton p={p} onClick={() => onOpen(list, i)} w={800} className="rounded-xl" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Albums({ m, album, setAlbum, dark = false }: { m: Model; album: string; setAlbum: (a: string) => void; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter by album">
      {['All', ...m.albums].map(a => (
        <button key={a} onClick={() => setAlbum(a)} aria-pressed={album === a} className={'relative pb-1 text-sm tracking-wide ' + (album === a ? '' : dark ? 'text-white/50 hover:text-white' : 'text-muted hover:text-fg')}>
          {a}{album === a && <motion.span layoutId={'alb-' + m.slug} className="absolute left-0 right-0 -bottom-0.5 h-px bg-current" />}
        </button>
      ))}
    </div>
  );
}

function PhotoButton({ p, onClick, w, className = '' }: { p: Photo; onClick: () => void; w: number; className?: string }) {
  return (
    <button onClick={onClick} className={'group relative block w-full overflow-hidden bg-card ' + className} aria-label={`Open photo: ${p.title}`}>
      <img src={photoUrl(p.id, w)} alt={p.title} loading="lazy" className="w-full h-auto group-hover:scale-[1.05] transition-transform duration-[1.2s]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute left-4 right-4 bottom-3 flex items-end justify-between text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all text-left">
        <span><span className="block font-medium">{p.title}</span><span className="block text-xs text-white/70">{p.album}</span></span><Expand className="w-4 h-4" />
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ portrait */

function PortraitHero({ m }: { m: Model }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion() ? 1 : 1.15]);
  const p = m.photos[m.hero.slides[0]];
  const [a, b] = m.studio.toUpperCase().split(' & ');
  return (
    <section ref={ref} className="relative -mt-16 min-h-[100vh] bg-bg text-fg overflow-hidden">
      <div className="wrap pt-28 pb-16 grid lg:grid-cols-[1fr_0.8fr] gap-10 items-end min-h-[100vh]">
        <div className="relative z-10">
          <p className="text-xs tracking-[0.35em] uppercase text-muted">{m.photographer} · {m.city}</p>
          <h1 className="mt-6 font-display leading-[0.85] text-[18vw] lg:text-[160px]">
            {[a, '& ' + b].map((w, i) => (
              <span key={w} className="block overflow-hidden"><motion.span className={'block ' + (i ? 'italic text-transparent [-webkit-text-stroke:1px_var(--text)]' : '')} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease }}>{w}</motion.span></span>
            ))}
          </h1>
          <p className="mt-8 text-lg text-muted max-w-md">{m.hero.text}</p>
          <button onClick={() => scrollToId('work')} className="mt-10 inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase">Index <span className="w-10 h-10 rounded-full border border-line grid place-items-center"><ArrowDown className="w-4 h-4" /></span></button>
        </div>
        <motion.div initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.4, delay: 0.3, ease }} className="relative h-[70vh] overflow-hidden">
          <motion.img style={{ scale }} src={photoUrl(p.id, 1400)} alt={p.title} className="w-full h-full object-cover" />
          <Credit p={p} className="absolute right-3 bottom-2 text-white" />
        </motion.div>
      </div>
    </section>
  );
}

function PortraitWork({ m, onOpen }: { m: Model; onOpen: Open }) {
  const [album, setAlbum] = useState('All');
  const list = album === 'All' ? m.photos : m.photos.filter(p => p.album === album);
  return (
    <section id="work" className="py-24 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line pb-6">
          <h2 className="font-display text-5xl sm:text-7xl">Index <span className="text-muted text-2xl align-top">({list.length})</span></h2>
          <Albums m={m} album={album} setAlbum={setAlbum} />
        </div>
        <div key={album} className="mt-14 space-y-24">
          {list.map((p, i) => <Frame key={p.id} p={p} i={i} onClick={() => onOpen(list, i)} />)}
        </div>
      </div>
    </section>
  );
}

function Frame({ p, i, onClick }: { p: Photo; i: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['8%', reducedMotion() ? '8%' : '-8%']);
  const side = i % 3;
  return (
    <div ref={ref} className={'grid md:grid-cols-12 gap-6 items-end ' + ''}>
      <motion.div initial="hide" whileInView="show" viewport={{ once: true, margin: '-80px' }}
        className={side === 0 ? 'md:col-span-7' : side === 1 ? 'md:col-span-5 md:col-start-7' : 'md:col-span-6 md:col-start-3'}>
        <motion.div variants={{ hide: { clipPath: 'inset(0 0 100% 0)' }, show: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.2, ease } } }}>
        <button onClick={onClick} className="group block w-full overflow-hidden" aria-label={`Open photo: ${p.title}`}>
          <motion.img style={{ y }} src={photoUrl(p.id, 1100)} alt={p.title} loading="lazy" className="w-full h-auto scale-[1.12] group-hover:grayscale-0 grayscale-[30%] transition-[filter] duration-700" />
        </button>
        </motion.div>
      </motion.div>
      <div className={'md:col-span-3 ' + (side === 1 ? 'md:order-first md:col-start-2' : '')}>
        <div className="font-display text-5xl text-muted">{String(i + 1).padStart(2, '0')}</div>
        <div className="mt-2 text-lg">{p.title}</div>
        <div className="text-sm text-muted">{p.album}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ travel */

function TravelHero({ m }: { m: Model }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '-66.66%']);
  const pics = m.hero.slides.map(i => m.photos[i]).slice(0, 3);
  return (
    <section ref={ref} className="relative -mt-16 h-[300vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden text-white">
        <motion.div style={{ x }} className="absolute inset-y-0 left-0 flex w-[300vw]">
          {pics.map(p => (
            <div key={p.id} className="relative w-screen h-full">
              <img src={photoUrl(p.id, 2000)} alt={p.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
              <span className="absolute right-6 bottom-6 text-sm flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {p.title}</span>
            </div>
          ))}
        </motion.div>
        <div className="relative z-10 wrap h-full flex flex-col justify-end pb-20">
          <p className="text-sm tracking-[0.3em] uppercase text-white/70">{m.photographer} · {m.city}</p>
          <h1 className="mt-4 font-display text-[48px] sm:text-[96px] leading-[0.95] font-bold tracking-tight max-w-4xl"><Title text={m.hero.title} /></h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">{m.hero.text}</p>
          <p className="mt-8 text-xs tracking-[0.3em] uppercase text-white/60">Scroll to travel →</p>
        </div>
      </div>
    </section>
  );
}

function TravelWork({ m, onOpen }: { m: Model; onOpen: Open }) {
  const [album, setAlbum] = useState('All');
  const list = album === 'All' ? m.photos : m.photos.filter(p => p.album === album);
  return (
    <section id="work" className="py-24 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div><p className="text-sm tracking-[0.25em] uppercase text-accent">Field notes</p><h2 className="mt-2 font-display text-5xl sm:text-6xl font-bold tracking-tight">Places I keep going back to</h2></div>
          <Albums m={m} album={album} setAlbum={setAlbum} />
        </div>
        <div key={album} className="mt-12 grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[260px] gap-3">
          {list.map((p, i) => (
            <motion.button key={p.id} onClick={() => onOpen(list, i)} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: (i % 4) * 0.06, ease }}
              className={'group relative overflow-hidden rounded-lg ' + (i % 5 === 0 ? 'col-span-2 row-span-2' : i % 5 === 3 ? 'row-span-2' : '')} aria-label={`Open photo: ${p.title}`}>
              <img src={photoUrl(p.id, 900)} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.4s]" />
              <span className="absolute left-3 top-3 rounded-full bg-black/50 backdrop-blur px-2.5 py-1 text-[11px] text-white flex items-center gap-1"><MapPin className="w-3 h-3" />{p.album}</span>
              <span className="absolute left-3 bottom-3 right-3 text-left text-white font-medium drop-shadow opacity-0 group-hover:opacity-100 transition-opacity">{p.title}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ food & product */

function FoodHero({ m }: { m: Model }) {
  const pics = m.hero.slides.map(i => m.photos[i]);
  const extra = m.photos.filter(p => !m.hero.slides.includes(m.photos.indexOf(p))).slice(0, 2);
  const tiles = [...pics, ...extra].slice(0, 5);
  return (
    <section className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 pb-16 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center">
        <div>
          <p className="text-sm tracking-[0.25em] uppercase text-accent font-semibold">{m.photographer} · {m.city}</p>
          <h1 className="mt-5 font-display text-[50px] sm:text-[78px] leading-[0.98] font-semibold"><Title text={m.hero.title} /></h1>
          <p className="mt-5 text-lg text-muted max-w-md">{m.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('work')} className="btn-accent h-12 px-6">See the work</button>
            <button onClick={() => scrollToId('contact')} className="btn border border-line h-12 px-6">{m.enquiry.button}</button>
          </div>
        </div>
        <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[420px] sm:h-[560px]">
          {tiles.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, scale: 0.8, rotate: i % 2 ? 3 : -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.9, ease }}
              className={'overflow-hidden rounded-2xl ' + (i === 0 ? 'col-span-2 row-span-2' : i === 3 ? 'col-span-2' : '')}>
              <img src={photoUrl(p.id, i === 0 ? 1200 : 600)} alt={p.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-[1.2s]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoodWork({ m, onOpen }: { m: Model; onOpen: Open }) {
  const [album, setAlbum] = useState('All');
  const list = album === 'All' ? m.photos : m.photos.filter(p => p.album === album);
  return (
    <section id="work" className="py-24 bg-card scroll-mt-16">
      <div className="wrap">
        <div className="text-center">
          <h2 className="font-display text-5xl sm:text-6xl font-semibold">Shot for menus, packs & ads</h2>
          <div className="mt-6 flex justify-center"><Albums m={m} album={album} setAlbum={setAlbum} /></div>
        </div>
        <div key={album} className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {list.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: (i % 3) * 0.07, ease }}>
              <button onClick={() => onOpen(list, i)} className="group block w-full aspect-square overflow-hidden rounded-[28px] relative" aria-label={`Open photo: ${p.title}`}>
                <img src={photoUrl(p.id, 700)} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-[1s]" />
              </button>
              <div className="mt-3 flex justify-between text-sm"><span className="font-medium">{p.title}</span><span className="text-muted">{p.album}</span></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
