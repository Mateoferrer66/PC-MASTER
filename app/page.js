"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiSettings, FiMonitor, FiCpu } from 'react-icons/fi';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50 } }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section style={{ 
        minHeight: '85vh', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 5%',
        position: 'relative' 
      }}>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{ maxWidth: '800px', zIndex: 10 }}
        >
          <motion.h1 
            variants={itemVariants}
            style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem' }}
          >
            Lleva tu <span className="text-gradient">Setup</span> al Siguiente Nivel
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: 1.6 }}
          >
            Especialistas en armado, mantenimiento y reparación de PCs de alto rendimiento y consolas de última generación. La experiencia más fluida y profesional.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/catalogo">
              <button 
                className="interactive glow-cyan" 
                style={{
                  background: 'var(--color-neon-cyan)',
                  color: '#000',
                  padding: '1rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Ver Catálogo <FiArrowRight />
              </button>
            </Link>
            <Link href="/servicios">
              <button 
                className="interactive glass-panel" 
                style={{
                  color: 'var(--color-text)',
                  padding: '1rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  borderRadius: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'var(--color-bg-glass)'}
              >
                Nuestros Servicios
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section style={{ padding: '0 5%' }}>
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}
        >
          Excelencia en <span className="text-gradient">Servicio</span>
        </motion.h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {[
            { icon: <FiSettings size={40} color="var(--color-neon-cyan)"/>, title: 'Mantenimiento Premium', desc: 'Limpieza profunda, cambio de pasta térmica y optimización de software.' },
            { icon: <FiMonitor size={40} color="var(--color-neon-purple)"/>, title: 'Reparación de Consolas', desc: 'Diagnóstico exacto y reparación de PlayStation, Xbox y Nintendo.' },
            { icon: <FiCpu size={40} color="var(--color-neon-pink)"/>, title: 'Hardware de Élite', desc: 'Venta e instalación de las mejores piezas del mercado para tu PC.' }
          ].map((service, idx) => (
            <motion.div
              key={idx}
              className="glass-panel interactive"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, type: 'spring' }}
              whileHover={{ y: -10, borderColor: 'var(--color-neon-cyan)' }}
              style={{ padding: '2.5rem', transition: 'border-color 0.3s', cursor: 'none' }}
            >
              <div style={{ marginBottom: '1.5rem' }}>{service.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
