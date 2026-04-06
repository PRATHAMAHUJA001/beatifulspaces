import { motion } from 'framer-motion'

const services = [
  {
    number: '01',
    title: 'Bespoke Interior Design',
    description:
      'End-to-end residential design tailored to your personality and lifestyle. From initial concept through to final styling, every detail is considered.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="9" height="9" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="16" y="3" width="9" height="9" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="3" y="16" width="9" height="9" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="16" y="16" width="9" height="9" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Color Consultation',
    description:
      "Transform a space with the power of color. Expert guidance on palettes that create the mood, atmosphere, and character you've been looking for.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M14 4C14 4 20 9 20 14C20 17.31 17.31 20 14 20C10.69 20 8 17.31 8 14C8 9 14 4 14 4Z" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Project Management',
    description:
      'Full oversight from demolition through to final styling. We coordinate trades, timelines, and budgets so your renovation is stress-free.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 22L5 8M10 22V14M15 22V10M20 22V6M23 6H17M5 5L8 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Furniture & Styling',
    description:
      'Curated furniture schedules and bespoke styling that bring a space to life. Every accessory, textile, and artwork placed with intention.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 18V14C4 12.9 4.9 12 6 12H22C23.1 12 24 12.9 24 14V18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M4 18H24M7 18V22M21 18V22M8 12V9C8 7.9 8.9 7 10 7H18C19.1 7 20 7.9 20 9V12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Kitchen & Bathroom Design',
    description:
      'Functional, beautiful kitchens and bathrooms designed for the way you live. From layout planning to material selection and finishes.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="6" width="20" height="16" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M4 11H24M9 6V4M19 6V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="14" cy="17" r="2" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Decorating Solutions',
    description:
      'Not ready for a full renovation? Our decorating service refreshes and revitalises your existing space with minimal disruption and maximum impact.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M18 4L24 10L10 24L4 24L4 18L18 4Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 7L21 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="section-label mb-4">What We Do</p>
            <h2 className="section-title max-w-lg text-balance">
              Design services as <em>complete</em> as your vision
            </h2>
          </div>
          <p className="font-sans text-warm-gray text-base leading-relaxed max-w-md font-light">
            Whether you're building from scratch or refreshing an existing home,
            we offer a full suite of design services to bring your vision to life.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-warm-gray-light/30">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-ivory p-10 hover:bg-cream transition-colors duration-400 cursor-default"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="text-gold group-hover:text-charcoal transition-colors duration-400">
                  {service.icon}
                </div>
                <span className="font-sans text-xs text-warm-gray-light tracking-widest">
                  {service.number}
                </span>
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-4 group-hover:text-gold transition-colors duration-400">
                {service.title}
              </h3>
              <p className="font-sans text-sm text-warm-gray leading-relaxed font-light">
                {service.description}
              </p>
              <div className="mt-8 w-0 h-px bg-gold group-hover:w-12 transition-all duration-600" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
