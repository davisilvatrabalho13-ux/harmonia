import { NavLink, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'; import Identify from '../pages/Identify'; import Search from '../pages/Search'
import Chords from '../pages/Chords'; import Studio from '../pages/Studio'; import Instruments from '../pages/Instruments'
import Settings from '../pages/Settings'; import Callback from '../pages/Callback'
const NAV = [['/','Início','◈'],['/identificar','Ouvir','◉'],['/pesquisar','Buscar','⌕'],['/cifras','Cifras','♯'],['/studio','Studio','∿'],['/instrumentos','Instr.','♪'],['/config','Ajustes','⚙']]
export default function App() {
  return (<div className="mx-auto flex min-h-screen max-w-6xl">
    <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-1 p-5 md:flex">
      <div className="mb-6 text-xl font-bold tracking-[0.25em] text-violet-300">HARMONIA</div>
      {NAV.map(([to,l,i]) => <NavLink key={to} to={to} end={to==='/'} className={({isActive}) => `rounded-xl px-3 py-2 text-sm transition ${isActive?'bg-accent/20 text-violet-200':'text-zinc-400 hover:text-white'}`}>{i} &nbsp;{l}</NavLink>)}
    </aside>
    <main className="flex-1 p-5 pb-28 md:pb-8"><Routes>
      <Route path="/" element={<Home/>}/><Route path="/identificar" element={<Identify/>}/><Route path="/pesquisar" element={<Search/>}/>
      <Route path="/cifras" element={<Chords/>}/><Route path="/studio" element={<Studio/>}/><Route path="/instrumentos" element={<Instruments/>}/>
      <Route path="/config" element={<Settings/>}/><Route path="/callback" element={<Callback/>}/></Routes></main>
    <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-7 border-t border-line bg-ink/90 backdrop-blur md:hidden">
      {NAV.map(([to,l,i]) => <NavLink key={to} to={to} end={to==='/'} className={({isActive}) => `flex flex-col items-center py-2 text-[10px] ${isActive?'text-violet-300':'text-zinc-500'}`}><span className="text-lg leading-none">{i}</span>{l}</NavLink>)}
    </nav></div>)
}
