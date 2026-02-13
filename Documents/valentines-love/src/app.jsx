import { motion } from "framer-motion"
import { useState, useEffect } from "react"

// Floating Hearts
const FloatingHearts = () => (
  <>
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: "100vh", opacity: 0 }}
        animate={{ y: "-10vh", opacity: 1 }}
        transition={{
          duration: 6 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 5,
        }}
        style={{
          position: "fixed",
          left: Math.random() * 100 + "%",
          fontSize: 20 + Math.random() * 20,
          pointerEvents: "none",
        }}
      >
        💖
      </motion.div>
    ))}
  </>
)

// Fireworks
const Fireworks = () => (
  <>
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 1, scale: 0 }}
        animate={{
          y: -Math.random() * 300,
          x: (Math.random() - 0.5) * 300,
          scale: 1,
          opacity: 0,
        }}
        transition={{
          duration: 1 + Math.random(),
          repeat: Infinity,
          repeatDelay: Math.random(),
        }}
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: ["#ff4d6d", "#ffd700", "#ff69b4"][i % 3],
        }}
      />
    ))}
  </>
)

// Proposal
const Proposal = () => {
  const [accepted, setAccepted] = useState(false)
  const [noPos, setNoPos] = useState({ top: "50%", left: "60%" })

  const moveNo = () => {
    const top = Math.random() * 70 + 10 + "%"
    const left = Math.random() * 70 + 10 + "%"
    setNoPos({ top, left })
  }

  return (
    <div style={{ marginTop: "10vh", position: "relative" }}>
      {!accepted ? (
        <>
          <h1 style={{ fontSize: "2.5rem", marginBottom: 40 }}>
            💖 Will you be my Valentine? 💖
          </h1>

          <button
            onClick={() => setAccepted(true)}
            style={{
              padding: "15px 30px",
              fontSize: "1.2rem",
              marginRight: 20,
              borderRadius: 10,
              cursor: "pointer",
              background: "pink",
              border: "2px solid white",
            }}
          >
            YES
          </button>

          <button
            onMouseEnter={moveNo}
            style={{
              position: "absolute",
              top: noPos.top,
              left: noPos.left,
              padding: "15px 30px",
              fontSize: "1.2rem",
              borderRadius: 10,
              cursor: "pointer",
              background: "lightgray",
              border: "2px solid white",
            }}
          >
            NO
          </button>
        </>
      ) : (
        <>
          <h1 style={{ fontSize: "2.5rem", marginBottom: 40 }}>
            💖 I knew you would say YES! 💖
          </h1>
          <img
            src="https://media.giphy.com/media/LmNwrBhejkK9EFP504/giphy.gif"
            alt="Cute hamster"
            style={{ width: 200, borderRadius: 20 }}
          />
          <Fireworks />
        </>
      )}
    </div>
  )
}

// Memory Game (Heart-shaped layout)
const Game = ({ onComplete }) => {
  const images = Array.from({ length: 16 }, (_, i) => `/photos/${i+1}.jpg`)

  const [cards, setCards] = useState([])
  const [first, setFirst] = useState(null)
  const [second, setSecond] = useState(null)
  const [disabled, setDisabled] = useState(false)

  useEffect(() => {
    const shuffled = [...images, ...images]
      .sort(() => Math.random() - 0.5)
      .map((img, index) => ({ id: index, img, matched: false }))
    setCards(shuffled)
  }, [])

  const handleChoice = (card) => {
    if (!disabled) first ? setSecond(card) : setFirst(card)
  }

  useEffect(() => {
    if (first && second) {
      setDisabled(true)
      if (first.img === second.img) {
        setCards(prev =>
          prev.map(card =>
            card.img === first.img ? { ...card, matched: true } : card
          )
        )
        resetTurn()
      } else {
        setTimeout(resetTurn, 800)
      }
    }
  }, [first, second])

  const resetTurn = () => {
    setFirst(null)
    setSecond(null)
    setDisabled(false)
  }

  useEffect(() => {
    if (cards.length && cards.every(card => card.matched)) {
      setTimeout(onComplete, 1000)
    }
  }, [cards])

const positions = [
  // Row 0: xx xx (centered)
  { top:"0%", left:"25%"},{top:"0%", left:"35%"},{top:"0%", left:"55%"},{top:"0%", left:"65%"},
  // Row 1: xxxxxx (centered)
  { top:"10%", left:"18%"},{top:"10%", left:"28%"},{top:"10%", left:"38%"},{top:"10%", left:"48%"},{top:"10%", left:"58%"},{top:"10%", left:"68%"},
  // Row 2: xxxxxxx (centered, widest)
  { top:"20%", left:"12%"},{top:"20%", left:"22%"},{top:"20%", left:"32%"},{top:"20%", left:"42%"},{top:"20%", left:"52%"},{top:"20%", left:"62%"},{top:"20%", left:"72%"},
  // Row 3: xxxxxx (centered)
  { top:"30%", left:"18%"},{top:"30%", left:"28%"},{top:"30%", left:"38%"},{top:"30%", left:"48%"},{top:"30%", left:"58%"},{top:"30%", left:"68%"},
  // Row 4: xxxxx (centered)
  { top:"40%", left:"25%"},{top:"40%", left:"35%"},{top:"40%", left:"45%"},{top:"40%", left:"55%"},{top:"40%", left:"65%"},
  // Row 5: xxx (centered)
  { top:"50%", left:"35%"},{top:"50%", left:"45%"},{top:"50%", left:"55%"},
  // Row 6: x (centered)
  { top:"60%", left:"45%"},
]

  return (
    <div
      style={{
        position: "relative",
        width: "90vw",
        maxWidth: "95vw",
        height: "auto",
        aspectRatio: "1 / 1.2",
        margin: "40px auto",
      }}
    >
      {cards.map((card, index) => {
        const flipped = card === first || card === second || card.matched
        const pos = positions[index % positions.length]
        return (
          <motion.div
            key={card.id}
            onClick={() => !flipped && handleChoice(card)}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "absolute",
              top: pos.top,
              left: pos.left,
              width: "6vw",
              height: "8vw",
              minWidth: 30,
              minHeight: 40,
              background: "white",
              borderRadius: 10,
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            {flipped ? (
              <img
                src={card.img}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                  fontSize: 24,
                }}
              >
                💖
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

// App Component
function App() {
  const message = "Every memory with you is my favorite... 💖"
  const [text, setText] = useState("")
  const [stage, setStage] = useState("intro")
  const [musicStarted, setMusicStarted] = useState(false)

  // Typing effect
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setText(message.slice(0, i))
      i++
      if (i > message.length) {
        clearInterval(interval)
        setTimeout(() => setStage("game"), 1500)
        // Start music after intro
        if (!musicStarted) {
          const audio = new Audio("/music/love.mp3")
          audio.loop = true
          audio.play()
          setMusicStarted(true)
        }
      }
    }, 60)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ textAlign: "center", marginTop: "10vh" }}>
      <FloatingHearts />
      {stage === "intro" && <h1 style={{ fontSize: "2rem" }}>{text}</h1>}
      {stage === "game" && <Game onComplete={() => setStage("proposal")} />}
      {stage === "proposal" && <Proposal />}
    </div>
  )
}

export default App
