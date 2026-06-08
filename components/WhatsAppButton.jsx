"use client";
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/1234567890" // Reemplazar con el número real
      target="_blank"
      rel="noopener noreferrer"
      className="interactive"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        width: '60px',
        height: '60px',
        backgroundColor: '#25D366',
        color: 'white',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
        zIndex: 100,
        fontSize: '32px'
      }}
    >
      <motion.div
        animate={{ 
          boxShadow: ['0 0 0 0 rgba(37, 211, 102, 0.7)', '0 0 0 20px rgba(37, 211, 102, 0)']
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: '50%',
          zIndex: -1
        }}
      />
      <FaWhatsapp />
    </motion.a>
  );
}
