import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="py-12 px-6 border-t" style={{ background: '#0d0b0b', borderColor: 'rgba(255,87,64,0.1)' }}>
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6 text-center">
        <div className="w-full h-[1px] mb-2"
          style={{ background: 'linear-gradient(to right, transparent, rgba(255,87,64,0.3), transparent)' }} />

        <a href="#hero" className="font-black text-[22px] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <span style={{ color: '#ff5740', textShadow: '0 0 12px rgba(255,87,64,0.5)' }}>Dhiraj</span>
          <span className="text-white"> Jadhav</span>
        </a>

        <div className="flex items-center gap-8 text-[11px] font-bold tracking-[0.2em]" style={{ color: '#6b5c5c' }}>
          {['ABOUT', 'PROJECTS', 'SKILLS', 'CONTACT'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="relative group hover:text-white transition">
              {link}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-[#ff5740] transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          {[
            { icon: Github, href: 'https://github.com/jadhavdhiraj1625-ship-it' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/dhiraj-jadhav-b54764403/' },
{ icon: Mail, href: 'mailto:jadhavdhiraj1625@gmail.com' },
            { icon: Mail, href: 'jadhavdhiraj1625.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
              className="text-[#4a3f3f] hover:text-[#ff5740] transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,87,64,0.6)]">
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[10px] tracking-wider" style={{ color: '#4a3f3f' }}>
          <span className="w-[6px] h-[6px] bg-[#ff5740] rounded-full shadow-[0_0_8px_#ff5740] animate-pulse" />
          SYSTEM ONLINE — OPEN TO WORK
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide" style={{ color: '#3a3030' }}>
          <span>© 2026 DHIRAJ JADHAV. BUILT WITH</span>
          <Heart size={10} style={{ color: '#ff5740', fill: '#ff5740' }} />
          <span>AND REACT.</span>
        </div>

        <button onClick={scrollTop}
          className="w-9 h-9 rounded-full flex items-center justify-center border border-[#332727] text-[#6b5c5c] hover:text-[#ff5740] hover:border-[#ff5740]/40 transition-all duration-200"
          style={{ background: '#1c1515' }}>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  )
}

export default Footer