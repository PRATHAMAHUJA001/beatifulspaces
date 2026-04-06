import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function About() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-36 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — image stack with parallax */}
          <motion.div
            className="relative h-[500px] md:h-[680px]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              style={{ y }}
              className="absolute inset-0 right-12 rounded-sm overflow-hidden"
            >
              <img
                src="/studio.png"
                alt="Beautiful Spaces design studio"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-8 right-0 md:right-4 w-48 glass p-6 shadow-xl z-10"
            >
              <p className="font-serif text-3xl text-gold font-light">14+</p>
              <p className="font-sans text-xs text-charcoal tracking-widest uppercase mt-1">Years crafting beautiful spaces</p>
            </motion.div>

            <div className="absolute top-0 right-12 w-16 h-16 border-t border-r border-gold/30" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-gold/30" />
          </motion.div>

          {/* Right — content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="section-label mb-6"
            >
              Our Story
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="section-title mb-8 text-balance"
            >
              Design that speaks <em>your</em> language
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-5 font-sans text-warm-gray leading-relaxed font-light mb-10"
            >
              <p>
                Beautiful Spaces was founded on a simple belief: your home should be a reflection of who you are —
                not a showroom for trends. Led by principal designer <strong className="text-charcoal font-medium">Janine Nairn</strong>,
                our boutique studio has been creating extraordinary residential interiors across Perth for over a decade.
              </p>
              <p>
                Every project begins with listening. We take the time to understand how you live, what inspires you,
                and what you dream your home could be. Then we make it happen — beautifully, and on budget.
              </p>
              <p>
                From full renovations to colour consultations, we partner with you every step of the way,
                coordinating trades, sourcing materials, and managing every detail so you don't have to.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-6 mb-12"
            >
              {[
                'Interior Design Institute Graduate',
                'Perth-based, WA-wide',
                'Boutique & personalised',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-gold" />
                  <span className="font-sans text-xs text-warm-gray tracking-wide">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Work With Us
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Process strip */}
        <div className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-warm-gray-light/30">
          {[
            { step: '01', title: 'Discovery', desc: 'We listen to your vision, lifestyle, and goals.' },
            { step: '02', title: 'Design', desc: 'Concepts, mood boards, materials, and layouts.' },
            { step: '03', title: 'Manage', desc: 'We coordinate every trade and timeline.' },
            { step: '04', title: 'Style', desc: 'Final styling that brings the whole space alive.' },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="font-sans text-xs text-gold tracking-widest mb-3">{item.step}</p>
              <h4 className="font-serif text-lg text-charcoal mb-2">{item.title}</h4>
              <p className="font-sans text-xs text-warm-gray leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
