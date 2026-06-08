"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Catálogo', href: '/catalogo' },
    { name: 'Contacto', href: '/contacto' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '1.5rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrolled ? 'var(--color-bg-glass)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border-glass)' : 'none',
        transition: 'all var(--transition-smooth)'
      }}
    >
      <Link href="/">
        <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }} className="interactive">
          <span className="text-gradient">PC</span> MASTER
        </div>
      </Link>

      {/* Desktop Menu */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }} className="desktop-menu">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} style={{ fontWeight: 600, fontSize: '1rem', transition: 'color 0.3s' }} className="interactive nav-link">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link href="/catalogo" className="interactive" style={{ position: 'relative' }}>
          <FiShoppingCart size={24} />
          {/* Cart Badge Placeholder */}
          <span style={{
            position: 'absolute',
            top: -8,
            right: -10,
            background: 'var(--color-neon-pink)',
            color: '#fff',
            fontSize: '0.7rem',
            padding: '2px 6px',
            borderRadius: '10px',
            fontWeight: 'bold'
          }}>0</span>
        </Link>
        <div className="mobile-toggle interactive" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>
      </div>

      {/* Basic Mobile Styles via internal CSS for simplicity */}
      <style dangerouslySetInnerHTML={{__html: `
        .mobile-toggle { display: none; cursor: none; }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block; }
        }
        .nav-link:hover { color: var(--color-neon-cyan); text-shadow: 0 0 8px var(--color-neon-cyan); }
      `}} />
    </motion.nav>
  );
}
