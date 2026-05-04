const skillCategories = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML / CSS', level: 95 },
      { name: 'JavaScript', level: 85 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 70 },
      { name: 'REST APIs', level: 82 },
      { name: 'MongoDB', level: 68 },
      { name: 'SQL', level: 62 },
    ],
  },
  {
    label: 'Tools & DSA',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'C++ / DSA', level: 78 },
      { name: 'Vite', level: 80 },
      { name: 'Vercel', level: 85 },
      { name: 'Figma', level: 60 },
    ],
  },
]

const techBadges = [
  'React', 'TypeScript', 'JavaScript', 'Tailwind CSS',
  'Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3',
  'Git', 'GitHub', 'Vite', 'Vercel', 'REST APIs',
  'C++', 'DSA', 'LeetCode', 'Figma', 'VS Code',
]

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6" style={{ background: '#0d0b0b' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-[#ff5740] text-xs font-bold tracking-[0.35em] mb-2">05 — SKILLS</p>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Tech <span style={{ color: '#ff5740' }}>Stack</span>
          </h2>
          <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {skillCategories.map(cat => (
            <div key={cat.label}>
              <h3 className="text-xs font-black tracking-[0.3em] mb-5 flex items-center gap-2" style={{ color: '#ff5740' }}>
                <span className="w-4 h-[1px] bg-[#ff5740]" />
                {cat.label.toUpperCase()}
              </h3>
              <div className="space-y-4">
                {cat.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-[#d6d6d6] font-semibold">{skill.name}</span>
                      <span className="text-xs" style={{ color: '#6b5c5c' }}>{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden border border-[#332727]" style={{ background: '#1c1515' }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${skill.level}%`, background: 'linear-gradient(90deg, #ff5740, #ff8f78)', boxShadow: '0 0 8px rgba(255,87,64,0.5)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#332727] pt-10">
          <p className="text-xs tracking-widest mb-6 text-center" style={{ color: '#6b5c5c' }}>TECHNOLOGIES I WORK WITH</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map(tech => (
              <span key={tech}
                className="text-xs font-semibold px-4 py-2 rounded-full border border-[#332727] cursor-default transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: '#110e0e', color: '#9a8a8a' }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.borderColor = 'rgba(255,87,64,0.4)'
                  el.style.color = 'white'
                  el.style.boxShadow = '0 0 12px rgba(255,87,64,0.1)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLSpanElement
                  el.style.borderColor = '#332727'
                  el.style.color = '#9a8a8a'
                  el.style.boxShadow = 'none'
                }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills