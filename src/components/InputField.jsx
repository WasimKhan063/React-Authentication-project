import { useState } from 'react'

export default function InputField({
    label,
    type = 'text',
    name,
    placeholder,
    value,
    onChange,
    autoComplete,
    required,
}) {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

    return (
        <div className="input-group">
            <label htmlFor={name} className="input-label">
                {label}
            </label>
            <div className="input-wrapper">
                <input
                    id={name}
                    name={name}
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    autoComplete={autoComplete}
                    required={required}
                    className="input-field"
                    aria-label={label}
                />
                {isPassword && (
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? '🙈' : '👁'}
                    </button>
                )}
            </div>
        </div>
    )
}
