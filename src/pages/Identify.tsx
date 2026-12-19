import { Page, Card, Btn } from '../components/ui'
import { isConnected, login, spotifyConfigured, useNowPlaying } from '../features/spotify/spotify'
import { Link } from 'react-router-dom'
export default function Identify() {
  const { track, error } = useNowPlaying()
  if (!spotifyConfigured) return <Page title="Identificar música"><Card><p className="text-sm text-zinc-300">Defina <code>VITE_SPOTIFY_CLIENT_ID</code> em <code>.env.local</code>. Veja <Link className="text-violet-300 underline" to="/config">Ajustes</Link>.</p></Card></Page>
  if (!isConnected()) return <Page title="Identificar música" sub="Conecte o Spotify para ver a faixa em reprodução."><Btn onClick={login}>Conectar Spotify</Btn></Page>
  return (<Page title="Tocando agora" sub="Atualiza a cada 5 segundos.">
    {error && <p className="text-sm text-red-300">{error}</p>}
    {track ? <Card><div className="flex gap-4"><img src={track.album.images[0]?.url} alt="Capa" className="h-24 w-24 rounded-xl"/><div><h2 className="text-lg font-semibold">{track.name}</h2><p className="text-zinc-300">{track.artists.map(a=>a.name).join(', ')}</p><p className="text-sm text-zinc-500">{track.album.name}</p><a className="mt-2 inline-block text-sm text-violet-300 underline" href={track.external_urls.spotify} target="_blank" rel="noreferrer">Abrir no Spotify</a></div></div></Card>
      : <Card><p className="text-sm text-zinc-400">Nada tocando no momento.</p></Card>}</Page>)
}
