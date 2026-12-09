import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  const [newCount, setNewCount] = useState(0)
  useEffect(() => {
    setNewCount(count)
  }, [count])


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
      {count != 0 ? (
        <button onClick={() => setCount(0)}>Reset ({count})</button>
)     : null}
    </div>
    <div>
      <h1>Write something here</h1>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
      <p>You wrote: {text}</p>
    </div>
    <h1>New Updated Count: {newCount}</h1>
  </div>

  )
}

export default App
