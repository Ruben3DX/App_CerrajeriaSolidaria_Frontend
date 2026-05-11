import { Link } from 'react-router-dom'
import { useEffect, useRef, useState, useCallback } from 'react'
import { RiKeyFill } from 'react-icons/ri'

const GRID = 20

function SnakeGame() {
  const canvasRef = useRef(null)
  const stateRef = useRef({
    snake: [],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 14, y: 10 },
    loop: null,
    status: 'idle',
    score: 0,
  })
  const [score, setScore] = useState(0)
  const [hiScore, setHiScore] = useState(() => parseInt(localStorage.getItem('snakeHighScore500') || '0'))
  const [status, setStatus] = useState('idle')

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const CELL = canvas.width / GRID
    const { snake, dir, food, status: s, score: sc } = stateRef.current

    ctx.fillStyle = '#f5efe2'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = '#d6c7a7'
    ctx.lineWidth = 1
    for (let i = 0; i <= GRID; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke()
    }

    snake.forEach((seg, i) => {
      const t = i / snake.length
      ctx.fillStyle = i === 0 ? '#eb6400' : `rgb(${Math.floor(235 - t * 28)}, ${Math.floor(100 - t * 18)}, ${Math.floor(0 + t * 12)})`
      ctx.beginPath()
      ctx.roundRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2, i === 0 ? 4 : 2)
      ctx.fill()

      if (i === 0) {
        ctx.fillStyle = '#f8f3e8'
        const cx = seg.x * CELL + CELL / 2
        const cy = seg.y * CELL + CELL / 2
        const off = CELL * 0.18
        if (dir.x !== 0) {
          ctx.beginPath(); ctx.arc(cx + dir.x * off, cy - 2, 2, 0, Math.PI * 2); ctx.fill()
          ctx.beginPath(); ctx.arc(cx + dir.x * off, cy + 2, 2, 0, Math.PI * 2); ctx.fill()
        } else {
          ctx.beginPath(); ctx.arc(cx - 2, cy + dir.y * off, 2, 0, Math.PI * 2); ctx.fill()
          ctx.beginPath(); ctx.arc(cx + 2, cy + dir.y * off, 2, 0, Math.PI * 2); ctx.fill()
        }
      }
    })

    const pulse = 0.7 + 0.3 * Math.sin(Date.now() / 200)
    ctx.fillStyle = `rgba(190, 67, 41, ${pulse})`
    ctx.beginPath()
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL * 0.32, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(255, 217, 188, 0.9)'
    ctx.beginPath()
    ctx.arc(food.x * CELL + CELL / 2 - 2, food.y * CELL + CELL / 2 - 2, CELL * 0.1, 0, Math.PI * 2)
    ctx.fill()

    if (s === 'over') {
      ctx.fillStyle = 'rgba(43, 31, 20, 0.78)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#eb6400'
      ctx.font = 'bold 20px system-ui'
      ctx.textAlign = 'center'
      ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 20)
      ctx.fillStyle = '#f8f3e8'
      ctx.font = '14px system-ui'
      ctx.fillText(`Punts: ${sc}`, canvas.width / 2, canvas.height / 2 + 10)
      if (sc >= parseInt(localStorage.getItem('snakeHighScore500') || '0') && sc > 0) {
        ctx.fillStyle = '#d97706'
        ctx.font = 'bold 12px system-ui'
        ctx.fillText('NOU RÈCORD!', canvas.width / 2, canvas.height / 2 + 30)
      }
    }

    if (s === 'idle') {
      ctx.fillStyle = 'rgba(67, 48, 31, 0.58)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#f3c969'
      ctx.font = 'bold 22px system-ui'
      ctx.textAlign = 'center'
      ctx.fillText('SNAKE', canvas.width / 2, canvas.height / 2 - 12)
      ctx.fillStyle = 'rgba(248, 243, 232, 0.82)'
      ctx.font = '13px system-ui'
      ctx.fillText('Prem una tecla per començar', canvas.width / 2, canvas.height / 2 + 14)
    }
  }, [])

  const placeFood = useCallback(() => {
    const { snake } = stateRef.current
    let p
    do {
      p = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) }
    } while (snake.some(s => s.x === p.x && s.y === p.y))
    stateRef.current.food = p
  }, [])

  const startGame = useCallback(() => {
    const s = stateRef.current
    if (s.loop) clearInterval(s.loop)
    s.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
    s.dir = { x: 1, y: 0 }
    s.nextDir = { x: 1, y: 0 }
    s.score = 0
    s.status = 'playing'
    setScore(0)
    setStatus('playing')
    placeFood()

    s.loop = setInterval(() => {
      const st = stateRef.current
      st.dir = st.nextDir
      const head = { x: st.snake[0].x + st.dir.x, y: st.snake[0].y + st.dir.y }

      if (
        head.x < 0 || head.x >= GRID ||
        head.y < 0 || head.y >= GRID ||
        st.snake.some(seg => seg.x === head.x && seg.y === head.y)
      ) {
        clearInterval(st.loop)
        st.status = 'over'
        setStatus('over')
        if (st.score > parseInt(localStorage.getItem('snakeHighScore500') || '0')) {
          localStorage.setItem('snakeHighScore500', st.score.toString())
          setHiScore(st.score)
        }
        draw()
        return
      }

      st.snake.unshift(head)
      if (head.x === st.food.x && head.y === st.food.y) {
        st.score++
        setScore(st.score)
        placeFood()
      } else {
        st.snake.pop()
      }
      draw()
    }, 120)
  }, [draw, placeFood])

  useEffect(() => {
    stateRef.current.snake = [{ x: 10, y: 10 }]
    stateRef.current.food = { x: 14, y: 10 }
    draw()

    const handleKey = (e) => {
      const validKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D']
      if (!validKeys.includes(e.key)) return
      e.preventDefault()

      const st = stateRef.current
      if (st.status === 'idle' || st.status === 'over') {
        startGame()
        return
      }

      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W':
          if (st.dir.y !== 1) st.nextDir = { x: 0, y: -1 }; break
        case 'ArrowDown': case 's': case 'S':
          if (st.dir.y !== -1) st.nextDir = { x: 0, y: 1 }; break
        case 'ArrowLeft': case 'a': case 'A':
          if (st.dir.x !== 1) st.nextDir = { x: -1, y: 0 }; break
        case 'ArrowRight': case 'd': case 'D':
          if (st.dir.x !== -1) st.nextDir = { x: 1, y: 0 }; break
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      if (stateRef.current.loop) clearInterval(stateRef.current.loop)
    }
  }, [draw, startGame])

  return (
    <div className="flex flex-col items-center gap-4 min-h-100 justify-center">
      <div className="rounded-xl overflow-hidden border border-base-300 bg-base-100 shadow-lg">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="block h-auto w-[min(320px,85vw)] cursor-pointer touch-none"
          onClick={() => {
            if (stateRef.current.status === 'idle' || stateRef.current.status === 'over') startGame()
          }}
        />
      </div>

      

      <div className="grid grid-cols-3 gap-2 sm:hidden">
        <div></div>
        <button
          type="button"
          className="btn btn-outline btn-primary btn-sm rounded-xl"
          onClick={() => {
            const st = stateRef.current
            if (st.status === 'idle' || st.status === 'over') { startGame(); return }
            if (st.dir.y !== 1) st.nextDir = { x: 0, y: -1 }
          }}
          aria-label="Moure amunt"
        >↑</button>
        <div></div>
        <button
          type="button"
          className="btn btn-outline btn-primary btn-sm rounded-xl"
          onClick={() => {
            const st = stateRef.current
            if (st.status === 'idle' || st.status === 'over') { startGame(); return }
            if (st.dir.x !== 1) st.nextDir = { x: -1, y: 0 }
          }}
          aria-label="Moure a l'esquerra"
        >←</button>
        <div></div>
        <button
          type="button"
          className="btn btn-outline btn-primary btn-sm rounded-xl"
          onClick={() => {
            const st = stateRef.current
            if (st.status === 'idle' || st.status === 'over') { startGame(); return }
            if (st.dir.x !== -1) st.nextDir = { x: 1, y: 0 }
          }}
          aria-label="Moure a la dreta"
        >→</button>
        <div></div>
        <button
          type="button"
          className="btn btn-outline btn-primary btn-sm rounded-xl"
          onClick={() => {
            const st = stateRef.current
            if (st.status === 'idle' || st.status === 'over') { startGame(); return }
            if (st.dir.y !== -1) st.nextDir = { x: 0, y: 1 }
          }}
          aria-label="Moure avall"
        >↓</button>
        <div></div>
      </div>

      <div className="flex gap-8 text-base min-h-12 items-center rounded-xl border border-base-300 bg-base-100 px-6 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <RiKeyFill className="text-primary" />
          <span className="text-base-content/60">Punts:</span>
          <span className="font-bold text-primary text-xl">{score}</span>
        </div>
        <div className="flex items-center gap-2">
          <RiKeyFill className="text-primary" />
          <span className="text-base-content/60">Rècord:</span>
          <span className="font-bold text-primary text-xl">{hiScore}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-xl border border-base-300 bg-base-100 px-5 py-2 text-sm text-base-content/50 shadow-sm">
        <span className="hidden sm:flex items-center gap-1">
          <kbd className="kbd kbd-sm">W</kbd>
          <kbd className="kbd kbd-sm">A</kbd>
          <kbd className="kbd kbd-sm">S</kbd>
          <kbd className="kbd kbd-sm">D</kbd>
        </span>
        <span className="hidden sm:inline">o</span>
        <span className="flex items-center gap-1">
          <kbd className="kbd kbd-sm">↑</kbd>
          <kbd className="kbd kbd-sm">←</kbd>
          <kbd className="kbd kbd-sm">↓</kbd>
          <kbd className="kbd kbd-sm">→</kbd>
        </span>
        <span className="sm:hidden">o toca la cruceta</span>
      </div>

      <div className="flex items-center gap-4 min-h-12 justify-center">
        {status === 'idle' && (
          <button
            onClick={startGame}
            className="btn btn-primary btn-md gap-2 rounded-xl"
          >
            <span className="text-lg">Començar a jugar</span>
          </button>
        )}
        {status === 'over' && (
          <button
            onClick={startGame}
            className="btn btn-primary btn-md gap-2 rounded-xl"
          >
            Tornar a jugar
          </button>
        )}

        <Link
          to="/"
          className="btn btn-secondary btn-md gap-2 rounded-xl"
        >
          Tornar a l'inici
        </Link>
      </div>
    </div>
  )
}

function Error500() {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="text-center max-w-3xl w-full">
        <div className="mb-4">
          <h1 className="text-9xl font-bold text-primary">500</h1>
        </div>

        <div className="space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-base-content">Estem revisant el mecanisme intern</h2>
          <p className="text-base-content/60 text-lg">Ara mateix el lloc està fora de servei, però mentre tornem a obrir pots fer una partida al Snake.</p>
        </div>

        <div className="flex justify-center mb-8">
          <SnakeGame />
        </div>
      </div>
    </div>
  )
}

export default Error500