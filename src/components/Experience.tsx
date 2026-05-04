import { Briefcase, GraduationCap, Calendar } from 'lucide-react'

const experiences = [
  {
    type: 'education',
    title: 'B.E. in Computer Science',
    org: 'Your College Name',
    period: '2022 – Present',
    desc: 'Pursuing a degree in Computer Science with focus on Data Structures, Algorithms, Web Development, and Software Engineering principles.',
    tags: ['DSA', 'DBMS', 'OS', 'Networks'],
  },
  {
    type: 'work',
    title: 'Web Development Intern',
    org: 'Startup / Company Name',
    period: 'Jun 2024 – Aug 2024',
    desc: 'Developed and maintained React-based web applications. Collaborated with designers to implement pixel-perfect UIs and integrated REST APIs.',
    tags: ['React', 'Node.js', 'REST API', 'Git'],
  },
  {
    type: 'education',
    title: 'Full Stack Bootcamp',
    org: 'Online Platform',
    period: '2023',
    desc: 'Completed an intensive 3-month full-stack bootcamp covering MERN stack development, covering over 300+ hours of hands-on coding.',
    tags: ['MongoDB', 'Express', 'React', 'Node'],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0d0b0b]">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="mb-14">
          <p className="text-[#ff5740] text-xs font-semibold tracking-[0.3em] mb-2">02 — EXPERIENCE</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-[#ff5740]">Journey</span>
          </h2>
          <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#ff5740]/40 via-[#ff5740]/20 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative md:pl-16 group">

                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full bg-[#1c1515] border border-[#332727] items-center justify-center group-hover:border-[#ff5740]/50 group-hover:shadow-[0_0_15px_rgba(255,87,64,0.2)] transition-all duration-300">
                  {exp.type === 'work'
                    ? <Briefcase size={18} className="text-[#ff5740]" />
                    : <GraduationCap size={18} className="text-[#ff5740]" />
                  }
                </div>

                {/* Card */}
                <div className="bg-[#110e0e] border border-[#332727] rounded-2xl p-6 hover:border-[#ff5740]/30 hover:shadow-[0_0_25px_rgba(255,87,64,0.06)] transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{exp.title}</h3>
                      <p className="text-[#ff5740] text-sm font-medium">{exp.org}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#6b5c5c] text-xs shrink-0">
                      <Calendar size={12} />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-[#9a8a8a] text-sm leading-relaxed mb-4">{exp.desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold tracking-wider px-3 py-1 rounded-full bg-[#ff5740]/10 text-[#ff5740] border border-[#ff5740]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
