import { useState } from 'react'
import { Page, Card } from '../components/ui'
import { ChordPicker } from '../components/ChordPicker'
import { transposeChords, chordNotes } from '../lib/theory'
import { Piano } from '../components/Diagrams'
export default function Chords() {
  const [root,setRoot] = useState(0); const [q,setQ] = useState(''); const [text,setText] = useState('C G Am F'); const [st,setSt] = useState(0)
  return (<Page title="Cifras" sub="Notas de cada acorde e transposição da sua progressão.">
    <Card><ChordPicker root={root} quality={q} onChange={(r,x)=>{setRoot(r);setQ(x)}}/><div className="mt-4"><Piano notes={chordNotes(root,q)} root={root}/></div></Card>
    <Card><h2 className="mb-2 font-medium">Transpor progressão</h2>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={3} className="w-full rounded-xl border border-line bg-ink px-3 py-2 font-mono text-sm"/>
      <div className="my-3 flex items-center gap-3 text-sm"><button className="rounded-lg border border-line px-3 py-1" onClick={()=>setSt(s=>s-1)}>−</button><span>{st>0?'+':''}{st} semitons</span><button className="rounded-lg border border-line px-3 py-1" onClick={()=>setSt(s=>s+1)}>+</button></div>
      <pre className="whitespace-pre-wrap rounded-xl bg-ink p-3 font-mono text-violet-200">{transposeChords(text, st)}</pre></Card></Page>)
}
