import React, { useState } from 'react';
import PersonalForm from './PersonalForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import SkillsForm from './SkillsForm';
import DesignEditor from './DesignEditor';
import StructureEditor from './StructureEditor';
import { PenTool, Layout, Palette, User, GraduationCap, Briefcase, Wrench, ChevronDown, ChevronRight, Plus } from 'lucide-react';

const Editor = () => {
    // Top level tabs: Content, Design, Structure
    const [mainTab, setMainTab] = useState('content');

    // Accordion state for Content tab
    const [openSection, setOpenSection] = useState('personal');

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    const renderContent = () => {
        return (
            <div className="content-accordion">
                <div className="accordion-item">
                    <button
                        className={`accordion-header ${openSection === 'personal' ? 'active' : ''}`}
                        onClick={() => toggleSection('personal')}
                    >
                        <div className="accordion-title">
                            <User size={18} />
                            <span>Personal Information</span>
                        </div>
                        {openSection === 'personal' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    {openSection === 'personal' && (
                        <div className="accordion-content">
                            <PersonalForm />
                        </div>
                    )}
                </div>

                <div className="accordion-item">
                    <button
                        className={`accordion-header ${openSection === 'education' ? 'active' : ''}`}
                        onClick={() => toggleSection('education')}
                    >
                        <div className="accordion-title">
                            <GraduationCap size={18} />
                            <span>Education</span>
                        </div>
                        {openSection === 'education' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    {openSection === 'education' && (
                        <div className="accordion-content">
                            <EducationForm />
                        </div>
                    )}
                </div>

                <div className="accordion-item">
                    <button
                        className={`accordion-header ${openSection === 'experience' ? 'active' : ''}`}
                        onClick={() => toggleSection('experience')}
                    >
                        <div className="accordion-title">
                            <Briefcase size={18} />
                            <span>Experience</span>
                        </div>
                        {openSection === 'experience' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    {openSection === 'experience' && (
                        <div className="accordion-content">
                            <ExperienceForm />
                        </div>
                    )}
                </div>

                <div className="accordion-item">
                    <button
                        className={`accordion-header ${openSection === 'skills' ? 'active' : ''}`}
                        onClick={() => toggleSection('skills')}
                    >
                        <div className="accordion-title">
                            <Wrench size={18} />
                            <span>Skills</span>
                        </div>
                        {openSection === 'skills' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    {openSection === 'skills' && (
                        <div className="accordion-content">
                            <SkillsForm />
                        </div>
                    )}
                </div>

                {/* Add Content Button Placeholder */}
                <div className="add-content-wrapper">
                    <button className="btn-add-content">
                        <Plus size={18} />
                        Add Content
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="editor-container">
            {/* Main Navigation */}
            <div className="main-tabs">
                <button
                    className={`main-tab ${mainTab === 'content' ? 'active' : ''}`}
                    onClick={() => setMainTab('content')}
                >
                    <PenTool size={18} />
                    <span>Content</span>
                </button>
                <button
                    className={`main-tab ${mainTab === 'design' ? 'active' : ''}`}
                    onClick={() => setMainTab('design')}
                >
                    <Palette size={18} />
                    <span>Design</span>
                </button>
                <button
                    className={`main-tab ${mainTab === 'structure' ? 'active' : ''}`}
                    onClick={() => setMainTab('structure')}
                >
                    <Layout size={18} />
                    <span>Structure</span>
                </button>
            </div>

            <div className="editor-scroll-area">
                {mainTab === 'content' && renderContent()}
                {mainTab === 'design' && <DesignEditor />}
                {mainTab === 'structure' && <StructureEditor />}
            </div>
        </div>
    );
};


export default Editor;
