import { useState, useEffect } from 'react'

function AnimatedCounter({ valeurCible, suffixe }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let debut = 0
    const duree = 2000 // 2 secondes
    const increment = valeurCible / (duree / 16)

    const timer = setInterval(() => {
      debut += increment
      if (debut >= valeurCible) {
        setCount(valeurCible)
        clearInterval(timer)
      } else {
        setCount(Math.floor(debut))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [valeurCible])

  return (
    <span className="text-[#c9a96e] text-3xl font-black">
      {count}{suffixe}
    </span>
  )
}

export default AnimatedCounter