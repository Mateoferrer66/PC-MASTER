"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "¡Hola! Bienvenido a PC MASTER. ¿En qué te puedo ayudar hoy?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, isBot: false }]);
    setInput("");
    
    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Un asesor humano se pondrá en contacto contigo pronto. Si es urgente, por favor usa el botón de WhatsApp.", isBot: true }]);
    }, 1000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            style={{
              position: 'absolute',
              bottom: '80px',
              right: 0,
              width: '320px',
              height: '450px',
              backgroundColor: 'var(--color-bg-glass)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--color-border-glass)',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }}
          >
            {/* Header */}
            <div style={{ 
              background: 'linear-gradient(90deg, var(--color-neon-purple), var(--color-neon-cyan))',
              padding: '1rem',
              color: 'white',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: 'bold' }}>Asistente IA - PC MASTER</span>
              <button 
                onClick={() => setIsOpen(false)} 
                className="interactive" 
                style={{ background: 'transparent', border: 'none', color: 'white' }}
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                  backgroundColor: msg.isBot ? 'rgba(255,255,255,0.1)' : 'var(--color-neon-cyan)',
                  color: msg.isBot ? 'white' : 'black',
                  padding: '0.6rem 1rem',
                  borderRadius: msg.isBot ? '10px 10px 10px 0' : '10px 10px 0 10px',
                  maxWidth: '80%',
                  fontSize: '0.9rem'
                }}>
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border-glass)', display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escribe un mensaje..."
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--color-border-glass)',
                  padding: '0.6rem',
                  borderRadius: '20px',
                  color: 'white',
                  outline: 'none',
                  cursor: 'none'
                }}
                className="interactive"
              />
              <button 
                onClick={handleSend}
                className="interactive"
                style={{ 
                  background: 'var(--color-neon-cyan)', 
                  border: 'none', 
                  borderRadius: '50%', 
                  width: '40px', 
                  height: '40px', 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  color: 'black'
                }}
              >
                <FiSend />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        className="interactive"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-neon-cyan), var(--color-neon-purple))',
          color: 'white',
          border: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 20px rgba(0, 243, 255, 0.4)',
        }}
      >
        {isOpen ? <FiX size={28} /> : <FiMessageSquare size={28} />}
      </motion.button>
    </div>
  );
}
