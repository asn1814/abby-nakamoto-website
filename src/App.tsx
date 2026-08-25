import './App.css'

const LINKEDIN_URL = 'https://www.linkedin.com/in/abbynakamoto'

// Set this to show an email link beside LinkedIn. Left empty so the live
// site never shows a placeholder address.
const EMAIL = ''

function App() {
  return (
    <main className="card">
      <div className="accent-rule"></div>

      <div className="identity">
        <h1>Abby Nakamoto</h1>
        <div className="roles">
          <span className="role">Biology + Data Science @ Stanford</span>
          <span className="honor">NOAA Hollings Scholar</span>
        </div>
      </div>

      <hr className="divider" />

      <div className="affiliation">
        <span>Stanford Doerr School of Sustainability</span>
        <span>Stanford University</span>
      </div>

      <nav className="links">
        <a href={LINKEDIN_URL}>LinkedIn</a>
        {EMAIL && <a href={`mailto:${EMAIL}`}>Email</a>}
      </nav>
    </main>
  )
}

export default App
