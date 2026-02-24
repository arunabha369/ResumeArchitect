import React, { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

const initialResumeState = {
    personal: {
        fullName: '',
        email: '',
        phone: '',
        address: '',
        website: '',
        linkedin: '',
        github: '',
        summary: '',
        jobTitle: '',
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    // New Layout & Design State
    layout: {
        template: 'modern', // 'modern', 'classic', 'minimal'
        columnStructure: 'two-column', // 'single', 'two-column'
        sectionOrder: ['experience', 'education', 'skills'], // Dynamic ordering
        colors: {
            primary: '#2563eb',
            text: '#1f2937',
            background: '#ffffff',
            headings: '#1f2937'
        },
        fonts: {
            heading: 'Inter',
            body: 'Inter'
        },
        spacing: {
            margin: 20, // mm
            lineHeight: 1.5,
            fontSize: 10 // pt
        }
    },
    meta: {
        themeColor: '#2563eb',
        fontFamily: 'Inter',
    }
};

export const ResumeProvider = ({ children }) => {
    // Load from local storage or use initial state
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('resumeData');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Deep merge or at least ensure top-level keys exist
                return {
                    ...initialResumeState,
                    ...parsed,
                    // Ensure layout exists even if parsed has it (to fill missing nested defaults if needed)
                    // Simple spread might not be enough for nested 'layout', so let's be safer:
                    layout: {
                        ...initialResumeState.layout,
                        ...(parsed.layout || {})
                    }
                };
            } catch (e) {
                console.error('Failed to parse resume data', e);
                return initialResumeState;
            }
        }
        return initialResumeState;
    });

    useEffect(() => {
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }, [resumeData]);

    const updatePersonal = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personal: { ...prev.personal, [field]: value }
        }));
    };

    const addEducation = (edu) => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, { ...edu, id: Date.now() }]
        }));
    };

    const removeEducation = (id) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.filter(e => e.id !== id)
        }));
    };

    const updateEducation = (id, updatedEdu) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(e => e.id === id ? { ...e, ...updatedEdu } : e)
        }));
    };

    const addExperience = (exp) => {
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, { ...exp, id: Date.now() }]
        }));
    };

    const removeExperience = (id) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.filter(e => e.id !== id)
        }));
    };

    const updateExperience = (id, updatedExp) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.map(e => e.id === id ? { ...e, ...updatedExp } : e)
        }));
    };

    const updateSkills = (skills) => {
        setResumeData(prev => ({
            ...prev,
            skills
        }));
    };

    const updateLayout = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            layout: {
                ...prev.layout,
                [field]: value
            }
        }));
    };

    const updateLayoutNested = (category, field, value) => {
        setResumeData(prev => ({
            ...prev,
            layout: {
                ...prev.layout,
                [category]: {
                    ...prev.layout[category],
                    [field]: value
                }
            }
        }));
    };

    const reorderSections = (newOrder) => {
        setResumeData(prev => ({
            ...prev,
            layout: {
                ...prev.layout,
                sectionOrder: newOrder
            }
        }));
    };

    return (
        <ResumeContext.Provider value={{
            resumeData,
            updatePersonal,
            addEducation,
            removeEducation,
            updateEducation,
            addExperience,
            removeExperience,
            updateExperience,
            updateSkills,
            updateLayout,
            updateLayoutNested,
            reorderSections,
            setResumeData
        }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => {
    const context = useContext(ResumeContext);
    if (!context) {
        throw new Error('useResume must be used within a ResumeProvider');
    }
    return context;
};
