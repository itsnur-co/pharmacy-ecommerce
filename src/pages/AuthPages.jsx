import { useState } from 'react'
import PageShell from '../components/PageShell'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'

export function LoginPage() {
  const { login } = useAuth()
  const { go } = useNav()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = () => {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    if (password.length < 4) { setError('Password must be at least 4 characters for this demo.'); return }
    login(email)
    go('home')
  }

  return (
    <PageShell>
      <main className="page narrow">
        <div className="auth-card">
          <h1>Welcome back</h1>
          <p className="muted">Log in to order faster, track deliveries and manage your prescriptions.</p>
          <label className="field">Email<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label className="field">Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="checkout-btn" onClick={submit}>Log in</button>
          <p className="auth-switch">New to MediStore? <button className="text-link" onClick={() => go('register')}>Create an account</button></p>
          <p className="hint">Demo login. Any email works, nothing is sent to a server.</p>
        </div>
      </main>
    </PageShell>
  )
}

export function RegisterPage() {
  const { register } = useAuth()
  const { go } = useNav()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = () => {
    if (name.trim().length < 2) { setError('Please enter your full name.'); return }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    if (password.length < 4) { setError('Password must be at least 4 characters for this demo.'); return }
    register(name.trim(), email)
    go('home')
  }

  return (
    <PageShell>
      <main className="page narrow">
        <div className="auth-card">
          <h1>Create your account</h1>
          <p className="muted">Save your address, reorder regular medicines in one tap and keep your prescriptions in one place.</p>
          <label className="field">Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
          <label className="field">Email<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label className="field">Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Choose a password" /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="checkout-btn" onClick={submit}>Create account</button>
          <p className="auth-switch">Already have an account? <button className="text-link" onClick={() => go('login')}>Log in</button></p>
          <p className="hint">Demo registration. Your details stay in this browser only.</p>
        </div>
      </main>
    </PageShell>
  )
}
