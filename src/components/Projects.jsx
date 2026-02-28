import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects">
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                <h2 className="section-title">Featured Project</h2>
                <h3 style={{ textAlign: 'center', color: 'var(--text-secondary)', fontWeight: 400, marginTop: '-2rem', marginBottom: '4rem' }}>
                    Academic Work
                </h3>

                <div className="project-card" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '3rem',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '20px',
                    padding: '2rem',
                    alignItems: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                }}>

                    {/* Left Side - Details */}
                    <div style={{ padding: '1rem' }}>
                        <h3 style={{ fontSize: '2rem', marginBottom: '1rem', background: 'linear-gradient(90deg, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Library Management System
                        </h3>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                            A comprehensive system designed to streamline library operations. This project demonstrates structured database design and efficient data handling, focusing on the core principles of CRUD operations and user role management.
                        </p>

                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '2rem' }}>
                            {['HTML', 'CSS', 'PHP', 'MySQL'].map((tech) => (
                                <span key={tech} style={{
                                    padding: '6px 14px',
                                    background: 'rgba(0, 240, 255, 0.1)',
                                    border: '1px solid rgba(0, 240, 255, 0.2)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    color: 'var(--accent-glow)',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button style={{
                                padding: '12px 24px',
                                background: 'var(--accent-glow)',
                                color: '#000',
                                fontWeight: 700,
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease'
                            }}>
                                View Details <ExternalLink size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Visual */}
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
                        borderRadius: '16px',
                        padding: '2rem',
                        border: '1px solid var(--border-color)',
                        minHeight: '300px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Abstract UI representation since no image is available yet */}
                        <div style={{
                            width: '90%',
                            height: '80%',
                            background: 'rgba(0,0,0,0.5)',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)',
                            position: 'relative'
                        }}>
                            <div style={{ height: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', padding: '0 10px', gap: '5px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }}></div>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }}></div>
                            </div>
                            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ width: '60%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                                <div style={{ width: '80%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                                <div style={{ width: '40%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                                <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <div style={{ height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}></div>
                                    <div style={{ height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Projects;
