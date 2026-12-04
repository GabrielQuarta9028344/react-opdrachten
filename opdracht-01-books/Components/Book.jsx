import { useState } from 'react'

function Book({ title, author, image }) {
  const [timesRead, setTimesRead] = useState(0)

  function incrementReadCount() {
    setTimesRead((currentCount) => currentCount + 1)
  }

  return (
    <article className="book-card">
      <img className="book-cover" src={image} alt={`Omslag van ${title}`} />
      <div className="book-details">
        <h3>{title}</h3>
        <p className="book-author">{author}</p>
        <button className="read-button" type="button" onClick={incrementReadCount}>
          Keer gelezen: {timesRead}
        </button>
      </div>
    </article>
  )
}

export default Book