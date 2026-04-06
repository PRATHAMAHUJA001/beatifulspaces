import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Sarah & Michael T.',
    location: 'Subiaco, WA',
    text: "Working with Beautiful Spaces was the best decision we made during our renovation. Janine understood our vision immediately and turned it into something even better than we imagined. The entire process was stress-free and the result is absolutely stunning.",
    rating: 5,
  },
  {
    name: 'Claire R.',
    location: 'Claremont, WA',
    text: "I was overwhelmed by our renovation project before finding Beautiful Spaces. Janine and her team took over everything — from the colour palette to coordinating trades — and delivered on time and on budget. Our home is unrecognisable in the best possible way.",
    rating: 5,
  },
  {
    name: 'James & Fiona M.',
    location: 'Nedlands, WA',
    text: "Janine has an incredible eye for detail and a real gift for understanding what her clients want, even when we couldn't articulate it ourselves. Our kitchen and living space feel like they belong in a magazine. Highly recommend.",
    rating: 5,
  },
  {
    name: 'Natalie B.',
    location: 'Mosman Park, WA',
    text: "The colour consultation alone transformed our home. Janine has an extraordinary ability to see potential in a space and then make it a reality. The whole team were professional, responsive, and genuinely passionate about the outcome.",
    rating: 5,
  },
  {
    name: 'David & Karen H.',
    location: 'Cottesloe, WA',
    text: "We've used Beautiful Spaces twice now — first for our main home, now for our holiday house. Every time, the result exceeds expectations. Janine just gets it. We wouldn't use anyone else.",
    rating: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#C9A96E">
          <path d="M6 1L7.5 4.5H11L8.2 6.8L9.2 10.5L6 8.5L2.8 10.5L3.8 6.8L1 4.5H4.5L6 1Z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDir(1)
      setCurrent(c => (c + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const go = (index: number) => {
    setDir(index > current ? 1 : -1)
    setCurrent(index)
  }

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
  }

  return (
    <section id="testimonials" className="py-24 md:py-36 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="section-label mb-6"
            >
              Client Stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="section-title text-balance mb-8"
            >
              What our clients <em>say</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-warm-gray leading-relaxed font-light mb-10"
            >
              Our greatest reward is hearing how a beautifully designed home has changed
              the way our clients live. Here are some of their stories.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center gap-6"
            >
              <div>
                <p className="font-serif text-4xl text-gold font-light">14</p>
                <p className="font-sans text-xs text-warm-gray tracking-widest uppercase mt-1">5-star reviews</p>
              </div>
              <div className="w-px h-12 bg-warm-gray-light/50" />
              <div>
                <p className="font-serif text-4xl text-gold font-light">100%</p>
                <p className="font-sans text-xs text-warm-gray tracking-widest uppercase mt-1">Would recommend</p>
              </div>
            </motion.div>
          </div>

          {/* Right — testimonial carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative bg-cream p-10 md:p-12 min-h-[320px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-6 right-8 font-serif text-[120px] text-gold/10 leading-none select-none">
                &ldquo;
              </div>

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={current}
                  custom={dir}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <StarRating count={testimonials[current].rating} />
                  <blockquote className="font-serif text-lg text-charcoal leading-relaxed mt-6 mb-8 italic font-light">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </blockquote>
                  <div>
                    <p className="font-sans font-medium text-charcoal text-sm">{testimonials[current].name}</p>
                    <p className="font-sans text-xs text-warm-gray mt-1">{testimonials[current].location}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-3 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`h-px transition-all duration-400 ${
                      i === current ? 'w-8 bg-gold' : 'w-4 bg-warm-gray-light hover:bg-gold/50'
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-4 justify-end">
              <button
                onClick={() => go((current - 1 + testimonials.length) % testimonials.length)}
                className="w-12 h-12 border border-warm-gray-light flex items-center justify-center text-warm-gray hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={() => go((current + 1) % testimonials.length)}
                className="w-12 h-12 border border-warm-gray-light flex items-center justify-center text-warm-gray hover:border-gold hover:text-gold transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
