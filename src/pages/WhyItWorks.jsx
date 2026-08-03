import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Search, ShieldCheck, Zap, Tag, TrendingUp, PenSquare, X, Check, Coffee, Scissors, Stethoscope, Briefcase, Wrench, Building2, Dumbbell, Home as HomeIcon } from 'lucide-react'
import Reveal from '@/components/Reveal'

const REASONS = [
  { icon:Star,        title:'Reviews are the new word of mouth', desc:'93% of consumers read online reviews before choosing a local business. More 5-star reviews directly mean more walk-ins, calls, and sales.' },
  { icon:Search,      title:'Climb higher in Google search',     desc:'Google ranks businesses with more recent, positive reviews higher in Maps and local search. Fresh reviews keep you visible and ahead of competitors.' },
  { icon:ShieldCheck, title:'Build instant trust',               desc:'A strong review profile reassures new customers before they ever speak to you. Trust converts browsers into paying customers.' },
  { icon:Zap,         title:'Remove all the friction',           desc:"Most happy customers never leave a review simply because it's a hassle. One tap removes every excuse and captures the moment of satisfaction." },
  { icon:Tag,         title:'Cheaper than ads',                  desc:"A single plaque works 24/7 for years with no per-click cost. It's one of the highest-ROI marketing tools a local business can own." },
  { icon:PenSquare,   title:'Compound your reputation',          desc:'Every review builds on the last. The more you collect, the stronger your brand looks — and the easier it is to win the next customer.' },
]
const WITHOUT = ['Customers forget to leave reviews','Awkwardly asking people in person','Reviews trickle in slowly','Lower ranking on Google Maps','Competitors look more trustworthy']
const WITH    = ['Reviews captured at peak happiness','A simple, modern tap — no asking','Steady stream of fresh 5-star reviews','Higher local search visibility','You become the obvious choice']
const INDUSTRIES = [
  {icon:Coffee,      label:'Cafes & Restaurants'},{icon:Scissors,   label:'Salons & Barbers'},
  {icon:Stethoscope, label:'Clinics & Dentists'}, {icon:Briefcase,  label:'Retail Stores'},
  {icon:Wrench,      label:'Auto & Repair'},       {icon:Building2,  label:'Hotels & Stays'},
  {icon:Dumbbell,    label:'Gyms & Studios'},      {icon:HomeIcon,   label:'Real Estate'},
]

export default function WhyItWorks() {
  return (
    <div>
      <section className="hero-bg">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-3">Why Your Business Needs It</p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0f1f4b] mb-5 tracking-tight leading-tight">Reviews build reputations.<br/>Reputations build businesses.</h1>
          <p className="text-[#0f1f4b]/60 text-lg leading-relaxed max-w-2xl mx-auto">In the local economy, your Google reviews are your storefront. Premium Plaque turns every satisfied customer into a powerful, free piece of marketing.</p>
        </Reveal>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {REASONS.map((r,i) => (
              <Reveal key={r.title} delay={(i%3)*90}>
                <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-6 card-hover h-full">
                  <div className="w-11 h-11 rounded-xl bg-[#f5a623]/10 flex items-center justify-center mb-4"><r.icon className="h-5 w-5 text-[#e8930e]" /></div>
                  <h3 className="font-bold text-[#0f1f4b] mb-2">{r.title}</h3>
                  <p className="text-sm text-[#0f1f4b]/60 leading-relaxed">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">The Difference</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] tracking-tight">Before &amp; after Premium Plaque</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5">
            <Reveal direction="right">
              <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-8 h-full">
                <h3 className="font-bold text-[#0f1f4b] mb-5">Without a plaque</h3>
                <ul className="space-y-4">
                  {WITHOUT.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#0f1f4b]/65">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0"><X className="h-3 w-3 text-rose-500" /></span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal direction="left" delay={100}>
              <div className="navy-gradient rounded-2xl p-8 h-full">
                <h3 className="font-bold text-white mb-5">With Premium Plaque</h3>
                <ul className="space-y-4">
                  {WITH.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-400/20 flex items-center justify-center flex-shrink-0"><Check className="h-3 w-3 text-emerald-400" /></span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Built for Every Counter</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] tracking-tight">Perfect for local businesses like yours</h2>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {INDUSTRIES.map((ind,i) => (
              <Reveal key={ind.label} delay={(i%4)*70}>
                <div className="bg-white border border-[#0f1f4b]/[0.07] rounded-xl p-5 flex flex-col items-center text-center gap-3 card-hover">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><ind.icon className="h-5 w-5 text-blue-600" /></div>
                  <p className="text-sm font-semibold text-[#0f1f4b]">{ind.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center">
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#0f1f4b]">✦ Get a Plaque for Your Business</Link>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="navy-gradient rounded-3xl px-6 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#f5a623]/10 blur-3xl" />
            <div className="flex justify-center text-[#f5a623] mb-4 relative">{[...Array(5)].map((_,i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 tracking-tight relative">Your competitors are collecting reviews. Are you?</h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8 relative">Don't leave your reputation to chance. Start turning every visit into a 5-star review today.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative">
              <Link to="/contact" className="btn-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#0f1f4b]">✦ Get Your Plaque</Link>
              <Link to="/setup-guide" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-white border-2 border-white/25 hover:bg-white/10 transition-all">See Setup Guide</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
