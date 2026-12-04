import { ImageIcon, Plus, ShoppingBasket } from 'lucide-react'

const bar = (w, c = 'bg-white/15') => <div className={`h-2 rounded-full ${c}`} style={{ width: w }} />

// Abstract interface sketches, not screenshots of the live sites.
function Store() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">{bar('35%', 'bg-cyan/60')}<ShoppingBasket size={18} className="text-cyan" /></div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2 rounded-lg bg-white/5 p-2.5">
            <div className="grid h-14 place-items-center rounded-md bg-cyan/10 sm:h-20"><ImageIcon size={18} className="text-cyan/60" /></div>
            {bar('80%')}
            <div className="flex items-center justify-between">{bar('45%')}<span className="grid size-5 place-items-center rounded bg-cyan text-ink"><Plus size={13} /></span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Editor() {
  return (
    <div className="space-y-3">
      <div className="flex gap-2 border-b border-white/10 pb-3 text-sm font-bold text-violet">
        {['B', 'I', 'U', 'H'].map((k) => <span key={k} className="grid size-6 place-items-center rounded bg-violet/15">{k}</span>)}
      </div>
      {bar('60%', 'bg-violet/70')}
      {bar('96%')}{bar('88%')}{bar('92%')}
      <div className="h-10 rounded-lg bg-violet/10 sm:h-16" />
      {bar('70%')}
    </div>
  )
}

export default function ProjectPreview({ type }) {
  const tint = type === 'store' ? 'from-cyan/25 to-blue/10' : 'from-violet/30 to-blue/10'
  return (
    <div className={`relative h-56 overflow-hidden bg-gradient-to-br sm:h-64 ${tint}`} aria-hidden="true">
      <div className="absolute inset-x-6 -bottom-3 top-7 rounded-t-xl border border-white/10 bg-ink/90 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 sm:inset-x-10">
        <div className="mb-4 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-white/20" />)}</div>
        {type === 'store' ? <Store /> : <Editor />}
      </div>
    </div>
  )
}
