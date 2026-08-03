import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, LogIn, Link2, Send, Plus, Minus, Smartphone } from 'lucide-react'
import Reveal from '@/components/Reveal'
import nfcImg from '@/assets/nfc-tutorial.png'

const GOOGLE_STEPS = [
  { n:1, icon:LogIn, title:'Open your Google Business Profile', desc:'Sign in to your Google Business Profile account (Business Profile Manager) for the location you want reviews for.' },
  { n:2, icon:Star,  title:'Find the "Get more reviews" box',   desc:'On the homepage, scroll to the "Get more reviews" box and click Share review form to open the review link popup.' },
  { n:3, icon:Link2, title:'Copy your review link',             desc:'A popup appears with your unique Google review link (looks like g.page/.../review). Click to copy it.' },
  { n:4, icon:Send,  title:'Send the link to us',               desc:"Share that link with us through the contact form and we'll program your plaque so every tap opens it instantly." },
]
const NFC_STEPS = [
  { n:1, title:'Open NFC Tools & tap Write',       desc:'Download the free NFC Tools app (iOS & Android). Open it and select the Write tab from the bottom menu.' },
  { n:2, title:'Tap Add a record',                 desc:'Tap "Add a record" then choose URL/URI from the list of record types that appears.' },
  { n:3, title:'Paste your Google review link',    desc:'Enter your full Google review URL (starts with g.page/...) and tap OK to confirm.' },
  { n:4, title:'Write — then tap your plaque',     desc:'Hit Write / 96 Bytes, then hold your phone against the plaque until you see "Write Success". Done!' },
]
const FAQS = [
  { q:'Does the customer need to download an app?',  a:'No. NFC is built into modern smartphones. Customers simply tap their phone near the plaque and your Google reviews page opens — no app, no QR code, nothing to install.' },
  { q:'Which phones are compatible?',                a:'Premium Plaque works with all modern iPhones (XS and later) and the vast majority of Android phones released in the last several years.' },
  { q:'Is the plaque already programmed?',          a:"Your plaque is custom-programmed to your specific Google review link before it ships, based on the link you send us." },
  { q:'Can I change the link later?',               a:"Yes. Just send us the updated link and we'll reprogram the chip — no need to buy a new plaque." },
  { q:"What if a customer's tap doesn't work?",     a:'Most issues are due to phone cases with metal plates or NFC being switched off. Removing thick cases resolves it almost every time.' },
  { q:'How long does the plaque last?',             a:"The NFC chip and plaque are built to last for years of daily taps with no battery or maintenance. It's a one-time purchase." },
]

export default function SetupGuide() {
  const [openFaq, setOpenFaq] = useState(0)
  return (
    <div>
      <section className="hero-bg">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-3">Setup Guide</p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0f1f4b] mb-5 tracking-tight">Get your Google reviews link</h1>
          <p className="text-[#0f1f4b]/60 text-lg leading-relaxed">To program your plaque, we just need your unique Google review link. Here's exactly how to grab it in under a minute.</p>
        </Reveal>
      </section>

      {/* Google Steps */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Step 1 of 2</p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f1f4b] tracking-tight">Find your Google review link</h2>
          </Reveal>
          <div className="space-y-4 mb-10">
            {GOOGLE_STEPS.map((s,i) => (
              <Reveal key={s.n} delay={i*80}>
                <div className="flex gap-4 bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-5 card-hover">
                  <div className="w-10 h-10 rounded-full navy-gradient text-white flex items-center justify-center font-black text-sm flex-shrink-0">{s.n}</div>
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-[#f5a623]/10 flex items-center justify-center flex-shrink-0 mt-0.5"><s.icon className="h-4 w-4 text-[#e8930e]" /></div>
                    <div>
                      <h3 className="font-bold text-[#0f1f4b] mb-1">{s.title}</h3>
                      <p className="text-sm text-[#0f1f4b]/60 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center">
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#0f1f4b] animate-glow-gold">✦ Send Us Your Link</Link>
          </Reveal>
        </div>
      </section>

      {/* NFC programming */}
      <section className="nfc-bg py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Step 2 of 2 — Optional DIY</p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f1f4b] tracking-tight">Program it yourself with NFC Tools</h2>
            <p className="text-[#0f1f4b]/60 mt-3 max-w-lg mx-auto">Already have your plaque? Use the free NFC Tools app to program it yourself in under 2 minutes.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <Reveal direction="right">
              <div className="relative">
                <img src={nfcImg} alt="NFC Tools app step by step" className="w-full rounded-2xl shadow-2xl border border-[#0f1f4b]/[0.08]" />
                <div className="absolute -top-4 -right-4 gold-gradient text-[#0f1f4b] text-xs font-black px-4 py-2 rounded-full shadow-lg">✦ Program in 2 min</div>
              </div>
            </Reveal>
            <Reveal direction="left" delay={100}>
              <div className="flex flex-col gap-5">
                {NFC_STEPS.map(s => (
                  <div key={s.n} className="flex gap-4 items-start">
                    <div className="w-9 h-9 rounded-full gold-gradient text-[#0f1f4b] flex items-center justify-center font-black text-sm flex-shrink-0 shadow-md">{s.n}</div>
                    <div>
                      <h3 className="font-bold text-[#0f1f4b] mb-1">{s.title}</h3>
                      <p className="text-sm text-[#0f1f4b]/60 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-2 text-xs text-[#0f1f4b]/50 bg-[#0f1f4b]/[0.04] rounded-xl px-4 py-3 mt-2">
                  <Smartphone className="h-4 w-4 flex-shrink-0" />NFC Tools is free on the App Store and Google Play
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-2">Questions</p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0f1f4b] tracking-tight">Frequently asked questions</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQS.map((faq,i) => {
              const isOpen = openFaq === i
              return (
                <Reveal key={faq.q} delay={i*40}>
                  <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-xl overflow-hidden card-hover">
                    <button className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left min-h-[56px]"
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}>
                      <span className="font-semibold text-[#0f1f4b] text-sm sm:text-base">{faq.q}</span>
                      <span className="w-7 h-7 rounded-full bg-[#f5a623]/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300"
                        style={{transform: isOpen ? 'rotate(180deg)' : 'none'}}>
                        {isOpen ? <Minus className="h-4 w-4 text-[#e8930e]" /> : <Plus className="h-4 w-4 text-[#e8930e]" />}
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <p className="px-5 pb-4 text-sm text-[#0f1f4b]/60 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="navy-gradient rounded-3xl px-6 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#f5a623]/10 blur-3xl" />
            <div className="flex justify-center text-[#f5a623] mb-4 relative">{[...Array(5)].map((_,i)=><Star key={i} className="h-5 w-5 fill-current"/>)}</div>
            <h2 className="text-2xl sm:text-4xl font-black text-white mb-3 tracking-tight relative">Can't find your review link?</h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8 relative">No problem — reach out and we'll help you locate it and get your plaque set up.</p>
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#0f1f4b] relative">✦ Contact Us</Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
