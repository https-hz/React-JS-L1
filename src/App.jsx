import './App.css'
import { Logos } from './Logos'
import { Count } from './Counter'

function App() {

  return (
    <>
      <Logos />
      <h1>Vite + React</h1>
      <div className="card">
        <Count />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
