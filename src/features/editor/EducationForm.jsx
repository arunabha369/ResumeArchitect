import React from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../../components/ui/Input';
import { Trash2, Plus } from 'lucide-react';

const EducationForm = () => {
    const { resumeData, addEducation, removeEducation, updateEducation } = useResume();
    const { education } = resumeData;

    const handleAdd = () => {
        addEducation({
            school: '',
            degree: '',
            startDate: '',
            endDate: '',
            description: ''
        });
    };

    const handleChange = (id, field, value) => {
        updateEducation(id, { [field]: value });
    };

    return (
        <div className="education-form">
            <div className="form-header">
                <h2>Education History</h2>
                <p>Add your educational background.</p>
            </div>

            <div className="entries-list">
                {education.map((edu, index) => (
                    <div key={edu.id} className="entry-card">
                        <div className="entry-header">
                            <span className="entry-title">Education #{index + 1}</span>
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="btn-icon-danger"
                                title="Remove"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <Input
                            label="School / University"
                            value={edu.school}
                            onChange={(e) => handleChange(edu.id, 'school', e.target.value)}
                            placeholder="Harvard University"
                        />

                        <Input
                            label="Degree / Major"
                            value={edu.degree}
                            onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                            placeholder="Bachelor of Science in Computer Science"
                        />

                        <div className="form-grid">
                            <Input
                                label="Start Date"
                                value={edu.startDate}
                                onChange={(e) => handleChange(edu.id, 'startDate', e.target.value)}
                                placeholder="MM/YYYY"
                            />
                            <Input
                                label="End Date"
                                value={edu.endDate}
                                onChange={(e) => handleChange(edu.id, 'endDate', e.target.value)}
                                placeholder="Present or MM/YYYY"
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea
                                className="input-field"
                                rows={3}
                                value={edu.description}
                                onChange={(e) => handleChange(edu.id, 'description', e.target.value)}
                                placeholder="Achievements, GPA, etc."
                            />
                        </div>
                    </div>
                ))}

                <button className="btn-secondary full-width" onClick={handleAdd}>
                    <Plus size={18} />
                    <span>Add Education</span>
                </button>
            </div>
        </div>
    );
};

export default EducationForm;
