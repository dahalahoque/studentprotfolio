import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: '80px'
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, rgba(0, 0, 0, 0) 70%)',
                borderRadius: '50%',
                filter: 'blur(50px)',
                zIndex: -1
            }}></div>

            <div className="container" style={{
                maxWidth: '1200px',
                width: '100%',
                padding: '0 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '2rem'
            }}>

                {/* Profile Image Placeholder */}
                <div className="profile-image-container" style={{
                    position: 'relative',
                    width: '180px',
                    height: '180px',
                    borderRadius: '50%',
                    padding: '4px',
                    background: 'linear-gradient(135deg, var(--accent-glow), var(--accent-secondary))',
                    boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)',
                    marginBottom: '1rem'
                }}>
                    <div style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        {/* User should place 'profile.jpg' in src/assets/ */}
                        <img src="/src/assets/profile.jpg" alt="Dahala Hoque" style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentNode.innerText = 'Add profile.jpg to src/assets';
                                e.target.parentNode.style.color = 'var(--text-secondary)';
                                e.target.parentNode.style.fontSize = '0.8rem';
                            }}
                        />
                    </div>
                </div>

                <h1 style={{ fontSize: '3.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                    Hi, I'm Dahala Hoque
                </h1>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-glow)', fontWeight: 500 }}>
                    App Developer | Enthusiast
                </h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    A focused Computer Science student shaping a future in technology through structured learning, critical thinking, and continuous refinement of technical skills.
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                    <a href="#projects" className="btn btn-primary">
                        View My Work
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Contact Me
                    </a>
                </div>

            </div>

            <div style={{ position: 'absolute', bottom: '40px', animation: 'bounce 2s infinite' }}>
                <ChevronDown color="var(--text-secondary)" size={32} />
            </div>

        </section>
    );
};

export default Hero;
