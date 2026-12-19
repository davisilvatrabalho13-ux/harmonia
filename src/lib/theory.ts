export const NOTES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
export const QUALITIES: Record<string,{label:string;iv:number[]}> = {
  '':{label:'Maior',iv:[0,4,7]}, m:{label:'Menor',iv:[0,3,7]}, '7':{label:'7',iv:[0,4,7,10]},
  m7:{label:'m7',iv:[0,3,7,10]}, maj7:{label:'maj7',iv:[0,4,7,11]}, dim:{label:'dim',iv:[0,3,6]}, sus4:{label:'sus4',iv:[0,5,7]} }
export const mod12 = (n:number) => ((n % 12) + 12) % 12
export const chordNotes = (root:number, q:string) => QUALITIES[q].iv.map(i => mod12(root + i))
export const chordName = (root:number, q:string) => NOTES[root] + q
const FLATS: Record<string,string> = { Db:'C#', Eb:'D#', Gb:'F#', Ab:'G#', Bb:'A#' }
export function parseChord(s:string){
  const m = /^([A-G][#b]?)(.*)$/.exec(s.trim()); if(!m) return null
  const root = NOTES.indexOf(FLATS[m[1]] ?? m[1]); return root < 0 ? null : { root, suffix: m[2] }
}
export function transposeChords(text:string, steps:number){
  return text.split(/(\s+)/).map(t => { const c = parseChord(t); return c ? NOTES[mod12(c.root+steps)] + c.suffix : t }).join('')
}
export function freqToNote(f:number){
  const midi = 69 + 12*Math.log2(f/440), r = Math.round(midi)
  return { pc: mod12(r), octave: Math.floor(r/12)-1, cents: Math.round((midi-r)*100) }
}
export const INSTRUMENTS = {
  violao:{ name:'Violão', tuning:[4,9,2,7,11,4], frets:12 },
  guitarra:{ name:'Guitarra', tuning:[4,9,2,7,11,4], frets:15 },
  ukulele:{ name:'Ukulele', tuning:[7,0,4,9], frets:12 },
  baixo:{ name:'Baixo', tuning:[4,9,2,7], frets:12 },
  piano:{ name:'Piano/Teclado', tuning:[], frets:0 } } as const
export type InstrumentId = keyof typeof INSTRUMENTS
