import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import InputField from '../components/InputField'
import Button from '../components/Button'

export default function ForgotPasswordPage() {
    const { sendPasswordRecovery } = useAuth()

    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await sendPasswordRecovery(email)
            setSuccess(true)
        } catch (err) {
            setError(err?.message || 'Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout
            title="Reset your password"
            subtitle="Enter your email and we'll send you a recovery link"
        >
            {success ? (
                <div className="success-box">
                    <div className="success-icon">✓</div>
                    <h3>Check your inbox</h3>
                    <p>
                        We sent a password reset link to <strong>{email}</strong>. It may
                        take a minute to arrive.
                    </p>
                    <Link to="/login" className="link-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
                        ← Back to sign in
                    </Link>
                </div>
            ) : (
                <>
                    <form onSubmit={handleSubmit} noValidate>
                        <InputField
                            label="Email address"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError('') }}
                            autoComplete="email"
                            required
                        />

                        {error && <p className="error-message">{error}</p>}

                        <Button type="submit" loading={loading} fullWidth>
                            Send reset link
                        </Button>
                    </form>

                    <p className="auth-switch">
                        <Link to="/login" className="link-primary">
                            ← Back to sign in
                        </Link>
                    </p>
                </>
            )}
        </AuthLayout>
    )
}
