import { useState } from 'react'
import { Page, Card, Btn } from '../components/ui'
import { disconnect, isConnected, redirectUri, spotifyConfigured } from '../features/spotify/spotify'
export default function Settings() {
  const [c,setC] = useState(isConnected())
  return (<Page title="Ajustes">
    <Card><h2 className="font-medium">Spotify</h2>
      <p className="mt-1 text-sm text-zinc-400">Client ID: {spotifyConfigured ? 'configurado' : 'não configurado'} · Conta: {c ? 'conectada' : 'desconectada'}</p>
      <p className="mt-2 text-sm text-zinc-400">Redirect URI para cadastrar no Spotify Dashboard:</p><code className="text-sm text-violet-300">{redirectUri()}</code>
      <div className="mt-3"><Btn disabled={!c} onClick={()=>{disconnect();setC(false)}}>Desconectar</Btn></div></Card></Page>)
}
