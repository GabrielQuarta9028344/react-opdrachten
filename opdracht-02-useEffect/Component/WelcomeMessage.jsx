import { useEffect, useState } from 'react'

function WelcomeMessage() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    const currentTime = new Date()
    const hours = currentTime.getHours()
    let newMessage = ''

    if (hours < 12) {
      newMessage = 'Goedemorgen'
    } else if (hours < 18) {
      newMessage = 'Goedemiddag'
    } else {
      newMessage = 'Goedenavond'
    }

    setMessage(newMessage)
  }, [])

  return (
    <section className="welcome-card" aria-live="polite">
      <p className="card-label">Welkom</p>
      <h2>{message}</h2>
      <p>Fijn dat je er bent. Dit is jouw overzicht van de useEffect-opdrachten.</p>
    </section>
  )
}

export default WelcomeMessage
