import { useState } from 'react'
import './App.css'

function App() {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [time, setTime] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const calculateInterest = async () => {
    if (!principal || !rate || !time) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(
        `http://localhost:8080/si?principal=${principal}&rate=${rate}&time=${time}`
      )
      const data = await response.text()
      setResult(data)
    } catch (err) {
      setError('Failed to connect to backend. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Simple Interest Calculator</h1>
          <p>Calculate your interest with ease</p>
        </div>
        
        <div className="calculator-form">
          <div className="form-group">
            <label>Principal Amount</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="Enter principal"
            />
          </div>
          
          <div className="form-group">
            <label>Rate of Interest (% per year)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter rate"
            />
          </div>
          
          <div className="form-group">
            <label>Time (years)</label>
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Enter time in years"
            />
          </div>
          
          <button
            className="calculate-btn"
            onClick={calculateInterest}
            disabled={loading}
          >
            {loading ? 'Calculating...' : 'Calculate'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        
        {result && (
          <div className="result">
            <h2>{result}</h2>
          </div>
        )}
      </section>
    </>
  )
}

export default App
