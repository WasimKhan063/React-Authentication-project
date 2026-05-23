import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [loggingOut, setLoggingOut] = useState(false)

    async function handleLogout() {
        setLoggingOut(true)
        try {
            await logout()
            navigate('/login')
        } catch {
            setLoggingOut(false)
        }
    }

    // Get initials for avatar
    const initials = user?.name
        ? user.name
            .split(' ')
            .map((n) => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase()
        : '?'

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <div className="logo-icon">A</div>
                    <span>AuthApp</span>
                </div>

                <nav className="sidebar-nav">
                    <a href="#" className="nav-item active">
                        <span className="nav-icon">⊞</span>
                        Dashboard
                    </a>
                    <a href="#" className="nav-item">
                        <span className="nav-icon">◎</span>
                        Profile
                    </a>
                    <a href="#" className="nav-item">
                        <span className="nav-icon">⚙</span>
                        Settings
                    </a>
                </nav>

                <button
                    className="sidebar-logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    <span className="nav-icon">↩</span>
                    {loggingOut ? 'Signing out…' : 'Sign out'}
                </button>
            </aside>

            {/* Main content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p className="header-subtitle">Welcome back, {user?.name || 'User'}</p>
                    </div>
                    <div className="header-avatar" aria-label={`Avatar for ${user?.name}`}>
                        {initials}
                    </div>
                </header>

                {/* Stats cards */}
                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon--blue">◈</div>
                        <div>
                            <p className="stat-label">Account status</p>
                            <p className="stat-value">Active</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon stat-icon--purple">✉</div>
                        <div>
                            <p className="stat-label">Email</p>
                            <p className="stat-value stat-value--sm">{user?.email}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon stat-icon--green">✓</div>
                        <div>
                            <p className="stat-label">Email verified</p>
                            <p className="stat-value">{user?.emailVerification ? 'Yes' : 'No'}</p>
                        </div>
                    </div>
                </section>

                {/* User info card */}
                <section className="info-card">
                    <h2>Account details</h2>
                    <div className="info-grid">
                        <div className="info-row">
                            <span className="info-label">User ID</span>
                            <span className="info-value info-value--mono">{user?.$id}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Name</span>
                            <span className="info-value">{user?.name}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Email</span>
                            <span className="info-value">{user?.email}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Registered</span>
                            <span className="info-value">
                                {user?.$createdAt
                                    ? new Date(user.$createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })
                                    : '—'}
                            </span>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
