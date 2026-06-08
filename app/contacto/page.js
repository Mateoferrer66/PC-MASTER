"use client";
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

export default function Contacto() {
  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', textAlign: 'center' }}>
          Mantente en <span className="text-gradient">Contacto</span>
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1.2rem' }}>
          ¿Tienes un proyecto especial o necesitas ayuda urgente? Escríbenos.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
        
        {/* Info Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {[
            { icon: <FiMapPin size={24}/>, title: "Ubicación", detail: "Cyberpunk District, Neo Tokyo 2077" },
            { icon: <FiMail size={24}/>, title: "Email", detail: "support@pcmaster.tech" },
            { icon: <FiPhone size={24}/>, title: "Línea Directa", detail: "+1 (555) 123-4567" }
          ].map((info, idx) => (
            <motion.div 
              key={idx}
              className="glass-panel interactive"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}
            >
              <div style={{ color: 'var(--color-neon-cyan)' }}>{info.icon}</div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{info.title}</h4>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{info.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          className="glass-panel"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          style={{ padding: '2.5rem' }}
        >
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Nombre Completo</label>
              <input type="text" className="interactive" style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border-glass)', borderRadius: '8px', color: 'white', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Correo Electrónico</label>
              <input type="email" className="interactive" style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border-glass)', borderRadius: '8px', color: 'white', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Mensaje</label>
              <textarea rows="5" className="interactive" style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border-glass)', borderRadius: '8px', color: 'white', outline: 'none', resize: 'none' }}></textarea>
            </div>
            <button className="interactive glow-cyan" style={{ padding: '1rem', background: 'var(--color-neon-cyan)', color: 'black', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '1rem' }}>
              Enviar Mensaje
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
