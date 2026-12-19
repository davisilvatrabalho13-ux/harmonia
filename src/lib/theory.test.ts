import assert from 'node:assert'
import { chordNotes, transposeChords, freqToNote, parseChord, NOTES } from './theory'
assert.deepStrictEqual(chordNotes(0,'').map(n=>NOTES[n]), ['C','E','G'])
assert.deepStrictEqual(chordNotes(9,'m').map(n=>NOTES[n]), ['A','C','E'])
assert.strictEqual(transposeChords('C G Am F7', 2), 'D A Bm G7')
assert.strictEqual(transposeChords('C Bb', -1), 'B A')
assert.strictEqual(parseChord('H'), null)
const n = freqToNote(440); assert.strictEqual(NOTES[n.pc],'A'); assert.strictEqual(n.cents,0)
console.log('theory: todos os testes passaram')
