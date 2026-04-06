import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => {})
  }, [])

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-charcoal">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/hero-3d.mp4"
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {/* Dark overlay + fade to ivory at bottom */}
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Floating label — top right */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute top-1/4 right-8 md:right-16 z-10 hidden md:block"
      >
        <p className="writing-mode-vertical text-ivory/50 font-sans text-xs tracking-[0.3em] uppercase">
          Perth, Western Australia
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-32 right-8 md:right-16 z-10 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-gold to-transparent"
        />
        <p className="writing-mode-vertical text-ivory/40 font-sans text-xs tracking-[0.2em] uppercase">
          Scroll
        </p>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 md:pb-32 w-full">
        <div className="max-w-3xl pt-16 md:pt-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="section-label text-gold/80 mb-6"
          >
            Interior Design &amp; Decoration
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-display text-ivory mb-8 text-balance leading-none"
          >
            Spaces as{' '}
            <em className="text-shimmer not-italic">individual</em>
            {' '}as you
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="font-sans text-ivory/70 text-lg leading-relaxed max-w-xl mb-12 font-light"
          >
            Exclusive residential design and decorating tailored to your personality,
            your lifestyle, and your home — from concept to completion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button onClick={() => scrollToSection('#portfolio')} className="btn-primary">
              View Our Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center gap-3 text-ivory/80 font-sans font-medium text-sm tracking-widest uppercase transition-all duration-400 hover:text-gold hover:gap-5"
            >
              Book a Consultation
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-16 md:mt-24 flex flex-wrap gap-8 md:gap-16"
        >
          {[
            { number: '200+', label: 'Projects Completed' },
            { number: '14+', label: 'Years Experience' },
            { number: '98%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-serif text-3xl text-gold font-light">{stat.number}</span>
              <span className="font-sans text-xs text-ivory/50 tracking-widest uppercase mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
