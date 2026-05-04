import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d0b0b]/95 backdrop-blur-md border-b border-[#ff5740]/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-[70px] flex items-center justify-between">
        <a href="#hero" className="font-black text-[22px] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <span style={{ color: '#ff5740', textShadow: '0 0 12px rgba(255,87,64,0.5)' }}>Dhiraj</span>
          <span className="text-white">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a key={link.name} href={link.href} onClick={() => setActive(link.name)}
              className={`relative text-[13px] font-semibold tracking-wide transition-colors ${active === link.name ? 'text-white' : 'text-[#9a8a8a] hover:text-white'}`}>
              {link.name}
              {active === link.name && (
                <span className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-[#ff5740] rounded-full" />
              )}
            </a>
          ))}
        </div>

        <a href="#contact"
          className="hidden md:inline-block px-5 py-2 rounded-full text-sm font-bold border border-[#ff5740]/50 text-[#ff5740] hover:bg-[#ff5740] hover:text-[#09090b] transition-all duration-200">
          Hire Me
        </a>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#110e0e]/98 border-t border-[#ff5740]/20 px-6 py-5 flex flex-col gap-4">
          {links.map(link => (
            <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)}
              className="text-[#d6d6d6] hover:text-white text-sm font-semibold py-1 transition">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="text-center px-5 py-2 rounded-full text-sm font-bold border border-[#ff5740] text-[#ff5740]"
            onClick={() => setMenuOpen(false)}>Hire Me</a>
        </div>
      )}
    </nav>
  )
}

export default Navbar