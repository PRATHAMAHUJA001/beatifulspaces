
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ivory border-t border-warm-gray-light/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl text-charcoal mb-3">
              Beautiful <span className="text-gold">Spaces</span>
            </p>
            <p className="font-sans text-xs text-warm-gray leading-relaxed font-light max-w-xs">
              Exclusive residential interior design and decoration as individual as you.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-sans text-xs text-gold tracking-widest uppercase mb-4">Quick Links</p>
            <ul className="space-y-3">
              {['Services', 'About', 'Portfolio', 'Testimonials', 'Contact'].map(link => (
                <li key={link}>
                  <button
                    onClick={() => document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
                    className="font-sans text-xs text-warm-gray hover:text-gold transition-colors duration-300 tracking-wide"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-xs text-gold tracking-widest uppercase mb-4">Contact</p>
            <div className="space-y-2 font-sans text-xs text-warm-gray font-light">
              <p>0432 011 232</p>
              <p>enquiries@beautifulspacesid.com.au</p>
              <p>324 Churchill Avenue, Subiaco WA</p>
              <p>Perth, Western Australia</p>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com/beautiful_spaces_id" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-warm-gray hover:text-gold transition-colors duration-300 tracking-wide">Instagram</a>
              <a href="https://www.facebook.com/Beautifulspacesinteriordesign" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-warm-gray hover:text-gold transition-colors duration-300 tracking-wide">Facebook</a>
              <a href="https://www.linkedin.com/in/janine-nairn-73a35878/" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-warm-gray hover:text-gold transition-colors duration-300 tracking-wide">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-warm-gray-light/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-warm-gray/50 font-light">
            &copy; {year} Beautiful Spaces Interior Design. All rights reserved.
          </p>
          <p className="font-sans text-xs text-warm-gray/30 font-light">
            Perth, Western Australia
          </p>
        </div>
      </div>
    </footer>
  )
}
