import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = ['All', 'Living', 'Kitchen', 'Bedroom', 'Bathroom', 'Outdoor']

const projects = [
  { id: 1, title: 'Subiaco Residence', category: 'Living', style: 'Contemporary Coastal', height: 'h-[520px]', img: '/portfolio-01.png', row: 'row-span-2' },
  { id: 2, title: 'Nedlands Kitchen', category: 'Kitchen', style: 'Modern Minimal', height: 'h-[250px]', img: '/portfolio-02.png', row: '' },
  { id: 3, title: 'Cottesloe Master Suite', category: 'Bedroom', style: 'Luxe Retreat', height: 'h-[250px]', img: '/portfolio-03.png', row: '' },
  { id: 4, title: 'Mosman Park Ensuite', category: 'Bathroom', style: 'Spa Inspired', height: 'h-[250px]', img: '/portfolio-04.png', row: '' },
  { id: 5, title: 'Claremont Living', category: 'Living', style: 'Warm Contemporary', height: 'h-[520px]', img: '/portfolio-05.png', row: 'row-span-2' },
  { id: 6, title: 'Dalkeith Outdoor', category: 'Outdoor', style: 'Alfresco Living', height: 'h-[250px]', img: '/portfolio-06.png', row: '' },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory)

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="section-label text-gold/70 mb-4">Our Portfolio</p>
            <h2 className="font-serif text-headline text-ivory text-balance">
              Spaces we&apos;ve <em className="text-shimmer">transformed</em>
            </h2>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-300 ${
                  activeCategory === cat
                    ? 'border-gold bg-gold text-charcoal'
                    : 'border-warm-gray/30 text-warm-gray hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`${project.row} relative overflow-hidden cursor-pointer group`}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className={`${project.height} relative overflow-hidden bg-stone/20`}>
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover overlay */}
                  <AnimatePresence>
                    {hoveredId === project.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-charcoal/80 flex flex-col items-start justify-end p-8"
                      >
                        <motion.p
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.05 }}
                          className="font-sans text-xs text-gold tracking-widest uppercase mb-2"
                        >
                          {project.category} · {project.style}
                        </motion.p>
                        <motion.h3
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="font-serif text-2xl text-ivory"
                        >
                          {project.title}
                        </motion.h3>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '3rem' }}
                          transition={{ delay: 0.15, duration: 0.4 }}
                          className="h-px bg-gold mt-4"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Default label */}
                  {hoveredId !== project.id && (
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/60 to-transparent">
                      <p className="font-serif text-ivory text-sm">{project.title}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-sans text-warm-gray text-sm mb-6 font-light">
            Want to see more? We&apos;d love to show you the full portfolio.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-3 border border-gold/50 text-gold font-sans font-medium text-xs tracking-widest uppercase px-8 py-4 hover:bg-gold hover:text-charcoal transition-all duration-400 hover:gap-5"
          >
            Start Your Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
