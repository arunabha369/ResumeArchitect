import React from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../../components/ui/Input';

const DesignEditor = () => {
    const { resumeData, updateLayout, updateLayoutNested } = useResume();
    const { layout } = resumeData;
    const { colors, fonts, spacing } = layout;

    const fontOptions = [
        { value: 'Inter', label: 'Inter (Modern)' },
        { value: 'Roboto', label: 'Roboto (Clean)' },
        { value: 'Merriweather', label: 'Merriweather (Classic)' },
        { value: 'Open Sans', label: 'Open Sans (Neutral)' },
        { value: 'Lato', label: 'Lato (Friendly)' },
    ];

    const templates = [
        { value: 'modern', label: 'Modern' },
        { value: 'classic', label: 'Classic' },
        { value: 'minimal', label: 'Minimal' },
    ];

    return (
        <div className="design-editor">
            <div className="form-header">
                <h2>Design & Theme</h2>
                <p>Customize the look and feel of your resume.</p>
            </div>

            <div className="design-section">
                <h3>Template</h3>
                <div className="template-grid">
                    {templates.map(t => (
                        <button
                            key={t.value}
                            className={`template-card ${layout.template === t.value ? 'active' : ''}`}
                            onClick={() => updateLayout('template', t.value)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="design-section">
                <h3>Colors</h3>
                <div className="form-grid">
                    <div className="color-picker-group">
                        <label>Primary Color</label>
                        <div className="color-input-wrapper">
                            <input
                                type="color"
                                value={colors.primary}
                                onChange={(e) => updateLayoutNested('colors', 'primary', e.target.value)}
                            />
                            <span>{colors.primary}</span>
                        </div>
                    </div>
                    <div className="color-picker-group">
                        <label>Text Color</label>
                        <div className="color-input-wrapper">
                            <input
                                type="color"
                                value={colors.text}
                                onChange={(e) => updateLayoutNested('colors', 'text', e.target.value)}
                            />
                            <span>{colors.text}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="design-section">
                <h3>Typography</h3>
                <div className="input-group">
                    <label className="input-label">Heading Font</label>
                    <select
                        className="input-field"
                        value={fonts.heading}
                        onChange={(e) => updateLayoutNested('fonts', 'heading', e.target.value)}
                    >
                        {fontOptions.map(f => (
                            <option key={f.value} value={f.value}>{f.label}</option>
                        ))}
                    </select>
                </div>
                <div className="input-group">
                    <label className="input-label">Body Font</label>
                    <select
                        className="input-field"
                        value={fonts.body}
                        onChange={(e) => updateLayoutNested('fonts', 'body', e.target.value)}
                    >
                        {fontOptions.map(f => (
                            <option key={f.value} value={f.value}>{f.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="design-section">
                <h3>Spacing</h3>
                <div className="range-group">
                    <label>Margin (mm): {spacing.margin}</label>
                    <input
                        type="range"
                        min="10"
                        max="40"
                        value={spacing.margin}
                        onChange={(e) => updateLayoutNested('spacing', 'margin', parseInt(e.target.value))}
                    />
                </div>
                <div className="range-group">
                    <label>Line Height: {spacing.lineHeight}</label>
                    <input
                        type="range"
                        min="1"
                        max="2"
                        step="0.1"
                        value={spacing.lineHeight}
                        onChange={(e) => updateLayoutNested('spacing', 'lineHeight', parseFloat(e.target.value))}
                    />
                </div>
            </div>
        </div>
    );
};

export default DesignEditor;
