import { useState } from 'react'
import { motion } from 'framer-motion'

const services = [
  'Interior Design',
  'Color Consultation',
  'Project Management',
  'Furniture & Styling',
  'Kitchen / Bathroom',
  'Decorating',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-24 md:py-36 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="section-label text-gold/70 mb-6"
            >
              Get In Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-headline text-ivory text-balance mb-8"
            >
              Let&apos;s create something <em className="text-shimmer">beautiful</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-warm-gray leading-relaxed font-light mb-12"
            >
              Ready to transform your home? We&apos;d love to hear about your project.
              Reach out and we&apos;ll be in touch to arrange a complimentary discovery call.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-8"
            >
              {[
                {
                  label: 'Phone',
                  value: '0432 011 232',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M3 3h3l1.5 4-2 1.5a12 12 0 005 5L12 11l4 1.5V15a1 1 0 01-1 1A13 13 0 013 3z" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'Email',
                  value: 'enquiries@beautifulspacesid.com.au',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="2" y="4" width="14" height="10" rx="1" stroke="#C9A96E" strokeWidth="1.2"/>
                      <path d="M2 5l7 5 7-5" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'Studio',
                  value: '324 Churchill Avenue, Subiaco WA',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M9 2a5 5 0 015 5c0 4-5 9-5 9S4 11 4 7a5 5 0 015-5z" stroke="#C9A96E" strokeWidth="1.2"/>
                      <circle cx="9" cy="7" r="1.5" stroke="#C9A96E" strokeWidth="1.2"/>
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-sans text-xs text-gold tracking-widest uppercase mb-1">{item.label}</p>
                    <p className="font-sans text-ivory/80 text-sm font-light">{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex gap-4 mt-12 pt-12 border-t border-warm-gray/20"
            >
              {[
                { label: 'Instagram', href: 'https://instagram.com/beautiful_spaces_id' },
                { label: 'Facebook', href: 'https://www.facebook.com/Beautifulspacesinteriordesign' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/janine-nairn-73a35878/' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-warm-gray tracking-widest uppercase hover:text-gold transition-colors duration-300"
                >
                  {social.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 border border-gold/30 flex items-center justify-center mb-8">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4L19 7" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-ivory mb-4">Thank you!</h3>
                <p className="font-sans text-warm-gray font-light text-sm leading-relaxed max-w-xs">
                  We've received your enquiry and will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs text-gold tracking-widest uppercase mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b border-warm-gray/30 text-ivory placeholder-warm-gray/40 font-sans text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 font-light"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs text-gold tracking-widest uppercase mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="w-full bg-transparent border-b border-warm-gray/30 text-ivory placeholder-warm-gray/40 font-sans text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 font-light"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs text-gold tracking-widest uppercase mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-transparent border-b border-warm-gray/30 text-ivory placeholder-warm-gray/40 font-sans text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 font-light"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs text-gold tracking-widest uppercase mb-2">Service</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-charcoal border-b border-warm-gray/30 text-ivory font-sans text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 font-light cursor-pointer"
                  >
                    <option value="" className="text-warm-gray">Select a service</option>
                    {services.map(s => (
                      <option key={s} value={s} className="bg-charcoal">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs text-gold tracking-widest uppercase mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full bg-transparent border-b border-warm-gray/30 text-ivory placeholder-warm-gray/40 font-sans text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 resize-none font-light"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Enquiry
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <p className="font-sans text-xs text-warm-gray/50 text-center font-light">
                  We respond within one business day. All enquiries are confidential.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
