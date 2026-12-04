import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { paymentFlow } from '../data/portfolioData'
import { icons } from '../data/icons'

// Hero visual: how a payment service moved through the layers worked on during the internship.
export default function PaymentFlow() {
  const { providers, steps } = paymentFlow
  const [selected, setSelected] = useState(0)
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const timer = setTimeout(() => {
      const next = (step + 1) % steps.length
      setStep(next)
      // After a full pass, move to the next service until the visitor picks one.
      if (next === 0 && auto) setSelected((p) => (p + 1) % providers.length)
    }, 1300)
    return () => clearTimeout(timer)
  }, [step, auto, reduced, steps.length, providers.length])

  const choose = (index) => {
    setAuto(false)
    setSelected(index)
    setStep(0)
  }

  return (
    <div className="glass rounded-3xl p-5 shadow-2xl shadow-black/50 sm:p-6">
      <h2 className="text-lg font-semibold">Payment integrations I worked on</h2>
      <p className="mt-1 text-sm text-muted">Pick a service. The diagram is a simplified view of the flow.</p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Payment services">
        {providers.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => choose(i)}
            aria-pressed={selected === i}
            className={`min-h-9 cursor-pointer rounded-lg border px-3 text-sm font-medium transition-colors ${
              selected === i ? 'border-cyan bg-cyan/12 text-cyan' : 'border-line text-muted hover:border-blue hover:text-text'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <ol className="mt-5">
        {steps.map(({ icon, title, detail }, i) => {
          const Icon = icons[icon]
          const lit = reduced || step === i
          return (
            <li key={title}>
              <div className={`flex items-center gap-3 rounded-xl border p-3 transition-colors duration-500 ${lit && !reduced ? 'border-blue bg-blue/10' : 'border-line bg-ink/50'}`}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-lg transition-colors duration-500 ${lit ? 'bg-blue text-ink' : 'bg-raised text-muted'}`}>
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.95rem] font-semibold">
                    {icon === 'plug' ? (
                      <motion.span key={selected} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{providers[selected]} API</motion.span>
                    ) : title}
                  </p>
                  <p className="text-sm text-muted">{detail}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="relative ml-8 h-4 w-px bg-line" aria-hidden="true">
                  {step === i && !reduced && <span className="packet absolute -left-[2.5px] size-1.5 rounded-full bg-cyan" />}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
