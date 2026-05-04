import { ExternalLink, Github, Star } from 'lucide-react'

const projects = [
  {
    title: 'FullStack Blog Platform',
    desc: 'A modern blogging platform with post creation, categories, a rich text editor, user auth, and a sleek dark UI. Built with MERN stack.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    github: 'https://github.com/dhirajjadhav/blog-platform',
    live: '#',
    featured: true,
    emoji: '📝',
  },
  {
    title: 'E-Commerce App',
    desc: 'Full-stack e-commerce app with product listings, cart, user auth, and Razorpay payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Razorpay'],
    github: 'https://github.com/dhirajjadhav/ecommerce',
    live: '#',
    featured: false,
    emoji: '🛍️',
  },
  {
    title: 'Task Manager',
    desc: 'Productivity app with drag-and-drop tasks, labels, priorities, and local persistence. Clean minimal UI.',
    tags: ['React', 'TypeScript', 'DnD', 'LocalStorage'],
    github: 'https://github.com/dhirajjadhav/task-manager',
    live: '#',
    featured: false,
    emoji: '✅',
  },
  {
    title: 'Weather Dashboard',
    desc: 'Real-time weather dashboard using OpenWeatherMap API with 7-day forecast, search, and animated conditions.',
    tags: ['React', 'API', 'Chart.js', 'Tailwind'],
    github: 'https://github.com/dhirajjadhav/weather',
    live: '#',
    featured: false,
    emoji: '🌤️',
  },
  {
    title: 'DSA Tracker',
    desc: 'Personal DSA problem tracker with topics, difficulty filters, progress stats, and streak tracking.',
    tags: ['React', 'TypeScript', 'LocalStorage'],
    github: 'https://github.com/dhirajjadhav/dsa-tracker',
    live: '#',
    featured: false,
    emoji: '🧠',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-[#ff5740] text-xs font-bold tracking-[0.35em] mb-2">04 — PROJECTS</p>
        <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          What I've <span style={{ color: '#ff5740' }}>Built</span>
        </h2>
        <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
      </div>

      {/* Featured */}
      {projects.filter(p => p.featured).map(project => (
        <div key={project.title} className="mb-8 border rounded-2xl p-8 relative overflow-hidden transition-all duration-300 group"
          style={{ background: '#110e0e', borderColor: 'rgba(255,87,64,0.25)' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 40px rgba(255,87,64,0.1)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
          <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full"
            style={{ color: '#ff5740', background: 'rgba(255,87,64,0.1)', border: '1px solid rgba(255,87,64,0.2)' }}>
            <Star size={10} fill="currentColor" /> FEATURED
          </div>
          <div className="text-4xl mb-3">{project.emoji}</div>
          <h3 className="text-white font-black text-2xl mb-3 group-hover:text-[#ff8f78] transition">{project.title}</h3>
          <p className="text-[#9a8a8a] leading-relaxed mb-5 max-w-2xl">{project.desc}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold tracking-wider px-3 py-1 rounded-full"
                style={{ background: 'rgba(255,87,64,0.08)', color: '#ff5740', border: '1px solid rgba(255,87,64,0.2)' }}>
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-5">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-[#d6d6d6] hover:text-white transition">
              <Github size={16} /> View Code
            </a>
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold hover:text-white transition" style={{ color: '#ff5740' }}>
              <ExternalLink size={16} /> Live Demo
            </a>
          </div>
        </div>
      ))}

      {/* Other Projects */}
      <div className="grid md:grid-cols-2 gap-5">
        {projects.filter(p => !p.featured).map(project => (
          <div key={project.title}
            className="border border-[#332727] rounded-xl p-6 flex flex-col transition-all duration-300 hover:border-[#ff5740]/30 hover:-translate-y-1 group"
            style={{ background: '#110e0e' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,87,64,0.06)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
            <div className="text-2xl mb-2">{project.emoji}</div>
            <h3 className="text-white font-black text-lg mb-2 group-hover:text-[#ff8f78] transition">{project.title}</h3>
            <p className="text-[#9a8a8a] text-sm leading-relaxed mb-4 flex-grow">{project.desc}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ background: '#1c1515', color: '#6b5c5c', border: '1px solid #332727' }}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#6b5c5c] hover:text-white transition">
                <Github size={13} /> Code
              </a>
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#6b5c5c] hover:text-[#ff5740] transition">
                <ExternalLink size={13} /> Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects