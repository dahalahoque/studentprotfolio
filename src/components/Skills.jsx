import React from 'react';
import { Code, Database, Brain, Cpu } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Technical Skills',
            icon: <Code size={24} color="var(--accent-glow)" />,
            skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'MySQL']
        },
        {
            title: 'Core Knowledge',
            icon: <Brain size={24} color="var(--accent-secondary)" />,
            skills: ['Problem Solving', 'Logical Thinking', 'Algorithm Design', 'Database Design']
        }
    ];

    return (
        <section id="skills" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
                <h2 className="section-title">Skills & Expertise</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {skillCategories.map((category, index) => (
                        <div key={index} style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            padding: '2rem',
                            borderRadius: '16px',
                            border: '1px solid var(--border-color)',
                            transition: 'transform 0.3s ease',
                            cursor: 'default'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                                    {category.icon}
                                </div>
                                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>{category.title}</h3>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {category.skills.map((skill) => (
                                    <span key={skill} style={{
                                        padding: '8px 16px',
                                        background: 'transparent',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '8px',
                                        fontSize: '0.95rem',
                                        color: 'var(--text-primary)',
                                        transition: 'all 0.3s ease',
                                    }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--accent-glow)';
                                            e.currentTarget.style.boxShadow = '0 0 10px rgba(0, 240, 255, 0.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border-color)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
