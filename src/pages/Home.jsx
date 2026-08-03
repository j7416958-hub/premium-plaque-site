import React from 'react'
import { Link } from 'react-router-dom'
import { Star, MapPin, Smartphone, TrendingUp, Wifi, ShieldCheck, Search, Repeat, Zap } from 'lucide-react'
import Reveal from '@/components/Reveal'
import plaqueImg from '@/assets/plaque-product.png'

const STEPS = [
  { n:'01', icon:MapPin,     bg:'bg-blue-50',   ic:'text-blue-600',  title:'Place your plaque',     desc:'Set it on your counter, reception desk, or table. It looks premium and invites a tap.' },
  { n:'02', icon:Smartphone, bg:'bg-amber-50',  ic:'text-amber-600', title:'Customer taps phone',   desc:'A quick tap with any modern phone — no app, no QR scanning, no typing required.' },
  { n:'03', icon:Star,       bg:'bg-blue-50',   ic:'text-blue-600',  title:'They land on Google',   desc:'Your Google review page opens instantly, ready for them to leave 5 glowing stars.' },
  { n:'04', icon:TrendingUp, bg:'bg-amber-50',  ic:'text-amber-600', title:'Your reputation grows', desc:'More reviews mean higher rankings, more trust, and more customers walking in.' },
]
const STATS = [
  { val:'5×',   lbl:'More reviews vs asking verbally' },
  { val:'2s',   lbl:'Average time to open Google review' },
  { val:'0',    lbl:'Apps to download' },
  { val:'100%', lbl:'Works on iPhone & Android' },
]
const FEATURES = [
  { icon:Wifi,        title:'No app required',           desc:'Built on universal NFC. Customers just tap — works out of the box on iPhone and Android.' },
  { icon:ShieldCheck, title:'Premium, durable build',    desc:'A clean, sturdy plaque that looks at home on any counter and lasts for years of taps.' },
  { icon:Star,        title:'Goes straight to Google',   desc:'Programmed to your exact Google review link, so customers skip the search entirely.' },
  { icon:Search,      title:'Boosts local SEO',          desc:'More fresh reviews push your business higher in Google Maps and local search results.' },
  { icon:Repeat,      title:'Reusable & reprogrammable', desc:'Moving locations or changing pages? The chip can be reprogrammed anytime.' },
  { icon:Zap,         title:'Set up in minutes',         desc:'Comes ready to go. Place it down and start collecting reviews the same day.' },
]
const TESTIMONIALS = [
  { q:'We went from 12 reviews to over 90 in two months. Customers actually enjoy tapping it — it feels modern.', name:'Maya R.',    role:'Cafe Owner',    av:'bg-amber-100 text-amber-800' },
  { q:'No more awkwardly asking people to review us. They tap on the way out and it just works. Game changer.',   name:'James T.',   role:'Barbershop',    av:'bg-emerald-100 text-emerald-800' },
  { q:'Patients love how easy it is. Our Google rating climbed and we now show up first in local searches.',      name:'Dr. Lana K.',role:'Dental Clinic',  av:'bg-rose-100 text-rose-800' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero-bg relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#0f1f4b]/[0.05] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#f5a623]/[0.08] blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-12 items-center">
          <Reveal direction="right">
            <div className="inline-flex items-center gap-2 bg-[#0f1f4b]/[0.07] border border-[#0f1f4b]/[0.1] rounded-full px-4 py-1.5 text-xs font-semibold text-[#0f1f4b] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-badge-pulse" />
              NFC-Powered · No App Needed
            </div>
            <h1 className="text-4xl sm:text-5xl font-black leading-[1.07] text-[#0f1f4b] mb-5 tracking-tight">
              Turn happy customers into{' '}
              <span className="blue-gold-text">5-star Google reviews</span>{' '}
              with one tap.
            </h1>
            <p className="text-[#0f1f4b]/60 text-lg leading-relaxed mb-8 max-w-md">
              Premium Plaque is a sleek NFC review plaque for your counter. Customers tap their phone and land straight on your Google review page — no apps, no searching, no friction.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <Link to="/contact" className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-[#0f1f4b] animate-glow-gold">
                ✦ Get Your Plaque
              </Link>
              <Link to="/why-it-works" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-semibold text-[#0f1f4b] border-2 border-[#0f1f4b]/20 hover:border-[#0f1f4b]/50 hover:bg-[#0f1f4b]/[0.03] transition-all">
                Why It Works
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#0f1f4b]/55">
              <span className="flex text-[#f5a623]">
                {[...Array(5)].map((_,i) => <Star key={i} className="h-4 w-4 fill-current animate-star-pop" style={{animationDelay:`${i*80}ms`}} />)}
              </span>
              Loved by cafes, salons, clinics &amp; retail stores
            </div>
          </Reveal>

          <Reveal direction="left" delay={150}>
            <div className="relative flex justify-center items-center py-10">
              <div className="pointer-events-none absolute w-56 h-72 sm:w-64 sm:h-80 rounded-3xl border-2 border-[#f5a623]/35 animate-ring-out" />
              <div className="pointer-events-none absolute w-56 h-72 sm:w-64 sm:h-80 rounded-3xl border-2 border-blue-400/25 animate-ring-out [animation-delay:0.7s]" />
              <img src={plaqueImg} alt="Premium Plaque NFC product" className="relative w-48 sm:w-60 md:w-64 drop-shadow-2xl rounded-2xl animate-float z-10" />
              <div className="absolute -top-2 -right-2 sm:-right-6 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-xl z-20 animate-float-slow">⭐</div>
              <div className="absolute bottom-14 -left-2 sm:-left-8 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-lg z-20 animate-float-med [animation-delay:1s]">⭐</div>
              <div className="absolute bottom-4 right-4 sm:right-8 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center text-base z-20 animate-float [animation-delay:2s]">⭐</div>
              <div className="absolute -bottom-5 right-4 sm:right-6 navy-gradient text-white text-xs font-semibold px-4 py-2 rounded-full shadow-xl flex items-center gap-2 animate-tap-toast z-20">
                <span className="w-2 h-2 rounded-full bg-[#f5a623]" /> Tap to review
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="navy-gradient py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-evenly gap-4">
          {[['1,200+','plaques tapped daily'],['3.2×','more reviews on average'],['2–4 days','shipping'],['100%','iPhone & Android']].map(([v,l]) => (
            <div key={l} className="flex items-center gap-2 text-sm text-white/70">
              <strong className="text-white font-bold">{v}</strong> {l}
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] mb-4 tracking-tight">From tap to review in seconds</h2>
            <p className="text-[#0f1f4b]/60 leading-relaxed">No friction, no learning curve. Premium Plaque makes leaving a review the easiest thing your customer does all day.</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {STEPS.map((s,i) => (
              <Reveal key={s.n} delay={i*90}>
                <div className="relative bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-6 card-hover h-full overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1 gold-gradient" />
                  <span className="absolute top-4 right-4 text-3xl font-black text-[#0f1f4b]/[0.06]">{s.n}</span>
                  <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                    <s.icon className={`h-5 w-5 ${s.ic}`} />
                  </div>
                  <h3 className="font-bold text-[#0f1f4b] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#0f1f4b]/60 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="navy-gradient rounded-2xl px-6 sm:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#f5a623]/10 blur-2xl" />
            {STATS.map((s,i) => (
              <div key={s.lbl} className="animate-count-up" style={{animationDelay:`${i*100}ms`}}>
                <p className="text-3xl sm:text-4xl font-black gold-text mb-1">{s.val}</p>
                <p className="text-xs text-white/60 leading-snug">{s.lbl}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-alt py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Why Customers Love It</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] tracking-tight">Everything you need to win more reviews</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f,i) => (
              <Reveal key={f.title} delay={(i%3)*90}>
                <div className="bg-white border border-[#0f1f4b]/[0.07] rounded-2xl p-6 card-hover h-full">
                  <div className="w-11 h-11 rounded-xl bg-[#f5a623]/10 flex items-center justify-center mb-4">
                    <f.icon className="h-5 w-5 text-[#e8930e]" />
                  </div>
                  <h3 className="font-bold text-[#0f1f4b] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#0f1f4b]/60 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Real Results</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] tracking-tight">Businesses that tapped into growth</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t,i) => (
              <Reveal key={t.name} delay={i*90}>
                <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-6 card-hover flex flex-col gap-4 h-full">
                  <div className="flex text-[#f5a623]">{[...Array(5)].map((_,j) => <Star key={j} className="h-4 w-4 fill-current" />)}</div>
                  <p className="text-[#0f1f4b]/70 text-sm leading-relaxed italic flex-1">"{t.q}"</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.av}`}>{t.name[0]}</div>
                    <div>
                      <p className="font-bold text-[#0f1f4b] text-sm">{t.name}</p>
                      <p className="text-[#0f1f4b]/50 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="navy-gradient rounded-3xl px-6 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#f5a623]/10 blur-3xl" />
            <div className="flex justify-center text-[#f5a623] mb-4 relative">
              {[...Array(5)].map((_,i) => <Star key={i} className="h-5 w-5 fill-current animate-star-pop" style={{animationDelay:`${i*80}ms`}} />)}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 tracking-tight relative">Ready to collect more 5-star reviews?</h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8 relative">Get your custom NFC Google review plaque and start growing your reputation today.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative">
              <Link to="/contact" className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#0f1f4b] text-base animate-glow-gold">✦ Get Your Plaque</Link>
              <Link to="/setup-guide" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-white border-2 border-white/25 hover:bg-white/10 transition-all text-base">See Setup Guide</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
