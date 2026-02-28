import React from 'react';

const About = () => {
    return (
        <section id="about" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
                <h2 className="section-title">About Me</h2>

                <div style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    padding: '40px',
                    borderRadius: '16px',
                    border: '1px solid var(--border-color)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                        I am a Computer Science student with a deep interest in understanding how systems are designed, structured, and optimized. My academic journey is centered around building strong foundational knowledge while applying concepts through practical projects.
                    </p>
                    <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                        Rather than rushing toward trends, I focus on mastering core principles — algorithms, logical thinking, database structure, and clean implementation. I believe clarity in thought leads to clarity in execution.
                    </p>
                    <p style={{ fontSize: '1.1rem', marginBottom: '0' }}>
                        With every project and course, I aim to strengthen both my technical competence and analytical mindset. My goal is not just to complete tasks, but to understand the reasoning behind them and grow consistently as a disciplined learner in technology.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
