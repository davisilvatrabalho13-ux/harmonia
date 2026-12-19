import { NOTES, QUALITIES, chordNotes, chordName } from '../lib/theory'
export function ChordPicker({ root, quality, onChange }: { root:number; quality:string; onChange:(r:number,q:string)=>void }) {
  const sel = 'rounded-xl border border-line bg-panel px-3 py-2 text-sm'
  return (<div className="flex flex-wrap items-center gap-2">
    <select className={sel} value={root} onChange={e=>onChange(+e.target.value, quality)}>{NOTES.map((n,i)=><option key={n} value={i}>{n}</option>)}</select>
    <select className={sel} value={quality} onChange={e=>onChange(root, e.target.value)}>{Object.entries(QUALITIES).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select>
    <span className="ml-2 text-xl font-semibold text-violet-300">{chordName(root,quality)}</span>
    <span className="text-sm text-zinc-400">{chordNotes(root,quality).map(n=>NOTES[n]).join(' · ')}</span>
  </div>)
}
