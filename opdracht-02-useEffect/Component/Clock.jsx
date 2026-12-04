import { useEffect, useState } from 'react'

function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <section className="demo-card" aria-labelledby="clock-title">
      <p className="card-label">Live klok</p>
      <h2 id="clock-title">De huidige tijd</h2>
      <p className="clock-time" aria-live="off">
        {currentTime.toLocaleTimeString()}
      </p>
    </section>
  )
}

export default Clock