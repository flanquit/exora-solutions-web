import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MessageSquareText, Phone, Send } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import Reveal from './Reveal.jsx'
import { brand, pillars } from '../data.js'

export default function Contact({ withHeading = true }) {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', company: '', services: [], message: '', _gotcha: '' })

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const toggleService = (service) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const selectedServices = form.services.length ? form.services.join(', ') : 'Not specified'
      const res = await fetch('https://formsubmit.co/ajax/consult@exorasol.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company || 'Not provided',
          services: selectedServices,
          message: form.message,
          _subject: `Exora website enquiry: ${form.services[0] || 'General enquiry'}${form.services.length > 1 ? ` (+${form.services.length - 1} more)` : ''}`,
          _template: 'table',
          _captcha: 'false',
          _gotcha: form._gotcha,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || (data.success !== 'true' && data.success !== true)) {
        throw new Error(data.message || 'Unable to send your enquiry right now.')
      }
      setSent(true)
    } catch (err) {
      setError('Could not send right now. Please email us directly at consult@exorasol.com.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          {withHeading && (
            <Reveal>
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> Contact Us</p>
              <h2 className="h2">LET'S BUILD YOUR<br /><span className="text-gradient">INTEGRATED SOLUTION</span></h2>
              <p className="lead">
                Whichever pillar you start with, every engagement is delivered under one promise.
              </p>
              <p className="contact__promise">{brand.tagline}</p>
            </Reveal>
          )}

          <Reveal delay={120}>
            <div className="contact__lines">
              <p className="section-label">GET IN TOUCH</p>
              <a className="contact__phone" href={`tel:${brand.phones[0].replace(/\s/g, '')}`}>
                <span className="contact__phone-icon"><Phone size={18} /></span>
                <span className="contact__phone-text">
                  <small>Call us</small>
                  {brand.phones[0]}
                </span>
                <ArrowUpRight size={17} />
              </a>
              <a className="contact__phone" href={`https://wa.me/263772228926?text=${encodeURIComponent('Hello Exora Solutions, I would like to enquire about your services.')}`} target="_blank" rel="noopener noreferrer">
                <span className="contact__phone-icon contact__phone-icon--wa"><WhatsAppIcon size={18} /></span>
                <span className="contact__phone-text">
                  <small>WhatsApp</small>
                  {brand.phones[1]}
                </span>
                <ArrowUpRight size={17} />
              </a>
              <a className="contact__phone" href={`mailto:${brand.email}`}>
                <span className="contact__phone-icon"><Mail size={18} /></span>
                <span className="contact__phone-text">
                  <small>Email us</small>
                  {brand.email}
                </span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="contact__visual">
              <img src="/images/1556763.jpg" alt="Business professionals shaking hands" loading="lazy" />
              <div className="contact__visual-label"><MessageSquareText size={18} /> ONE PARTNER. MULTIPLE SOLUTIONS.</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="contact__form-wrap">
          {sent ? (
            <div className="contact__success">
              <CheckCircle2 size={54} strokeWidth={1.4} />
              <h3>Thank you, {form.name.split(' ')[0] || 'there'}.</h3>
              <p>Your enquiry has been sent to <strong>consult@exorasol.com</strong>. Our team will be in touch shortly about your integrated solution.</p>
              <button className="btn btn--purple" type="button" onClick={() => { setSent(false); setError(''); setForm({ name: '', email: '', company: '', service: '', message: '', _gotcha: '' }) }}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={submit}>
              <div className="contact__form-head">
                <h3>Tell us what you need</h3>
                <p>Pick the solutions you’re interested in — we’ll handle the rest.</p>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>Full name *</span>
                  <input name="name" value={form.name} onChange={update} placeholder="Your name" required />
                </label>
                <label className="field">
                  <span>Email address *</span>
                  <input type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" required />
                </label>
              </div>
              <label className="field">
                <span>Organization</span>
                <input name="company" value={form.company} onChange={update} placeholder="Company or institution" />
              </label>
              <div className="field">
                <div className="field__label-row">
                  <span>Solutions of interest</span>
                  <span className="field__hint">{form.services.length ? `${form.services.length} selected` : 'Pick one or more'}</span>
                </div>
                <div className="service-picks" role="group" aria-label="Solutions of interest">
                  {pillars.map((pillar) => {
                    const active = form.services.includes(pillar.short)
                    return (
                      <button
                        key={pillar.number}
                        type="button"
                        className={`service-pick ${active ? 'service-pick--active' : ''}`}
                        onClick={() => toggleService(pillar.short)}
                        aria-pressed={active}
                      >
                        <span className="service-pick__check" aria-hidden="true">
                          {active ? '✓' : '+'}
                        </span>
                        <span className="service-pick__text">{pillar.short}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <label className="field">
                <span>Your message *</span>
                <textarea name="message" value={form.message} onChange={update} rows="4" placeholder="Tell us about your organization and goals" required />
              </label>
              <input type="text" name="_gotcha" value={form._gotcha} onChange={update} style={{display:'none'}} tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {error && <p className="contact__error" role="alert">{error}</p>}
              <button className="btn btn--orange contact__submit" type="submit" disabled={sending}>
                {sending ? 'Sending...' : 'Send Enquiry'} <Send size={17} />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
