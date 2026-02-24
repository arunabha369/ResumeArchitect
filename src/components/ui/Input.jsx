import React from 'react';

const Input = ({ label, type = 'text', name, value, onChange, placeholder, className = '' }) => {
    return (
        <div className="input-group">
            {label && <label className="input-label" htmlFor={name}>{label}</label>}
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`input-field ${className}`}
            />
        </div>
    );
};

export default Input;
