import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState({ brand: '', currency: '', watches: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://fitness-89de1-default-rtdb.firebaseio.com/.json')
      .then(response => response.json())
      .then(apiData => {
        setData(apiData)
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="loading">Loading watches...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="app">
      <header>
        <h1>{data.brand} Watches</h1>
       
      </header>
      <div className="watches-container">
        {data.watches.map(watch => (
          <div key={watch.id} className="watch-card">
            <img src={watch.image} alt={watch.model} className="watch-image" />
            <h2>{watch.model}</h2>
            <p><strong>Collection:</strong> {watch.collection}</p>
            <p><strong>Price:</strong> ${watch.price}</p>
            <p><strong>Case Size:</strong> {watch.caseSize}</p>
            <p><strong>Movement:</strong> {watch.movement}</p>
            <p><strong>Rating:</strong> {watch.rating}/5</p>
            <p><strong>Stock:</strong> {watch.stock}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
