import { useEffect, useState } from 'react'

function PageTimer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    document.title = `Je bent er al ${seconds} seconden!`
  }, [seconds])

  return (
    <section className="demo-card" aria-labelledby="page-timer-title">
      <p className="card-label">Paginasessie</p>
      <h2 id="page-timer-title">Hoe lang ben je hier?</h2>
      <p className="timer-value">Je bent al {seconds} seconden op deze pagina.</p>
    </section>
  )
}

export default PageTimer
