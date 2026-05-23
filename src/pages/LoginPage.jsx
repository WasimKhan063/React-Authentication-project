import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import InputField from '../components/InputField'
import Button from '../components/Button'

export default function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function handleChange(e) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        setError('')
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await login(form.email, form.password)
            navigate('/dashboard')
        } catch (err) {
            setError(err?.message || 'Invalid email or password.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your account to continue"
        >
            <form onSubmit={handleSubmit} noValidate>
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
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                />

                <div className="form-footer-row">
                    <Link to="/forgot-password" className="link-subtle">
                        Forgot password?
                    </Link>
                </div>

                {error && <p className="error-message">{error}</p>}

                <Button type="submit" loading={loading} fullWidth>
                    Sign in
                </Button>
            </form>

            <p className="auth-switch">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="link-primary">
                    Create one
                </Link>
            </p>
        </AuthLayout>
    )
}
