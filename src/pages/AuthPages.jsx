import { useState } from 'react'
import PageShell from '../components/PageShell'
import { useAuth } from '../context/AuthContext'
import { useNav } from '../context/NavContext'
import { CheckIcon, LockIcon, MailIcon, ShieldIcon, TruckIcon, UserIcon } from '../components/icons'

function AuthShell({ title, sub, children, foot }) {
  const { go } = useNav()
  return (
    <PageShell>
      <main className="auth-wrap">
        <aside className="auth-side">
          <button className="logo light" onClick={() => go('home')}>Medi<span>Store</span></button>
          <h2>Your health,<br />delivered with care.</h2>
          <p>Bangladesh's trusted online pharmacy. Genuine medicines, honest prices and delivery to your door, anywhere in the country.</p>
          <ul className="auth-points">
            <li><span className="auth-point-ic"><ShieldIcon size={18} /></span><span><strong>100% authentic medicines</strong><small>Sourced from licensed distributors only</small></span></li>
            <li><span className="auth-point-ic"><TruckIcon size={18} /></span><span><strong>Fast home delivery</strong><small>Same day inside Dhaka, 24–48h nationwide</small></span></li>
            <li><span className="auth-point-ic"><CheckIcon size={18} /></span><span><strong>Licensed pharmacists</strong><small>Every prescription order is reviewed</small></span></li>
          </ul>
        </aside>
        <section className="auth-main">
          <div className="auth-box">
            <h1>{title}</h1>
            <p className="muted auth-sub">{sub}</p>
            {children}
            {foot}
          </div>
        </section>
      </main>
    </PageShell>
  )
}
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
    <AuthShell
      title="Welcome back"
      sub="Log in to order faster, track deliveries and manage your prescriptions."
      foot={<p className="hint">Demo login. Any email works, nothing is sent to a server.</p>}
    >
      <label className="field icon-field">Email
        <span className="input-wrap"><span className="input-ic"><MailIcon size={18} /></span><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></span>
      </label>
      <label className="field icon-field">Password
        <span className="input-wrap"><span className="input-ic"><LockIcon size={17} /></span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></span>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button className="checkout-btn auth-btn" onClick={submit}>Log in</button>
      <p className="auth-switch">New to MediStore? <button className="text-link" onClick={() => go('register')}>Create an account</button></p>
    </AuthShell>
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
    <AuthShell
      title="Create your account"
      sub="Save your address, reorder regular medicines in one tap and keep your prescriptions in one place."
      foot={<p className="hint">Demo registration. Your details stay in this browser only.</p>}
    >
      <label className="field icon-field">Full name
        <span className="input-wrap"><span className="input-ic"><UserIcon size={18} /></span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></span>
      </label>
      <label className="field icon-field">Email
        <span className="input-wrap"><span className="input-ic"><MailIcon size={18} /></span><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></span>
      </label>
      <label className="field icon-field">Password
        <span className="input-wrap"><span className="input-ic"><LockIcon size={17} /></span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Choose a password" /></span>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button className="checkout-btn auth-btn" onClick={submit}>Create account</button>
      <p className="auth-switch">Already have an account? <button className="text-link" onClick={() => go('login')}>Log in</button></p>
    </AuthShell>
  )
}
