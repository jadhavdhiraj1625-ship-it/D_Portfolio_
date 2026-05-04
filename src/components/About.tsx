import { Code2, Coffee, Rocket, BookOpen } from 'lucide-react'

const facts = [
  { icon: Code2, label: 'Clean Code', desc: 'Writing readable, maintainable code is an art form I take seriously.' },
  { icon: Coffee, label: 'Problem Solver', desc: 'Best solutions come after deep thinking and strong coffee.' },
  { icon: Rocket, label: 'Fast Learner', desc: 'Always picking up new tech stacks and frameworks quickly.' },
  { icon: BookOpen, label: 'CE Student', desc: 'Pursuing Computer Engineering with a passion for web tech.' },
]

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-[#ff5740] text-xs font-bold tracking-[0.35em] mb-2">01 — ABOUT</p>
        <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Who I <span style={{ color: '#ff5740' }}>Am</span>
        </h2>
        <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-5">
          <p className="text-[#d6d6d6] text-lg leading-relaxed">
            Hey! I'm <span className="text-white font-bold">Dhiraj Jadhav</span>, a passionate full-stack developer and Computer Engineering student from Maharashtra who loves building modern web applications.
          </p>
          <p className="text-[#9a8a8a] leading-relaxed">
            I thrive at the intersection of design and engineering — crafting applications that are not just functional, but genuinely delightful to use. Whether it's a sleek React frontend or a robust Node.js backend, I bring the same energy to every layer of the stack.
          </p>
          <p className="text-[#9a8a8a] leading-relaxed">
            When I'm not coding, you'll find me exploring open-source projects, grinding DSA problems, or watching tech talks at 2AM.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {[
              { num: '10+', label: 'Projects' },
              { num: '2+', label: 'Years Coding' },
              { num: '150+', label: 'DSA Solved' },
              { num: '5+', label: 'Tech Stack' },
            ].map(stat => (
              <div key={stat.label} className="border border-[#332727] rounded-xl p-4 text-center" style={{ background: '#1c1515' }}>
                <div className="text-2xl font-black" style={{ color: '#ff5740', textShadow: '0 0 12px rgba(255,87,64,0.4)' }}>{stat.num}</div>
                <div className="text-[#6b5c5c] text-xs mt-1 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {facts.map(({ icon: Icon, label, desc }) => (
            <div key={label}
              className="border border-[#332727] rounded-xl p-5 hover:border-[#ff5740]/40 transition-all duration-300 group cursor-default"
              style={{ background: '#110e0e', boxShadow: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(255,87,64,0.08)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition"
                style={{ background: 'rgba(255,87,64,0.1)' }}>
                <Icon size={18} style={{ color: '#ff5740' }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-1">{label}</h3>
              <p className="text-[#6b5c5c] text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About