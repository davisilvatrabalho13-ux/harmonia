import { useState } from 'react'
import { Page, Card } from '../components/ui'
import { ChordPicker } from '../components/ChordPicker'
import { Fretboard, Piano } from '../components/Diagrams'
import { INSTRUMENTS, chordNotes, type InstrumentId } from '../lib/theory'
export default function Instruments() {
  const [id,setId] = useState<InstrumentId>('violao'); const [root,setRoot] = useState(0); const [q,setQ] = useState('')
  const notes = chordNotes(root,q)
  return (<Page title="Instrumentos" sub="Posições de todas as notas do acorde no instrumento escolhido.">
    <div className="flex flex-wrap gap-2">{(Object.keys(INSTRUMENTS) as InstrumentId[]).map(k => <button key={k} onClick={()=>setId(k)} className={`rounded-xl px-3 py-1.5 text-sm ${id===k?'bg-accent text-white':'border border-line text-zinc-300'}`}>{INSTRUMENTS[k].name}</button>)}</div>
    <Card><ChordPicker root={root} quality={q} onChange={(r,x)=>{setRoot(r);setQ(x)}}/></Card>
    {id==='piano' ? <Piano notes={notes} root={root}/> : <Fretboard id={id} notes={notes} root={root}/>}</Page>)
}
