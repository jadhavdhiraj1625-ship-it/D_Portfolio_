import { Briefcase, GraduationCap, Calendar, Award } from 'lucide-react'

const experiences = [
  {
    type: 'education',
    title: 'B.E. in Computer Engineering',
    org: 'Your College Name, Pune',
    period: '2022 – Present',
    desc: 'Pursuing a degree in Computer Engineering with focus on Data Structures, Algorithms, Web Development, Operating Systems, and Software Engineering principles.',
    tags: ['DSA', 'DBMS', 'OS', 'Networks', 'Web Dev'],
  },
  {
    type: 'work',
    title: 'Full Stack Web Developer Intern',
    org: 'Company / Startup Name',
    period: 'Jun 2024 – Aug 2024',
    desc: 'Developed and maintained React-based web applications. Collaborated with designers to implement pixel-perfect UIs. Built REST APIs using Node.js and integrated third-party services.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API', 'Git'],
  },
  {
    type: 'achievement',
    title: 'Open Source Contributor',
    org: 'GitHub Projects',
    period: '2023 – Present',
    desc: 'Actively contributing to open source projects, raising issues, submitting PRs, and collaborating with developers across the globe on web development tools.',
    tags: ['GitHub', 'Open Source', 'Collaboration'],
  },
  {
    type: 'education',
    title: 'MERN Stack Bootcamp',
    org: 'Online Platform',
    period: '2023',
    desc: 'Completed an intensive full-stack bootcamp covering MERN stack — MongoDB, Express, React, and Node.js — with 300+ hours of hands-on project-based learning.',
    tags: ['MongoDB', 'Express', 'React', 'Node'],
  },
]

const iconMap: Record<string, any> = {
  work: Briefcase,
  education: GraduationCap,
  achievement: Award,
}

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-[#ff5740] text-xs font-bold tracking-[0.35em] mb-2">03 — EXPERIENCE</p>
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            My <span style={{ color: '#ff5740' }}>Journey</span>
          </h2>
          <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-[1px] hidden md:block"
            style={{ background: 'linear-gradient(to bottom, rgba(255,87,64,0.4), rgba(255,87,64,0.1), transparent)' }} />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const Icon = iconMap[exp.type] || Briefcase
              return (
                <div key={i} className="relative md:pl-16 group">
                  <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full border border-[#332727] items-center justify-center transition-all duration-300 group-hover:border-[#ff5740]/50"
                    style={{ background: '#1c1515' }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 15px rgba(255,87,64,0.2)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
                    <Icon size={18} style={{ color: '#ff5740' }} />
                  </div>

                  <div className="border border-[#332727] rounded-2xl p-6 transition-all duration-300 hover:border-[#ff5740]/30"
                    style={{ background: '#110e0e' }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 25px rgba(255,87,64,0.06)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-white font-black text-lg">{exp.title}</h3>
                        <p className="text-sm font-semibold mt-0.5" style={{ color: '#ff5740' }}>{exp.org}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs shrink-0" style={{ color: '#6b5c5c' }}>
                        <Calendar size={12} />
                        {exp.period}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#9a8a8a' }}>{exp.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold tracking-wider px-3 py-1 rounded-full"
                          style={{ background: 'rgba(255,87,64,0.08)', color: '#ff5740', border: '1px solid rgba(255,87,64,0.2)' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience