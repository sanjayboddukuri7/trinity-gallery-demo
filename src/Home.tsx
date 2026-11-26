import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarCheck, Expand, Gauge, Images, LayoutGrid, MessageCircle, Search, Smartphone, X, Check,
} from 'lucide-react';
import { MODELS, UNSPLASH, photoUrl, type Model } from './models';
import { FadeImg, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Model['theme'] = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F',
  display: '"Playfair Display", Georgia, serif', dark: true,
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => {
    document.title = 'Trinity Gallery (Prototype) — photography gallery websites by Trinity Tech';
  }, []);
  const collage = [MODELS[0].photos[0], MODELS[2].photos[0], MODELS[1].photos[1], MODELS[3].photos[1], MODELS[0].photos[5], MODELS[2].photos[6]];

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample photographer websites by Trinity Tech. Studios are made up; photos are free images from Unsplash, credited on each site.</span>
        </div>
      </div>

      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY GALLERY <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your gallery site <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is a photography gallery website?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Your best photos,<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">shown full-screen.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              A gallery website is a <b className="text-white">photographer's own portfolio site</b>: big, beautiful photos sorted into albums,
              your packages and prices, and a simple way for clients to book you. It looks far more professional than sending a Google
              Drive link or only an Instagram page.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{MODELS.length} sample photographer websites</b> below, each in a different style.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {MODELS.length} websites <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the gallery websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5" aria-hidden>
            {collage.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                className={`rounded-2xl overflow-hidden bg-white/5 ${i % 3 === 1 ? 'translate-y-6' : ''} aspect-[3/4]`}>
                <FadeImg src={photoUrl(p.id, 500)} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram vs own site */}
      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Instagram is great. Your own site is better for bookings.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">Keep posting on Instagram, and send serious clients to a site that is all about you.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><Smartphone className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Only Instagram</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Small, cropped photos', 'Work mixed with everyday posts', 'No prices or packages', 'Enquiries lost in DMs', 'Hard to find on Google'].map(x => (
                    <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><Images className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your gallery website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Full-screen, sharp photos', 'Organised albums clients can browse', 'Packages and prices up front', 'Enquiry form and WhatsApp in one tap', 'Shows up when people search your city'].map(x => (
                    <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Gallery models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Pick a style.</h2>
            <p className="mt-4 text-white/60 text-lg">Each site has its own look. Yours gets your photos, logo, packages and city.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {MODELS.map((m, i) => <ModelCard key={m.slug} model={m} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">Another kind of photography?</div>
                <p className="text-sm text-white/60 mt-1">Maternity, newborn, real estate, events, wildlife, architecture… we design it around your work.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every gallery website includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Images, t: 'Full-screen slideshow', d: 'Your best shots greet every visitor.' },
              { icon: LayoutGrid, t: 'Albums & filters', d: 'Wedding, portraits, travel… clients jump to what they need.' },
              { icon: Expand, t: 'Photo viewer', d: 'Full-screen view with swipe on phones and arrow keys on laptops.' },
              { icon: Gauge, t: 'Fast loading', d: 'Compressed, lazy-loaded images that stay sharp.' },
              { icon: CalendarCheck, t: 'Packages & booking', d: 'Clear prices and an enquiry form with the shoot date.' },
              { icon: MessageCircle, t: 'WhatsApp button', d: 'Clients message you in one tap.' },
              { icon: Smartphone, t: 'Made for phones', d: 'Most clients first see your work on a phone.' },
              { icon: Search, t: 'Found on Google', d: 'Titles and descriptions set up for "photographer in your city".' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5">
                <x.icon className="w-5 h-5 text-[#B9771E]" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#3B362E]">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <Images className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready to show your work properly?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Send us your best photos. Trinity Tech builds your gallery website, ready to share.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the gallery websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Gallery (Prototype)</b> is a prototype by Trinity Tech. Photos from <a href={UNSPLASH} target="_blank" rel="noreferrer" className="underline underline-offset-2">Unsplash</a>, credited on each site.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ model, index }: { model: Model; index: number }) {
  const cover = model.photos[model.hero.slides[0]];
  const strip = model.photos.slice(1, 4);
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${model.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col bg-white text-[#17140F] hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="relative h-64 overflow-hidden" style={{ background: model.theme.bg }}>
          <FadeImg src={photoUrl(cover.id, 900)} alt="" className="w-full h-full object-cover group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute left-5 bottom-4 text-white">
            <div className="text-xs uppercase tracking-[0.2em] text-white/70">Model {index + 1}</div>
            <div className="text-3xl font-semibold" style={{ fontFamily: model.theme.display }}>{model.studio}</div>
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-lg">{model.kind}</h3>
          <p className="mt-1 text-sm text-[#3B362E] flex-1">{model.usedBy}</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {strip.map(p => <div key={p.id} className="aspect-square rounded-xl overflow-hidden bg-[#F1ECE2]"><FadeImg src={photoUrl(p.id, 300)} alt="" className="w-full h-full object-cover" /></div>)}
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9771E]">Open this website <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
        </div>
      </a>
    </Reveal>
  );
}
