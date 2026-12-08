import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function increment(currCount: number) {
    return currCount + 1
  }

  function decrement(currCount: number) {
    return currCount - 1
  }

  return (
  <div className="App">
  <div>Hello World</div>
  <h1>Life-OS</h1>
  <div className="card">
    Simple Counter App
    <button onClick={() => setCount(increment(count))}>+</button>
    <button onClick={() => setCount(decrement(count))}>-</button>
    <p>Count is: {count}</p>
  </div>
  </div>

  )
}

export default App
