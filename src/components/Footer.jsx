import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '40px 0',
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border-color)',
            textAlign: 'center',
            marginTop: '40px'
        }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Dahala Hoque</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    Aspiring Software Engineer & Computer Science Student in Sylhet, Bangladesh
                </p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', opacity: 0.7 }}>
                    &copy; {new Date().getFullYear()} Dahala Hoque. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
