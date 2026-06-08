"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiCreditCard } from 'react-icons/fi';

const productos = [
  { id: 1, name: "RTX 4090 Founders Edition", category: "Componentes", price: 1599.99, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "PlayStation 5 Pro", category: "Consolas", price: 499.99, image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "AMD Ryzen 9 7950X3D", category: "Componentes", price: 699.99, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "SSD NVMe 2TB Samsung 990 PRO", category: "Almacenamiento", price: 189.99, image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Xbox Series X", category: "Consolas", price: 499.99, image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Corsair Dominator Titanium 64GB DDR5", category: "Memoria RAM", price: 349.99, image: "https://images.unsplash.com/photo-1562976540-1502f759600a?auto=format&fit=crop&q=80&w=400" },
];

export default function Catalogo() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (prod) => {
    setCart([...cart, prod]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '2rem 5%', maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '2rem' }}>
      
      {/* Listado de Productos */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Nuestro <span className="text-gradient">Catálogo</span></h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {productos.map((prod, i) => (
            <motion.div
              key={prod.id}
              className="glass-panel interactive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,243,255,0.2)' }}
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '200px', width: '100%', overflow: 'hidden', backgroundColor: '#111' }}>
                <img src={prod.image} alt={prod.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-neon-purple)', fontWeight: 'bold', marginBottom: '0.5rem' }}>{prod.category}</span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', flex: 1 }}>{prod.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>${prod.price}</span>
                  <button
                    onClick={() => addToCart(prod)}
                    className="interactive"
                    style={{
                      background: 'var(--color-neon-cyan)',
                      color: '#000',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <FiShoppingCart /> Añadir
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sidebar del Carrito y Pasarela */}
      <motion.div 
        className="glass-panel"
        style={{ width: '350px', padding: '2rem', height: 'fit-content', position: 'sticky', top: '100px' }}
      >
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FiShoppingCart /> Tu Carrito
        </h2>
        
        {cart.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>El carrito está vacío.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {cart.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-glass)', paddingBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.9rem', width: '70%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
                <span style={{ fontWeight: 'bold', color: 'var(--color-neon-cyan)' }}>${item.price}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', marginTop: '1rem' }}>
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <button
              onClick={() => setShowCheckout(!showCheckout)}
              className="interactive glow-purple"
              style={{
                background: 'var(--color-neon-purple)',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '8px',
                fontWeight: 'bold',
                marginTop: '1rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <FiCreditCard /> {showCheckout ? "Cancelar" : "Proceder al Pago"}
            </button>
          </div>
        )}

        <AnimatePresence>
          {showCheckout && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem', border: '1px solid var(--color-border-glass)' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Simulación Pasarela de Pago</h3>
                <input type="text" placeholder="Número de Tarjeta" className="interactive" style={{ width: '100%', padding: '0.8rem', marginBottom: '0.5rem', background: 'transparent', border: '1px solid var(--color-border-glass)', borderRadius: '6px', color: 'white' }} />
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <input type="text" placeholder="MM/AA" className="interactive" style={{ width: '50%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--color-border-glass)', borderRadius: '6px', color: 'white' }} />
                  <input type="text" placeholder="CVC" className="interactive" style={{ width: '50%', padding: '0.8rem', background: 'transparent', border: '1px solid var(--color-border-glass)', borderRadius: '6px', color: 'white' }} />
                </div>
                <button className="interactive" style={{ width: '100%', padding: '1rem', background: 'var(--color-text)', color: 'var(--color-bg)', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Pagar ${total.toFixed(2)}</button>
                <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: '1rem', textAlign: 'center' }}>*Esta es una interfaz de prueba para demostración.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
