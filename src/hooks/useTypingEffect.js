import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useTypingEffect(words) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ word: 0, length: 0, deleting: false })

  useEffect(() => {
    if (reduced) return undefined
    const full = words[state.word]
    const complete = !state.deleting && state.length === full.length
    const delay = complete ? 1600 : state.deleting ? 35 : 70

    const timer = setTimeout(() => {
      if (complete) setState({ ...state, deleting: true })
      else if (state.deleting && state.length === 0) {
        setState({ word: (state.word + 1) % words.length, length: 0, deleting: false })
      } else setState({ ...state, length: state.length + (state.deleting ? -1 : 1) })
    }, delay)

    return () => clearTimeout(timer)
  }, [state, words, reduced])

  return reduced ? words[0] : words[state.word].slice(0, state.length)
}
