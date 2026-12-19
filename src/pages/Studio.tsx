import { useEffect, useRef, useState } from 'react'
import { Page, Card, Btn } from '../components/ui'
import { detectPitch } from '../features/studio/pitch'
import { freqToNote, NOTES } from '../lib/theory'
export default function Studio() {
  const [on,setOn] = useState(false); const [err,setErr] = useState('')
  const [r,setR] = useState<{pc:number;octave:number;cents:number;conf:number}|null>(null)
  const stop = useRef<() => void>(() => {})
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:false, noiseSuppression:false, autoGainControl:false } })
      const ctx = new AudioContext(); const an = ctx.createAnalyser(); an.fftSize = 4096; ctx.createMediaStreamSource(stream).connect(an)
      const buf = new Float32Array(an.fftSize); let raf = 0
      const loop = () => { an.getFloatTimeDomainData(buf); const p = detectPitch(buf, ctx.sampleRate)
        setR(p ? { ...freqToNote(p.freq), conf:p.confidence } : null); raf = requestAnimationFrame(loop) }
      loop(); stop.current = () => { cancelAnimationFrame(raf); stream.getTracks().forEach(t=>t.stop()); ctx.close(); setOn(false); setR(null) }
      setOn(true); setErr('')
    } catch { setErr('Não foi possível acessar o microfone. Verifique a permissão do navegador.') }
  }
  useEffect(() => () => stop.current(), [])
  return (<Page title="HARMONIA Studio" sub="O áudio é processado no seu navegador e não é enviado nem gravado.">
    <Btn onClick={on ? () => stop.current() : start}>{on ? 'Parar análise' : 'Ativar microfone'}</Btn>
    {err && <p className="text-sm text-red-300">{err}</p>}
    <Card><div className="grid place-items-center py-6">{r ? <>
      <div className="text-7xl font-bold text-violet-300">{NOTES[r.pc]}<span className="text-2xl text-zinc-500">{r.octave}</span></div>
      <div className="mt-2 text-sm text-zinc-400">{r.cents>0?'+':''}{r.cents} cents</div>
      <div className="mt-4 h-2 w-56 overflow-hidden rounded-full bg-line"><div className="h-full bg-accent transition-all" style={{width:`${Math.round(r.conf*100)}%`}}/></div>
      <div className="mt-1 text-xs text-zinc-500">confiança {Math.round(r.conf*100)}%</div></>
      : <p className="text-sm text-zinc-500">{on ? 'Sem sinal confiável. Toque uma nota por vez.' : 'Aguardando.'}</p>}</div></Card>
    <p className="text-xs text-zinc-500">Esta versão estima uma nota por vez. Acordes, tonalidade e mudanças harmônicas vêm na próxima etapa.</p></Page>)
}
