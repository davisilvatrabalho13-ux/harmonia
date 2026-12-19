import { INSTRUMENTS, NOTES, type InstrumentId } from '../lib/theory'
export function Fretboard({ id, notes, root }: { id: Exclude<InstrumentId,'piano'>; notes:number[]; root:number }) {
  const { tuning, frets } = INSTRUMENTS[id]
  return (<div className="overflow-x-auto rounded-2xl border border-line bg-panel p-4"><div className="min-w-[560px]">
    {[...tuning].reverse().map((open, si) => (<div key={si} className="flex items-center border-b border-line/60 last:border-0">
      {Array.from({length:frets+1}, (_, f) => { const pc = (open+f)%12, on = notes.includes(pc)
        return (<div key={f} className={`flex h-9 flex-1 items-center justify-center border-r border-line/60 ${f===0?'flex-none w-10':''}`}>
          {on && <span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-semibold ${pc===root?'bg-accent text-white':'bg-violet-300/20 text-violet-200'}`}>{NOTES[pc]}</span>}</div>) })}
    </div>))}
    <div className="mt-1 flex text-[10px] text-zinc-500"><span className="w-10"/>{Array.from({length:frets}, (_, f) => <span key={f} className="flex-1 text-center">{f+1}</span>)}</div>
  </div></div>)
}
const WHITE = [0,2,4,5,7,9,11], BLACK: Record<number,number> = { 0:1, 1:3, 3:6, 4:8, 5:10 }
export function Piano({ notes, root }: { notes:number[]; root:number }) {
  const keys = Array.from({length:14}, (_, i) => WHITE[i%7])
  return (<div className="overflow-x-auto rounded-2xl border border-line bg-panel p-4"><div className="relative flex h-40 min-w-[520px]">
    {keys.map((pc, i) => (<div key={i} className="relative flex-1">
      <div className={`flex h-full items-end justify-center rounded-b-md border border-zinc-700 pb-2 text-[10px] ${notes.includes(pc)?(pc===root?'bg-accent text-white':'bg-violet-300 text-ink'):'bg-zinc-100 text-zinc-500'}`}>{notes.includes(pc)?NOTES[pc]:''}</div>
      {BLACK[i%7] !== undefined && (<div className={`absolute -right-2.5 top-0 z-10 flex h-24 w-5 items-end justify-center rounded-b pb-1 text-[9px] ${notes.includes(BLACK[i%7])?(BLACK[i%7]===root?'bg-accent':'bg-violet-400'):'bg-zinc-900'} text-white`}>{notes.includes(BLACK[i%7])?NOTES[BLACK[i%7]]:''}</div>)}
    </div>))}
  </div></div>)
}
