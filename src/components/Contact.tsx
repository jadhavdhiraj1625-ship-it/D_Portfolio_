import { useState } from 'react'
import { Mail, MapPin, Send, Github, Linkedin, Phone } from 'lucide-react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setTimeout(() => setSent(false), 4000)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 1200)
  }

  const inputClass = "w-full border border-[#332727] rounded-xl px-4 py-3.5 text-white text-sm placeholder-[#4a3f3f] focus:outline-none transition-all duration-200"
  const inputStyle = { background: '#0d0b0b' }

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-[#ff5740] text-xs font-bold tracking-[0.35em] mb-2">06 — CONTACT</p>
        <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Get In <span style={{ color: '#ff5740' }}>Touch</span>
        </h2>
        <div className="w-12 h-[2px] bg-[#ff5740] mt-4 rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-14">
        {/* Left Info */}
        <div className="space-y-8">
          <p className="text-[#d6d6d6] text-lg leading-relaxed">
            I'm currently open to{' '}
            <span className="text-white font-bold">internships, freelance work, and collaborations</span>.
            If you have a project or opportunity, let's talk!
          </p>

          <div className="space-y-5">
            {[
          { icon: Github, href: 'https://github.com/jadhavdhiraj1625-ship-it' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/dhiraj-jadhav-b54764403/' },

{ icon: MapPin, label: 'LOCATION', value: 'Pune, Maharashtra, India', href: null },
{ icon: Phone, label: 'PHONE', value: '+91 96995 20529', href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center transition"
                  style={{ background: 'rgba(255,87,64,0.1)' }}>
                  <Icon size={17} style={{ color: '#ff5740' }} />
                </div>
                <div>
                  <p className="text-xs tracking-wider font-bold" style={{ color: '#6b5c5c' }}>{label}</p>
                  {href
                    ? <a href={href} className="text-[#d6d6d6] text-sm hover:text-white transition">{value}</a>
                    : <p className="text-[#d6d6d6] text-sm">{value}</p>
                  }
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-2">
            {[
              { icon: Github, href: 'https://github.com/jadhavdhiraj1625-ship-it' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/dhiraj-jadhav-b54764403/' },
              { icon: Mail, href: 'mailto:jadhavdhiraj1625@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#332727] text-[#6b5c5c] hover:text-[#ff5740] hover:border-[#ff5740]/40 transition-all duration-200"
                style={{ background: '#1c1515' }}>
                <Icon size={17} />
              </a>
            ))}
          </div>

          {/* Mini card */}
          <div className="border border-[#332727] rounded-2xl p-5" style={{ background: '#110e0e' }}>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 bg-[#ff5740] rounded-full animate-pulse shadow-[0_0_8px_#ff5740]" />
              <span className="text-xs font-bold tracking-widest" style={{ color: '#ff5740' }}>CURRENTLY AVAILABLE</span>
            </div>
            <p className="text-[#9a8a8a] text-sm">
              Open to internship & full-time roles in web development. Response time: within 24 hours.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-[#332727] rounded-2xl p-8 space-y-4" style={{ background: '#110e0e' }}>
          <div className="grid grid-cols-2 gap-4">
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="Your Name" className={inputClass} style={inputStyle} />
            <input name="email" value={form.email} onChange={handleChange}
              placeholder="Your Email" type="email" className={inputClass} style={inputStyle} />
          </div>
          <input name="subject" value={form.subject} onChange={handleChange}
            placeholder="Subject" className={inputClass} style={inputStyle} />
          <textarea name="message" value={form.message} onChange={handleChange}
            placeholder="Your Message..." rows={5}
            className={`${inputClass} resize-none`} style={inputStyle} />
          <button onClick={handleSubmit}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-black text-sm text-[#09090b] transition-all duration-200 hover:-translate-y-1"
            style={{ background: sent ? '#22c55e' : 'linear-gradient(135deg, #ff5740, #ff8f78)', boxShadow: sent ? '0 0 20px rgba(34,197,94,0.4)' : '0 0 20px rgba(255,87,64,0.4)' }}>
            {loading ? (
              <span className="w-4 h-4 border-2 border-[#09090b]/40 border-t-[#09090b] rounded-full animate-spin" />
            ) : sent ? (
              '✓ Message Sent!'
            ) : (
              <><Send size={15} /> Send Message</>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Contact