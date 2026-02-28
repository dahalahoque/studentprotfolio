import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Academics', href: '#academic' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            padding: '20px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000,
            transition: 'all 0.3s ease',
            background: scrolled ? 'rgba(10, 14, 23, 0.95)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
        }}>
            <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                Dahala<span style={{ color: 'var(--accent-glow)' }}>.</span>
            </div>

            <div className="desktop-menu" style={{ display: 'flex', gap: '30px' }}>
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} style={{
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        textDecoration: 'none',
                        color: 'var(--text-secondary)',
                    }} className="nav-link">
                        {link.name}
                    </a>
                ))}
            </div>

            <div className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} style={{ display: 'none', cursor: 'pointer' }}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </div>

            {/* Mobile Menu logic would go here, omitting for brevity in initial setup but adding placeholder */}
        </nav>
    );
};

export default Navbar;
