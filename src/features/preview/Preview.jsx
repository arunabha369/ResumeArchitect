import React, { forwardRef, useEffect } from 'react';
import { useResume } from '../../context/ResumeContext';

const Preview = forwardRef((props, ref) => {
    const { resumeData } = useResume();
    const { personal, education, experience, skills, layout } = resumeData;

    // Guard against missing layout (e.g. during state migration)
    if (!layout) {
        return <div className="preview-container">Loading...</div>;
    }

    const { colors, fonts, spacing, sectionOrder, template } = layout;

    // Load fonts dynamically
    useEffect(() => {
        const fontNames = [fonts.heading, fonts.body].filter((v, i, a) => a.indexOf(v) === i);
        fontNames.forEach(font => {
            if (font === 'Inter') return; // Already loaded
            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css2?family=${font.replace(' ', '+')}:wght@400;500;700&display=swap`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        });
    }, [fonts]);

    const dynamicStyle = {
        '--primary-color': colors.primary,
        '--text-color': colors.text,
        '--heading-color': colors.headings || colors.text,
        '--bg-color': colors.background, // Only used if template supports it
        '--heading-font': `'${fonts.heading}', sans-serif`,
        '--body-font': `'${fonts.body}', sans-serif`,
        '--margin': `${spacing.margin}mm`,
        '--line-height': spacing.lineHeight,
        '--font-size': `${spacing.fontSize}pt`,
    };

    const renderSection = (id) => {
        switch (id) {
            case 'experience':
                return experience.length > 0 && (
                    <div key={id} className="resume-section">
                        <h3 className="section-title">Work Experience</h3>
                        {experience.map((exp) => (
                            <div key={exp.id} className="resume-item">
                                <div className="item-header">
                                    <h4 className="item-title">{exp.position}</h4>
                                    <span className="item-date">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="item-subtitle">{exp.company}</div>
                                <p className="item-description">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                );
            case 'education':
                return education.length > 0 && (
                    <div key={id} className="resume-section">
                        <h3 className="section-title">Education</h3>
                        {education.map((edu) => (
                            <div key={edu.id} className="resume-item">
                                <div className="item-header">
                                    <h4 className="item-title">{edu.school}</h4>
                                    <span className="item-date">{edu.startDate} - {edu.endDate}</span>
                                </div>
                                <div className="item-subtitle">{edu.degree}</div>
                                <p className="item-description">{edu.description}</p>
                            </div>
                        ))}
                    </div>
                );
            case 'skills':
                return skills.length > 0 && (
                    <div key={id} className="resume-section">
                        <h3 className="section-title">Skills</h3>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-item">{skill}{index < skills.length - 1 ? ' • ' : ''}</span>
                            ))}
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="preview-container">
            <div
                className={`resume-paper template-${template}`}
                ref={ref}
                id="resume-preview"
                style={dynamicStyle}
            >
                {/* Header is usually fixed at top, but could be part of layout order in advanced templates */}
                <div className="resume-header">
                    <h1 className="resume-name">{personal.fullName || 'Your Name'}</h1>
                    <p className="resume-title">{personal.jobTitle || 'Job Title'}</p>
                    <div className="resume-contact">
                        {personal.email && <span>{personal.email}</span>}
                        {personal.phone && <span>• {personal.phone}</span>}
                        {personal.address && <span>• {personal.address}</span>}
                        {personal.website && <span>• {personal.website}</span>}
                        {personal.linkedin && <span>• {personal.linkedin}</span>}
                    </div>
                </div>

                <div className="resume-body">
                    {/* Summary - often fixed after header but could be dynamic */}
                    {personal.summary && (
                        <div className="resume-section">
                            <h3 className="section-title">Professional Summary</h3>
                            <p className="section-content">{personal.summary}</p>
                        </div>
                    )}

                    {/* Dynamic Sections */}
                    {sectionOrder.map(sectionId => renderSection(sectionId))}
                </div>
            </div>
        </div>
    );
});

export default Preview;
