import { Github, Linkedin, Download, ArrowDown } from 'lucide-react'
const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 60% 0%, rgba(255,87,64,0.12) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(255,87,64,0.06) 0%, transparent 50%), #09090b' }}
    >
      {/* Animated grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: 'linear-gradient(rgba(255,87,64,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,87,64,0.05) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,87,64,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-1/3 left-1/5 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,143,120,0.06) 0%, transparent 70%)', filter: 'blur(30px)' }} />

      {/* Status badge */}
      <div className="flex items-center gap-2 text-[11px] text-[#9a8a8a] tracking-[0.2em] mb-8 bg-[#1c1515] border border-[#332727] px-5 py-2.5 rounded-full relative z-10 animate-fade-in-up">
        <span className="w-2 h-2 bg-[#ff5740] rounded-full shadow-[0_0_8px_#ff5740] animate-pulse" />
        OPEN TO INTERNSHIPS & OPPORTUNITIES
      </div>

      {/* Name */}
      <h1 className="text-7xl md:text-9xl font-black mb-4 tracking-tight relative z-10 animate-float"
        style={{ fontFamily: "'Space Grotesk', sans-serif", lineHeight: 0.9 }}>
        <span style={{ color: '#ff5740', textShadow: '0 0 40px rgba(255,87,64,0.4), 0 0 80px rgba(255,87,64,0.2)' }}>Dhiraj</span>
        <br />
        <span className="text-white">Jadhav</span>
      </h1>

      {/* Role pills */}
      <div className="flex flex-wrap gap-3 justify-center my-6 relative z-10">
        {['Full Stack Developer', 'Computer Engineering', 'MERN Stack'].map(role => (
          <span key={role} className="text-xs font-semibold px-4 py-1.5 rounded-full border"
            style={{ borderColor: 'rgba(255,87,64,0.3)', color: '#ff8f78', background: 'rgba(255,87,64,0.07)' }}>
            {role}
          </span>
        ))}
      </div>

      <p className="text-[#6b5c5c] text-base max-w-md mb-10 leading-relaxed relative z-10">
        Building modern web experiences with clean code and creative design. Turning ideas into reality, one commit at a time.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mb-12 relative z-10">
        <a href="#projects"
          className="px-8 py-3.5 rounded-full font-bold text-sm text-[#09090b] transition-all duration-200 hover:-translate-y-1"
          style={{ background: 'linear-gradient(135deg, #ff5740, #ff8f78)', boxShadow: '0 0 25px rgba(255,87,64,0.5)' }}>
          🚀 View My Work
        </a>
        <a href="https://drive.google.com/file/d/1BK3FUw6nsgwwu3pUKLCzkBzXXR1viRf1/view?usp=sharing" download
          className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm text-[#ff5740] border border-[#ff5740]/40 hover:border-[#ff5740] transition-all duration-200 hover:-translate-y-1"
          style={{ background: 'rgba(255,87,64,0.05)' }}>
          <Download size={15} /> Resume
        </a>
        <a href="#contact"
          className="px-8 py-3.5 rounded-full font-bold text-sm text-white border border-[#332727] hover:border-[#4a3f3f] transition-all duration-200 hover:-translate-y-1"
          style={{ background: '#1c1515' }}>
          💬 Hire Me
        </a>
      </div>

      {/* Social Links */}
      <div className="flex items-center gap-5 relative z-10">
        {[
         { icon: Github, href: 'https://github.com/jadhavdhiraj1625-ship-it', label: 'GitHub' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/dhiraj-jadhav-b54764403/', label: 'LinkedIn' },
        ].map(({ icon: Icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            className="w-11 h-11 rounded-full flex items-center justify-center text-[#6b5c5c] hover:text-[#ff5740] border border-[#332727] hover:border-[#ff5740]/40 transition-all duration-200 hover:-translate-y-1"
            style={{ background: '#1c1515' }}>
            <Icon size={17} />
          </a>
        ))}
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#4a3f3f] text-[10px] tracking-widest animate-bounce">
        <ArrowDown size={14} />
        <span>SCROLL</span>
      </div>
    </section>
  )
}

export default Hero