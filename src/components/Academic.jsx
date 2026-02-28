import React from 'react';
import { BookOpen, Calendar, Award } from 'lucide-react';

const Academic = () => {
    return (
        <section id="academic">
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
                <h2 className="section-title">Academic Background</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '2rem'
                }}>
                    <div style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                        padding: '2rem',
                        borderRadius: '12px',
                        borderLeft: '4px solid var(--accent-glow)'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>B.Sc. in Computer Science and Engineering</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                            <span style={{ color: 'var(--accent-glow)', fontWeight: 600 }}>Metropolitan University</span>
                            <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={16} /> 4th Year Student
                            </span>
                        </div>

                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Relevant Coursework</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {['Data Structures', 'Algorithms', 'Web Programming', 'Database Systems', 'Machine Learning'].map((course) => (
                                <span key={course} style={{
                                    padding: '6px 14px',
                                    background: 'rgba(255,255,255,0.1)',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    color: 'var(--text-primary)'
                                }}>
                                    {course}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                        padding: '2rem',
                        borderRadius: '12px',
                        borderLeft: '4px solid var(--accent-secondary)'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Higher Secondary Certificate (HSC)</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                            <span style={{ color: 'var(--accent-glow)', fontWeight: 600 }}>Scholarshome College</span>
                            <span style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Award size={16} /> GPA 5.00
                            </span>
                        </div>
                    </div>

                    <div style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                        padding: '2rem',
                        borderRadius: '12px',
                        borderLeft: '4px solid var(--accent-glow)'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Secondary School Certificate (SSC)</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                            <span style={{ color: 'var(--accent-glow)', fontWeight: 600 }}>Scholarshome</span>
                            <span style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Award size={16} /> GPA 5.00
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Academic;
