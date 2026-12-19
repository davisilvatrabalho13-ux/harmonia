import { useState } from 'react'
import { Page, Card, Btn } from '../components/ui'
import { isConnected, login, searchTracks, spotifyConfigured, type Track } from '../features/spotify/spotify'
export default function Search() {
  const [q,setQ] = useState(''); const [res,setRes] = useState<Track[]>([]); const [err,setErr] = useState(''); const [busy,setBusy] = useState(false)
  const go = async () => { if (!q.trim()) return; setBusy(true); setErr(''); try { setRes(await searchTracks(q)) } catch (e) { setErr((e as Error).message) } setBusy(false) }
  if (!spotifyConfigured || !isConnected()) return <Page title="Pesquisar" sub="A busca usa o catálogo do Spotify e exige conexão."><Btn disabled={!spotifyConfigured} onClick={login}>{spotifyConfigured ? 'Conectar Spotify' : 'Configure o Client ID em Ajustes'}</Btn></Page>
  return (<Page title="Pesquisar músicas">
    <div className="flex gap-2"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&go()} placeholder="Título ou artista" className="flex-1 rounded-xl border border-line bg-panel px-3 py-2 text-sm"/><Btn onClick={go} disabled={busy}>Buscar</Btn></div>
    {err && <p className="text-sm text-red-300">{err}</p>}
    <div className="space-y-2">{res.map(t => <Card key={t.id}><a href={t.external_urls.spotify} target="_blank" rel="noreferrer" className="flex items-center gap-3"><img src={t.album.images.at(-1)?.url} alt="" className="h-12 w-12 rounded-lg"/><div><div className="font-medium">{t.name}</div><div className="text-sm text-zinc-400">{t.artists.map(a=>a.name).join(', ')} · {t.album.name}</div></div></a></Card>)}</div></Page>)
}
