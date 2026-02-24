import React from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../../components/ui/Input';
import { Trash2, Plus } from 'lucide-react';

const ExperienceForm = () => {
    const { resumeData, addExperience, removeExperience, updateExperience } = useResume();
    const { experience } = resumeData;

    const handleAdd = () => {
        addExperience({
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: ''
        });
    };

    const handleChange = (id, field, value) => {
        updateExperience(id, { [field]: value });
    };

    return (
        <div className="experience-form">
            <div className="form-header">
                <h2>Work Experience</h2>
                <p>Highlight your professional career.</p>
            </div>

            <div className="entries-list">
                {experience.map((exp, index) => (
                    <div key={exp.id} className="entry-card">
                        <div className="entry-header">
                            <span className="entry-title">Experience #{index + 1}</span>
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="btn-icon-danger"
                                title="Remove"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <Input
                            label="Company"
                            value={exp.company}
                            onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                            placeholder="Google"
                        />

                        <Input
                            label="Position / Title"
                            value={exp.position}
                            onChange={(e) => handleChange(exp.id, 'position', e.target.value)}
                            placeholder="Senior Software Engineer"
                        />

                        <div className="form-grid">
                            <Input
                                label="Start Date"
                                value={exp.startDate}
                                onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
                                placeholder="MM/YYYY"
                            />
                            <Input
                                label="End Date"
                                value={exp.endDate}
                                onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                                placeholder="Present or MM/YYYY"
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea
                                className="input-field"
                                rows={4}
                                value={exp.description}
                                onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
                                placeholder="Responsibilities and achievements..."
                            />
                        </div>
                    </div>
                ))}

                <button className="btn-secondary full-width" onClick={handleAdd}>
                    <Plus size={18} />
                    <span>Add Experience</span>
                </button>
            </div>
        </div>
    );
};

export default ExperienceForm;
