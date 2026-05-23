import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import InputField from '../components/InputField'
import Button from '../components/Button'

export default function RegisterPage() {
    const { register } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function handleChange(e) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        setError('')
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (form.password !== form.confirm) {
            setError('Passwords do not match.')
            return
        }
        if (form.password.length < 8) {
            setError('Password must be at least 8 characters.')
            return
        }
        setLoading(true)
        setError('')
        try {
            await register(form.name, form.email, form.password)
            navigate('/dashboard')
        } catch (err) {
            setError(err?.message || 'Registration failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout
            title="Create an account"
            subtitle="Join us today — it only takes a minute"
        >
            <form onSubmit={handleSubmit} noValidate>
                <InputField
                    label="Full name"
                    type="text"
                    name="name"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                />
                <InputField
                    label="Email address"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                />
                <InputField
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                />
                <InputField
                    label="Confirm password"
                    type="password"
                    name="confirm"
                    placeholder="Repeat your password"
                    value={form.confirm}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                />

                {error && <p className="error-message">{error}</p>}

                <Button type="submit" loading={loading} fullWidth>
                    Create account
                </Button>
            </form>

            <p className="auth-switch">
                Already have an account?{' '}
                <Link to="/login" className="link-primary">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    )
}
