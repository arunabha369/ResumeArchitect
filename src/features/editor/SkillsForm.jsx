import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { X, Plus } from 'lucide-react';

const SkillsForm = () => {
    const { resumeData, updateSkills } = useResume();
    const { skills } = resumeData;
    const [newSkill, setNewSkill] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (newSkill.trim()) {
            updateSkills([...skills, newSkill.trim()]);
            setNewSkill('');
        }
    };

    const removeSkill = (indexToRemove) => {
        const updatedSkills = skills.filter((_, index) => index !== indexToRemove);
        updateSkills(updatedSkills);
    };

    return (
        <div className="skills-form">
            <div className="form-header">
                <h2>Skills</h2>
                <p>List your technical and soft skills.</p>
            </div>

            <form onSubmit={handleAdd} className="add-skill-form">
                <div className="input-group">
                    <input
                        type="text"
                        className="input-field"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="e.g. React, JavaScript, Project Management"
                    />
                </div>
                <button type="submit" className="btn-secondary" disabled={!newSkill.trim()}>
                    <Plus size={18} />
                    Add
                </button>
            </form>

            <div className="skills-list">
                {skills.length === 0 && <p className="text-secondary">No skills added yet.</p>}
                {skills.map((skill, index) => (
                    <div key={index} className="skill-tag">
                        <span>{skill}</span>
                        <button onClick={() => removeSkill(index)} className="remove-skill-btn">
                            <X size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsForm;
