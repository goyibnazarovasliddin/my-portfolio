import React, { useState, useEffect, useRef } from 'react'
import { profile } from '../data/portfolio'

// Game Constants
const CELL_SIZE = 10
const BOARD_WIDTH = 24 // 240px / 10
const BOARD_HEIGHT = 40 // 400px / 10
const INITIAL_SNAKE = [
  { x: 10, y: 15 },
  { x: 10, y: 16 },
  { x: 10, y: 17 },
  { x: 10, y: 18 },
  { x: 11, y: 18 },
  { x: 12, y: 18 },
]
const INITIAL_DIRECTION = { x: 0, y: -1 } // Up
const FOOD_TARGET = 10
const GAME_SPEED = 100 // ms

type Point = { x: number; y: number }

function Home() {
  // Game State
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE)
  const [food, setFood] = useState<Point>({ x: 5, y: 5 })
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle')
  const [score, setScore] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Refs for state that updates frequently or needs sync access in loop
  const directionRef = useRef<Point>(INITIAL_DIRECTION)
  const nextDirectionRef = useRef<Point>(INITIAL_DIRECTION) // Buffer for next tick
  const gameStatusRef = useRef(gameStatus)
  const snakeRef = useRef(snake)
  const scoreRef = useRef(score)
  const heroRef = useRef<HTMLDivElement>(null)

  // Sync refs with state for the loop
  useEffect(() => { gameStatusRef.current = gameStatus }, [gameStatus])
  useEffect(() => { snakeRef.current = snake }, [snake])
  useEffect(() => { scoreRef.current = score }, [score])

  // Generate random food not on snake
  const generateFood = () => {
    let newFood: Point
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * BOARD_WIDTH),
        y: Math.floor(Math.random() * BOARD_HEIGHT),
      }
      // Check current snake state from ref
      const currentSnake = snakeRef.current
      const onSnake = currentSnake.some(
        (seg) => seg.x === newFood!.x && seg.y === newFood!.y
      )
      if (!onSnake) break
    }
    return newFood
  }

  // Global Mouse Move listener to track cursor even over header/footer
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      })
    }

    window.addEventListener('mousemove', handleGlobalMouseMove)
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove)
  }, [])

  // Start Game
  const startGame = () => {
    setSnake(INITIAL_SNAKE)
    directionRef.current = INITIAL_DIRECTION
    nextDirectionRef.current = INITIAL_DIRECTION
    setScore(0)
    setGameStatus('playing')
    setFood(generateFood())
  }

  return (
    <section className="hero" ref={heroRef}>
      {/* Background interactive blobs */}
      <div
        className="blob blob-green"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(-50%, -50%)'
        }}
      />
      <div
        className="blob blob-purple"
        style={{
          left: `calc(100% - ${mousePos.x}px)`,
          top: `calc(100% - ${mousePos.y}px)`,
          transform: 'translate(-50%, -50%)'
        }}
      />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-intro fade-seq" style={{ animationDelay: '0s' }}>
            Hi all. I am
          </div>
          <h1 className="hero-title fade-seq" style={{ animationDelay: '0.1s' }}>
            {profile.name}
          </h1>
          <div className="hero-role fade-seq" style={{ animationDelay: '0.2s' }}>
            &gt; {profile.role}
          </div>

          <div className="hero-code fade-seq" style={{ animationDelay: '0.3s' }}>
            <div style={{ marginBottom: '8px', color: '#607b96' }}>
                            // complete the game to continue
            </div>
            <div style={{ marginBottom: '8px', color: '#607b96' }}>
                            // you can also find me on Github:
            </div>
            <div className="hero-code-link">
              <span style={{ color: '#4d5bce' }}>const</span>{' '}
              <span style={{ color: '#43d9ad' }}>githubLink</span>{' '}
              <span style={{ color: 'white' }}>=</span>{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-code-str"
              >
                "{profile.githubUrl}"
              </a>
            </div>
          </div>
        </div>

        <div className="game-panel-container fade-seq" style={{ animationDelay: '0.4s' }}>
          <div className="game-panel">
            {/* Decorative Screws */}
            <div className="screw top-left"><div className="screw-x">+</div></div>
            <div className="screw top-right"><div className="screw-x">+</div></div>
            <div className="screw bottom-left"><div className="screw-x">+</div></div>
            <div className="screw bottom-right"><div className="screw-x">+</div></div>

            <GameInterface
              gameStatus={gameStatus}
              setGameStatus={setGameStatus}
              score={score}
              setScore={setScore}
              food={food}
              setFood={setFood}
              snake={snake}
              setSnake={setSnake}
              generateFood={generateFood}
              directionRef={directionRef}
              nextDirectionRef={nextDirectionRef}
              gameStatusRef={gameStatusRef}
              snakeRef={snakeRef}
              scoreRef={scoreRef}
              startGame={startGame}
            />
          </div>
          {/* <button className="game-skip">skip</button> */}
        </div>
      </div>
    </section>
  )
}

interface GameInterfaceProps {
  gameStatus: 'idle' | 'playing' | 'won' | 'lost';
  setGameStatus: (status: 'idle' | 'playing' | 'won' | 'lost') => void;
  score: number;
  setScore: (score: number) => void;
  food: Point;
  setFood: (food: Point) => void;
  snake: Point[];
  setSnake: (snake: Point[]) => void;
  generateFood: () => Point | undefined;
  directionRef: React.MutableRefObject<Point>;
  nextDirectionRef: React.MutableRefObject<Point>;
  gameStatusRef: React.MutableRefObject<'idle' | 'playing' | 'won' | 'lost'>;
  snakeRef: React.MutableRefObject<Point[]>;
  scoreRef: React.MutableRefObject<number>;
  startGame: () => void;
}

function GameInterface({
  gameStatus, setGameStatus,
  score, setScore,
  food, setFood,
  snake, setSnake,
  generateFood,
  directionRef, nextDirectionRef,
  gameStatusRef, snakeRef, scoreRef,
  startGame
}: GameInterfaceProps) {

  const foodRef = useRef(food)
  useEffect(() => { foodRef.current = food }, [food])

  // Game Loop
  useEffect(() => {
    if (gameStatus !== 'playing') return

    const interval = setInterval(() => {
      const currentSnake = snakeRef.current
      const currentHead = currentSnake[0]
      const currentDir = nextDirectionRef.current
      directionRef.current = currentDir

      const newHead = { x: currentHead.x + currentDir.x, y: currentHead.y + currentDir.y }

      // Collisions
      if (
        newHead.x < 0 || newHead.x >= BOARD_WIDTH ||
        newHead.y < 0 || newHead.y >= BOARD_HEIGHT ||
        currentSnake.some(seg => seg.x === newHead.x && seg.y === newHead.y)
      ) {
        setGameStatus('lost')
        return
      }

      const newSnake = [newHead, ...currentSnake]
      const currentFood = foodRef.current

      if (newHead.x === currentFood.x && newHead.y === currentFood.y) {
        // Ate Food
        const newScore = scoreRef.current + 1
        setScore(newScore)
        if (newScore >= FOOD_TARGET) {
          setGameStatus('won')
        } else {
          const nextFood = generateFood()
          if (nextFood) setFood(nextFood)
        }
      } else {
        newSnake.pop()
      }

      setSnake(newSnake)

    }, GAME_SPEED)

    return () => clearInterval(interval)
  }, [gameStatus, setSnake, setScore, setGameStatus, setFood, generateFood, directionRef, nextDirectionRef, snakeRef, scoreRef, foodRef])

  // Keys
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (gameStatusRef.current !== 'playing') return

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
      }

      const dir = directionRef.current
      switch (e.key) {
        case 'ArrowUp': if (dir.y === 0) nextDirectionRef.current = { x: 0, y: -1 }; break
        case 'ArrowDown': if (dir.y === 0) nextDirectionRef.current = { x: 0, y: 1 }; break
        case 'ArrowLeft': if (dir.x === 0) nextDirectionRef.current = { x: -1, y: 0 }; break
        case 'ArrowRight': if (dir.x === 0) nextDirectionRef.current = { x: 1, y: 0 }; break
      }
      // Force re-render to highlight keys
      setSnake([...snakeRef.current])
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [gameStatusRef, directionRef, nextDirectionRef, setSnake, snakeRef])

  return (
    <div className="game-shell">
      <div className="game-board">
        {gameStatus === 'won' && (
          <div className="game-overlay">
            <div className="game-message-box">WELL DONE!</div>
            <div onClick={startGame} className="start-again-link">
              play-again
              <div className="pointer-cursor-small" />
            </div>
          </div>
        )}

        {gameStatus === 'lost' && (
          <div className="game-overlay">
            <div className="game-message-box">GAME OVER!</div>
            <div onClick={startGame} className="start-again-link">
              start-again
              <div className="pointer-cursor-small" />
            </div>
          </div>
        )}

        {gameStatus === 'idle' && (
          <button className="game-button" onClick={startGame}>
            start-game
            <div className="pointer-cursor" />
          </button>
        )}

        {snake.map((seg, i) => {
          const isHead = i === 0;
          const tailFactor = i / snake.length;
          return (
            <div
              key={i}
              className={isHead ? "snake-head" : "snake-body"}
              style={{
                left: seg.x * CELL_SIZE + 10,
                top: seg.y * CELL_SIZE + 10,
                opacity: 1 - (tailFactor * 0.6),
                transform: `scale(${1 - (tailFactor * 0.35)})`,
                borderRadius: isHead ? '2px' : '50%'
              }}
            />
          );
        })}

        <div className="snake-food" style={{ left: food.x * CELL_SIZE + 10, top: food.y * CELL_SIZE + 10 }} />
      </div>

      <div className="game-side">
        <div className="game-help">
          <div style={{ color: 'white' }}>// use keyboard</div>
          <div style={{ color: 'white' }}>// arrows to play</div>

          <div className="game-controls" style={{ marginTop: '10px' }}>
            <div className={`key ${nextDirectionRef.current.y === -1 ? 'active' : ''}`}>^</div>
            <div className="key-row">
              <div className={`key ${nextDirectionRef.current.x === -1 ? 'active' : ''}`}>&lt;</div>
              <div className={`key ${nextDirectionRef.current.y === 1 ? 'active' : ''}`}>v</div>
              <div className={`key ${nextDirectionRef.current.x === 1 ? 'active' : ''}`}>&gt;</div>
            </div>
          </div>
        </div>

        <div className="game-food">
          <div style={{ color: 'white' }}>// food left</div>
          <div className="food-dots">
            {Array.from({ length: FOOD_TARGET }).map((_, index) => (
              <span key={index} className={`dot ${index < (FOOD_TARGET - score) ? 'active' : ''}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
