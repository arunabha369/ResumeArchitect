import React from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../../components/ui/Input';

const PersonalForm = () => {
    const { resumeData, updatePersonal } = useResume();
    const { personal } = resumeData;

    const handleChange = (e) => {
        updatePersonal(e.target.name, e.target.value);
    };

    return (
        <div className="personal-form">
            <div className="form-header">
                <h2>Personal Information</h2>
                <p>Get started with the basics of your resume.</p>
            </div>

            <div className="form-group">
                <Input
                    label="Full Name"
                    name="fullName"
                    value={personal.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                />

                <Input
                    label="Job Title"
                    name="jobTitle" // Note: Added jobTitle to personal info in usage, usually separate or part of it
                    value={personal.jobTitle || ''} // Handle if not in initial state explicitly yet
                    onChange={handleChange}
                    placeholder="Frontend Developer"
                />

                <div className="form-grid">
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={personal.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                    />
                    <Input
                        label="Phone"
                        name="phone"
                        value={personal.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 890"
                    />
                </div>

                <Input
                    label="Address"
                    name="address"
                    value={personal.address}
                    onChange={handleChange}
                    placeholder="City, Country"
                />

                <div className="form-grid">
                    <Input
                        label="LinkedIn"
                        name="linkedin"
                        value={personal.linkedin}
                        onChange={handleChange}
                        placeholder="linkedin.com/in/johndoe"
                    />
                    <Input
                        label="Website"
                        name="website"
                        value={personal.website}
                        onChange={handleChange}
                        placeholder="johndoe.com"
                    />
                </div>

                <div className="input-group">
                    <label className="input-label">Professional Summary</label>
                    <textarea
                        className="input-field"
                        rows={4}
                        name="summary"
                        value={personal.summary}
                        onChange={handleChange}
                        placeholder="A brief overview of your professional background..."
                        style={{ resize: 'vertical' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalForm;
