import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function VideoBreak() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.0, 1.1])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section ref={ref} className="relative h-[60vh] md:h-[80vh] overflow-hidden flex items-center justify-center">
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          src="/hero-alt.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        <p className="section-label text-gold/80 mb-6">The Process</p>
        <blockquote className="font-serif text-headline text-ivory text-balance italic font-light">
          "We don't just design rooms — we design the way you live in them."
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gold" />
          <p className="font-sans text-xs text-ivory/50 tracking-widest uppercase">Janine Nairn, Principal Designer</p>
          <div className="h-px w-12 bg-gold" />
        </div>
      </motion.div>
    </section>
  )
}
