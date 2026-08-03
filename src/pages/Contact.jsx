import React, { useState } from 'react'
import { Star, Mail, Globe, Clock3, Check, Loader2, AlertCircle } from 'lucide-react'
import Reveal from '@/components/Reveal'

const ACCESS_KEY = '6591bfc5-90de-4cad-977b-bb385d164981'

export default function Contact() {
  const [form, setForm] = useState({ name:'', business:'', email:'', phone:'', plaques:'1 plaque', message:'' })
  const [status, setStatus] = useState('idle')
  const [submitted, setSubmitted] = useState(false)

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const onSubmit = async e => {
    e.preventDefault(); setStatus('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method:'POST',
        headers:{'Content-Type':'application/json', Accept:'application/json'},
        body: JSON.stringify({ access_key:ACCESS_KEY, subject:`New inquiry from ${form.name||'website'}`, from_name:'Premium Plaque Website', ...form }),
      })
      const data = await res.json()
      if (data.success) { setSubmitted(true); setStatus('idle') } else setStatus('error')
    } catch { setStatus('error') }
  }

  const inp = 'w-full rounded-xl border border-[#0f1f4b]/[0.12] px-4 py-3 text-sm text-[#0f1f4b] placeholder-[#0f1f4b]/35 focus:outline-none focus:ring-2 focus:ring-[#f5a623]/50 focus:border-[#f5a623]/50 transition-all bg-white'

  return (
    <div>
      <section className="hero-bg">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#e8930e] mb-3">Get in Touch</p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0f1f4b] mb-5 tracking-tight">Let's get your plaque ready</h1>
          <p className="text-[#0f1f4b]/60 text-lg leading-relaxed">Tell us about your business and we'll set you up with a custom NFC Google review plaque. Questions are always welcome.</p>
        </Reveal>
      </section>

      <section className="py-12 sm:py-16 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <Reveal direction="right" className="lg:col-span-2">
              <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-black text-[#0f1f4b] mb-1">Send us an inquiry</h2>
                <p className="text-sm text-[#0f1f4b]/50 mb-7">Fill in the form and we'll be in touch within 1 business day.</p>
                {submitted ? (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
                    <h3 className="font-black text-[#0f1f4b] mb-2">Inquiry sent!</h3>
                    <p className="text-sm text-[#0f1f4b]/60">We'll get back to you within 1 business day.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">Your name <span className="text-[#f5a623]">*</span></label>
                        <input name="name" required value={form.name} onChange={onChange} placeholder="Jane Smith" className={inp} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">Business name</label>
                        <input name="business" value={form.business} onChange={onChange} placeholder="Jane's Café" className={inp} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">Email <span className="text-[#f5a623]">*</span></label>
                        <input name="email" type="email" required value={form.email} onChange={onChange} placeholder="you@business.com" className={inp} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">Phone</label>
                        <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="(555) 123-4567" className={inp} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">How many plaques?</label>
                      <select name="plaques" value={form.plaques} onChange={onChange} className={inp}>
                        <option>1 plaque</option><option>2-5 plaques</option><option>6-10 plaques</option><option>10+ plaques</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0f1f4b]/70 mb-1.5 uppercase tracking-wide">Message <span className="text-[#f5a623]">*</span></label>
                      <textarea name="message" required rows={5} value={form.message} onChange={onChange} placeholder="Tell us about your business and what you're looking for..." className={`${inp} resize-none`} />
                    </div>
                    {status === 'error' && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2.5 text-sm text-rose-600">
                        <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        Something went wrong. Please try again or email <a href="mailto:j7416958@gmail.com" className="underline font-semibold ml-1">j7416958@gmail.com</a>.
                      </div>
                    )}
                    <button type="submit" disabled={status==='loading'}
                      className="btn-gold w-full py-3.5 rounded-full font-bold text-[#0f1f4b] text-base disabled:opacity-60 flex items-center justify-center gap-2 min-h-[52px]">
                      {status==='loading' ? <><Loader2 className="h-4 w-4 animate-spin"/>Sending...</> : '✦ Send Inquiry'}
                    </button>
                    <p className="text-xs text-[#0f1f4b]/40 text-center">We respect your privacy. Your details are only used to reply to you.</p>
                  </form>
                )}
              </div>
            </Reveal>

            <Reveal direction="left" delay={100} className="flex flex-col gap-5">
              <div className="bg-white border border-[#0f1f4b]/[0.08] rounded-2xl p-6 shadow-sm">
                <h3 className="font-black text-[#0f1f4b] mb-5">Contact details</h3>
                <ul className="space-y-4">
                  {[
                    { icon:Mail,   label:'Email',         val:'j7416958@gmail.com',   href:'mailto:j7416958@gmail.com', bg:'bg-[#f5a623]/10 text-[#e8930e]' },
                    { icon:Globe,  label:'Website',       val:'premiumplaque.com',    href:null,                        bg:'bg-blue-50 text-blue-600' },
                    { icon:Clock3, label:'Response time', val:'Within 1 business day',href:null,                        bg:'bg-emerald-50 text-emerald-600' },
                  ].map(item => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className={`w-9 h-9 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}><item.icon className="h-4 w-4"/></span>
                      <div>
                        <p className="text-xs text-[#0f1f4b]/45">{item.label}</p>
                        {item.href
                          ? <a href={item.href} className="font-semibold text-[#0f1f4b] text-sm hover:text-[#e8930e] transition-colors">{item.val}</a>
                          : <p className="font-semibold text-[#0f1f4b] text-sm">{item.val}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="navy-gradient rounded-2xl p-6 flex-1">
                <ul className="space-y-3 mb-5">
                  {['Custom-programmed to your Google review link','Bulk pricing for multiple locations','Free guidance on setup & placement','Reprogrammable anytime you need'].map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Check className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0"/>{item}
                    </li>
                  ))}
                </ul>
                <div className="flex text-[#f5a623] mb-2">{[...Array(5)].map((_,i)=><Star key={i} className="h-4 w-4 fill-current"/>)}</div>
                <p className="text-xs text-white/50">Join the businesses growing with Premium Plaque.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
