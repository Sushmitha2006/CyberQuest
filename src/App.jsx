import { useState } from 'react'
import { Link, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18n from './i18n'
import { request } from './api'

const lessons = [
  { id: 1, title: 'lesson1', body: 'lesson1body', icon: '🔐' },
  { id: 2, title: 'lesson2', body: 'lesson2body', icon: '💳' },
  { id: 3, title: 'lesson3', body: 'lesson3body', icon: '💼' }
]
const questions = [
  { q: 'Someone calls pretending to be from your bank and asks for your OTP. What should you do?', options: ['Share the OTP', 'End the call and contact your bank using its official number', 'Tell them your UPI PIN'], answer: 1, tip: 'Never share OTP, PIN or passwords. Banks do not need these secrets.' },
  { q: 'A stranger says you must enter your UPI PIN to receive a prize. Is this safe?', options: ['Yes, enter it', 'No, receiving money does not require your UPI PIN', 'Send your ATM number'], answer: 1, tip: 'A UPI PIN authorises a payment from your account. Never enter it to receive money.' },
  { q: 'A job offer asks you to pay a registration fee through an unknown link. What is safest?', options: ['Pay immediately', 'Share your bank details', 'Verify the employer independently and do not pay'], answer: 2, tip: 'Be cautious of advance-fee job offers and unknown links.' }
]

function LanguageSelect() {
  const { t } = useTranslation()
  return <label className="language">{t('choose')} <select value={i18n.language} onChange={e => { i18n.changeLanguage(e.target.value); localStorage.setItem('cq-language', e.target.value) }}>
    <option value="en">English</option><option value="ta">தமிழ்</option><option value="hi">हिन्दी</option>
  </select></label>
}
function Header({ user, onLogout }) {
  const { t } = useTranslation()
  return <header className="header"><Link className="brand" to="/">🛡️ {t('brand')}</Link>
    <nav><Link to="/">{t('home')}</Link><Link to="/dashboard">{t('dashboard')}</Link><Link to="/learn">{t('lessons')}</Link><Link to="/quiz">{t('quiz')}</Link><Link to="/help">{t('help')}</Link></nav>
    <div className="header-actions"><LanguageSelect />{user ? <button className="small secondary" onClick={onLogout}>{t('logout')}</button> : <><Link className="small secondary" to="/login">{t('login')}</Link><Link className="small primary" to="/signup">{t('signup')}</Link></>}</div>
  </header>
}
function Home() {
  const { t } = useTranslation()
  return <main className="container">
    <section className="hero"><div><span className="eyebrow">🌱 DIGITAL SAFETY FOR EVERYONE</span><h1>{t('welcome')}</h1><p>{t('intro')} {t('tagline')}.</p><Link className="button primary" to="/learn">{t('start')} →</Link></div><div className="hero-art">🛡️<span>🔒</span><span>📱</span></div></section>
    <h2>{t('learnTitle')}</h2><p className="muted">{t('lessonsIntro')}</p>
    <div className="grid three">{lessons.map(x => <article className="card" key={x.id}><div className="icon">{x.icon}</div><h3>{t(x.title)}</h3><p>{t(x.body)}</p><Link to="/learn" className="text-link">{t('readMore')} →</Link></article>)}</div>
    <EmergencyCard />
  </main>
}
function EmergencyCard() {
  const { t } = useTranslation()
  return <section className="emergency"><div><h2>🚨 {t('emergencyTitle')}</h2><p>{t('emergencyText')}</p><strong>{t('helpline')}</strong></div><a className="button light" href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">{t('portal')} ↗</a></section>
}
function Auth({ mode, onAuth }) {
  const { t } = useTranslation(), nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const signup = mode === 'signup'
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      if (signup) {
        await request('/auth/register', { method: 'POST', body: JSON.stringify(form) })
        setError(t('accountReady'))
        nav('/login', { state: { registered: true } })
      } else {
        const result = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email: form.email, password: form.password }) })
        localStorage.setItem('cq-token', result.token)
        localStorage.setItem('cq-user', JSON.stringify(result.user))
        onAuth(result.user); nav('/dashboard')
      }
    } catch { setError(signup ? t('signupError') : t('loginError')) }
    finally { setBusy(false) }
  }
  return <main className="auth-wrap"><form className="auth card" onSubmit={submit}><div className="icon">🛡️</div><h1>{signup ? t('signup') : t('login')}</h1>
    {signup && <label>{t('name')}<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})}/></label>}
    <label>{t('email')}<input type="email" required value={form.email} onChange={e => setForm({...form, email:e.target.value})}/></label>
    {signup && <label>{t('mobile')}<input value={form.mobile} onChange={e => setForm({...form, mobile:e.target.value})}/></label>}
    <label>{t('password')}<input type="password" minLength="8" required value={form.password} onChange={e => setForm({...form, password:e.target.value})}/><small>{t('passwordHint')}</small></label>
    {error && <p className="notice">{error}</p>}<button className="button primary full" disabled={busy}>{busy ? '...' : signup ? t('create') : t('login')}</button>
    <p className="muted center">{signup ? t('haveAccount') : t('noAccount')} <Link className="text-link" to={signup ? '/login' : '/signup'}>{signup ? t('loginNow') : t('signup')}</Link></p>
  </form></main>
}
function Dashboard({ user }) {
  const { t } = useTranslation()
  const score = Number(localStorage.getItem('cq-score') || 0)
  const done = Number(localStorage.getItem('cq-lessons') || 0)
  return <main className="container"><div className="page-heading"><span className="eyebrow">YOUR SAFE INTERNET JOURNEY</span><h1>{t('dashboard')}</h1><p>{user?.name || 'Learner'}, {t('dashboardIntro')}</p></div>
    <div className="grid three"><Stat icon="⭐" label={t('points')} value={score * 10}/><Stat icon="📚" label={t('completed')} value={done}/><Stat icon="🏆" label={t('score')} value={`${score}/3`}/></div>
    <h2>Continue learning</h2><div className="grid three"><article className="card"><div className="icon">📖</div><h3>{t('lessons')}</h3><p>Learn useful ways to protect yourself online.</p><Link className="button primary" to="/learn">Open lessons</Link></article><article className="card"><div className="icon">🎮</div><h3>{t('quiz')}</h3><p>Practice with simple everyday situations.</p><Link className="button primary" to="/quiz">{t('start')}</Link></article><article className="card"><div className="icon">🚨</div><h3>{t('help')}</h3><p>Find out what to do if you face online fraud.</p><Link className="button primary" to="/help">Get help</Link></article></div>
  </main>
}
function Stat({ icon, label, value }) { return <article className="stat"><span>{icon}</span><div><small>{label}</small><strong>{value}</strong></div></article> }
function Learn() {
  const { t } = useTranslation()
  function speak(text) {
    if (!('speechSynthesis' in window)) { alert('Voice assistance is not supported in this browser.'); return }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = ({ en:'en-IN', ta:'ta-IN', hi:'hi-IN' })[i18n.language] || 'en-IN'
    window.speechSynthesis.speak(utterance)
  }
  return <main className="container"><div className="page-heading"><span className="eyebrow">LEARN AT YOUR OWN PACE</span><h1>{t('learnTitle')}</h1><p>{t('lessonsIntro')}</p></div>
    <div className="grid two">{lessons.map(x => <article className="card lesson" key={x.id}><div className="icon">{x.icon}</div><h2>{t(x.title)}</h2><p>{t(x.body)}</p><div className="row"><button className="button secondary" onClick={() => speak(`${t(x.title)}. ${t(x.body)}`)}>🔊 {t('voice')}</button><button className="button primary" onClick={() => { localStorage.setItem('cq-lessons', String(Math.min(3, Number(localStorage.getItem('cq-lessons') || 0) + 1))); alert(t(x.title)) }}>{t('readMore')} ✓</button></div></article>)}</div>
    <section className="card video-card"><h2>🎥 Video learning</h2><p className="muted">Add your own short awareness videos in the public/videos folder and update the source below.</p><video controls width="100%" poster="" aria-label="Cyber safety awareness video"><source src="/videos/cyber-safety-intro.mp4" type="video/mp4"/>Your browser does not support video playback.</video></section>
  </main>
}
function Quiz() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0), [choice, setChoice] = useState(null), [checked, setChecked] = useState(false), [score, setScore] = useState(0), [finished, setFinished] = useState(false)
  const q = questions[index]
  function check() { if (choice === null) return; if (choice === q.answer) setScore(s => s + 1); setChecked(true) }
  function next() {
    if (index === questions.length - 1) { const finalScore = score + (choice === q.answer ? 1 : 0); setScore(finalScore); localStorage.setItem('cq-score', String(finalScore)); setFinished(true) }
    else { setIndex(index + 1); setChoice(null); setChecked(false) }
  }
  return <main className="container narrow"><div className="page-heading"><span className="eyebrow">LEARN BY PRACTISING</span><h1>🎮 {t('quizTitle')}</h1><p>Question {index + 1} of {questions.length}</p></div>
    {finished ? <section className="card center"><div className="icon">🏆</div><h2>{t('quizDone')}</h2><p className="big-score">{score}/{questions.length}</p><p>{score === questions.length ? t('correct') : 'Keep practising. You can try again!'}</p><button className="button primary" onClick={() => {setIndex(0);setChoice(null);setChecked(false);setScore(0);setFinished(false)}}>Try again</button></section> :
    <section className="card"><div className="progress"><span style={{width:`${((index+1)/questions.length)*100}%`}}/></div><h2>{q.q}</h2><div className="answers">{q.options.map((o,i)=><button key={i} disabled={checked} className={`answer ${choice===i?'selected':''} ${checked && i===q.answer?'right':''}`} onClick={()=>setChoice(i)}>{String.fromCharCode(65+i)}. {o}</button>)}</div>
      {checked && <p className={choice===q.answer?'feedback good':'feedback'}>{choice===q.answer?t('correct'):t('wrong')}<br/><strong>Safety tip:</strong> {q.tip}</p>}
      {!checked ? <button className="button primary full" disabled={choice===null} onClick={check}>{t('submit')}</button> : <button className="button primary full" onClick={next}>{index===questions.length-1?'See result':t('next')}</button>}
    </section>}
  </main>
}
function Help() { const { t } = useTranslation(); return <main className="container narrow"><div className="page-heading"><span className="eyebrow">SUPPORT AND REPORTING</span><h1>🚨 {t('emergencyTitle')}</h1></div><EmergencyCard/><section className="card"><h2>What should you do?</h2><ol className="steps"><li>Stop communicating with the suspected scammer.</li><li>Do not share OTP, PIN, passwords or more personal information.</li><li>If money has been lost, call 1930 immediately.</li><li>Keep transaction IDs, phone numbers and messages as evidence.</li><li>Report through the official National Cyber Crime Reporting Portal.</li></ol><p className="notice">Use official channels. Do not pay anyone who promises to recover your lost money for a fee.</p></section></main> }
function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('cq-user')) } catch { return null } })
  function logout() { localStorage.removeItem('cq-token'); localStorage.removeItem('cq-user'); setUser(null) }
  return <><Header user={user} onLogout={logout}/><Routes><Route path="/" element={<Home/>}/><Route path="/signup" element={<Auth mode="signup" onAuth={setUser}/>}/><Route path="/login" element={<Auth mode="login" onAuth={setUser}/>}/><Route path="/dashboard" element={user?<Dashboard user={user}/>:<Navigate to="/login"/>}/><Route path="/learn" element={<Learn/>}/><Route path="/quiz" element={<Quiz/>}/><Route path="/help" element={<Help/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes><footer>© 2026 CyberQuest · Learn safely. Stay alert. Stay secure.</footer></>
}
export default App
