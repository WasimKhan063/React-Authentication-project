import { createContext, useContext, useEffect, useState } from 'react'
import { account, ID } from '../lib/appwrite'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Check for an existing session on mount
    useEffect(() => {
        account
            .get()
            .then((u) => setUser(u))
            .catch(() => setUser(null))
            .finally(() => setLoading(false))
    }, [])

    async function register(name, email, password) {
        await account.create(ID.unique(), email, password, name)
        await login(email, password)
    }

    async function login(email, password) {
        await account.createEmailPasswordSession(email, password)
        const u = await account.get()
        setUser(u)
    }

    async function logout() {
        await account.deleteSession('current')
        setUser(null)
    }

    async function sendPasswordRecovery(email) {
        const recoveryUrl = `${window.location.origin}/reset-password`
        await account.createRecovery(email, recoveryUrl)
    }

    return (
        <AuthContext.Provider
            value={{ user, loading, register, login, logout, sendPasswordRecovery }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
    return ctx
}
