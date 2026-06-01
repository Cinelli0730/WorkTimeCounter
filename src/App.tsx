import { useEffect, useRef, useState } from 'react'
import './App.css'

const formatTime = (milliseconds: number): string => {
  const minutes = Math.floor(milliseconds / 60000)
  const seconds = Math.floor((milliseconds % 60000) / 1000)
  const centiseconds = Math.floor((milliseconds % 1000) / 10)

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
    2,
    '0',
  )}.${String(centiseconds).padStart(2, '0')}`
}

function App() {
  const [elapsedTime, setElapsedTime] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [laps, setLaps] = useState<number[]>([])
  const startedAtRef = useRef<number>(0)

  useEffect(() => {
    if (!isRunning) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setElapsedTime(performance.now() - startedAtRef.current)
    }, 10)

    return () => window.clearInterval(intervalId)
  }, [isRunning])

  const handleStartStop = () => {
    if (!isRunning) {
      startedAtRef.current = performance.now() - elapsedTime
    }

    setIsRunning((current) => !current)
  }

  const handleResetLap = () => {
    if (isRunning) {
      setLaps((current) => [elapsedTime, ...current])
      return
    }

    setElapsedTime(0)
    setLaps([])
  }

  return (
    <main className="stopwatch">
      <p className="timer" aria-live="polite">
        {formatTime(elapsedTime)}
      </p>

      <div className="controls" aria-label="ストップウォッチ操作">
        <button type="button" className="primary" onClick={handleStartStop}>
          {isRunning ? 'ストップ' : 'スタート'}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={handleResetLap}
          disabled={!isRunning && elapsedTime === 0 && laps.length === 0}
        >
          {isRunning ? 'ラップ' : 'リセット'}
        </button>
      </div>

      {laps.length > 0 && (
        <ol className="laps" aria-label="ラップタイム">
          {laps.map((lap, index) => (
            <li key={`${lap}-${index}`}>
              <span>Lap {laps.length - index}</span>
              <time>{formatTime(lap)}</time>
            </li>
          ))}
        </ol>
      )}
    </main>
  )
}

export default App
