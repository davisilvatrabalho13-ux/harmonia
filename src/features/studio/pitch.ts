// Estimativa de altura por autocorrelação. Retorna null quando não há sinal confiável.
export function detectPitch(buf:Float32Array, sampleRate:number): { freq:number; confidence:number } | null {
  let rms = 0; for (const v of buf) rms += v*v; rms = Math.sqrt(rms/buf.length)
  if (rms < 0.01) return null
  const min = Math.floor(sampleRate/1200), max = Math.floor(sampleRate/60)
  const corr = (lag:number) => { let s = 0; for (let i=0;i<buf.length-lag;i++) s += buf[i]*buf[i+lag]; return s }
  const c0 = corr(0); let best = -1, bestV = 0
  for (let l=min; l<=max; l++) { const v = corr(l); if (v > bestV) { bestV = v; best = l } }
  const confidence = bestV / c0
  return best < 0 || confidence < 0.8 ? null : { freq: sampleRate/best, confidence }
}
