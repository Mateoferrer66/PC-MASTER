"use client";
import { motion } from 'framer-motion';
import { FiTool, FiMonitor, FiCpu, FiShield, FiTrendingUp } from 'react-icons/fi';

export default function Servicios() {
  const services = [
    { 
      id: 1, 
      icon: <FiTool size={32} />, 
      title: "Mantenimiento Preventivo", 
      desc: "Limpieza profunda de componentes, cambio de pasta térmica de alto rendimiento (Thermal Grizzly) y optimización de flujo de aire.",
      price: "Desde $45"
    },
    { 
      id: 2, 
      icon: <FiMonitor size={32} />, 
      title: "Arreglo de Consolas", 
      desc: "Diagnóstico y reparación de PS5, Xbox Series X/S y Nintendo Switch. Problemas de HDMI, sobrecalentamiento y drift de mandos.",
      price: "Desde $60"
    },
    { 
      id: 3, 
      icon: <FiCpu size={32} />, 
      title: "Upgrade de PC", 
      desc: "Instalación de nuevas tarjetas gráficas (RTX/RX), procesadores, RAM y almacenamiento NVMe con reinstalación de sistema operativo.",
      price: "Variable"
    },
    { 
      id: 4, 
      icon: <FiShield size={32} />, 
      title: "Diagnóstico de Fallos", 
      desc: "Análisis exhaustivo de pantallazos azules, apagones repentinos y cuellos de botella con reporte técnico detallado.",
      price: "$30 (Reembolsable si reparas)"
    },
    { 
      id: 5, 
      icon: <FiTrendingUp size={32} />, 
      title: "Optimización de Software", 
      desc: "Aceleración de Windows, eliminación de bloatware, configuración de BIOS/XMP y actualización de drivers.",
      price: "$40"
    }
  ];

  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1200px', margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          Nuestros <span className="text-gradient">Servicios</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '800px' }}>
          Confía tu hardware a los expertos. Utilizamos herramientas de precisión y repuestos originales para garantizar la máxima durabilidad y rendimiento.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {services.map((svc, i) => (
          <motion.div
            key={svc.id}
            className="glass-panel interactive"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, type: 'spring' }}
            whileHover={{ scale: 1.03, borderColor: 'var(--color-neon-purple)' }}
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            <div style={{ color: 'var(--color-neon-purple)', marginBottom: '1.5rem', background: 'rgba(177,0,255,0.1)', width: '60px', height: '60px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '15px' }}>
              {svc.icon}
            </div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{svc.title}</h2>
            <p style={{ color: 'var(--color-text-muted)', flex: 1, marginBottom: '1.5rem', lineHeight: 1.6 }}>{svc.desc}</p>
            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--color-neon-cyan)' }}>
              {svc.price}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
