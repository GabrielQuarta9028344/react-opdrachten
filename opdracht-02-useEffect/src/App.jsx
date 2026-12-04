import './App.css'
import Clock from '../Component/Clock.jsx'
import PageTimer from '../Component/PageTimer.jsx'
import WelcomeMessage from '../Component/WelcomeMessage.jsx'

function App() {
  return (
    <main className="app-shell">
      <header className="page-heading">
        <p className="eyebrow">React • Effects</p>
        <h1>Opdracht 02 &amp; 03</h1>
        <p>Een klok, een paginatimer en een begroeting op basis van het tijdstip.</p>
      </header>
      <WelcomeMessage />
      <div className="demo-grid">
        <Clock />
        <PageTimer />
      </div>
    </main>
  )
}

export default App
