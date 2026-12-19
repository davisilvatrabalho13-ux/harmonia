import { useEffect, useState } from 'react'
const CID = import.meta.env.VITE_SPOTIFY_CLIENT_ID as string | undefined
export const spotifyConfigured = !!CID
export const redirectUri = () => `${location.origin}/callback`
const KEY = 'harmonia.spotify'
type Tok = { access:string; refresh:string; exp:number }
const b64 = (b:ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
const load = (): Tok | null => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch { return null } }
export const isConnected = () => !!load()
export const disconnect = () => localStorage.removeItem(KEY)

export async function login() {
  const v = b64(crypto.getRandomValues(new Uint8Array(32)).buffer)
  const c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))
  sessionStorage.setItem('harmonia.pkce', v)
  location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
    client_id: CID!, response_type:'code', redirect_uri: redirectUri(),
    scope:'user-read-currently-playing user-read-playback-state', code_challenge_method:'S256', code_challenge:c })
}
async function tokenRequest(body: Record<string,string>) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method:'POST',
    headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams({ client_id:CID!, ...body }) })
  if (!r.ok) throw new Error('Falha na autenticação com o Spotify')
  const j = await r.json()
  localStorage.setItem(KEY, JSON.stringify({ access:j.access_token, refresh:j.refresh_token ?? load()?.refresh, exp:Date.now()+j.expires_in*1000-30000 }))
}
export async function finishLogin(code:string) {
  await tokenRequest({ grant_type:'authorization_code', code, redirect_uri:redirectUri(), code_verifier:sessionStorage.getItem('harmonia.pkce') ?? '' })
}
async function accessToken() {
  const t = load(); if (!t) throw new Error('Não conectado')
  if (t.exp < Date.now()) await tokenRequest({ grant_type:'refresh_token', refresh_token:t.refresh })
  return load()!.access
}
export async function spotifyGet(path:string) {
  const r = await fetch('https://api.spotify.com/v1' + path, { headers:{ Authorization:'Bearer ' + await accessToken() } })
  if (r.status === 204) return null
  if (!r.ok) throw new Error(`Spotify respondeu ${r.status}`)
  return r.json()
}
export type Track = { id:string; name:string; artists:{name:string}[]; album:{name:string; images:{url:string}[]}; external_urls:{spotify:string} }
export const searchTracks = async (q:string): Promise<Track[]> => (await spotifyGet(`/search?type=track&limit=10&q=${encodeURIComponent(q)}`)).tracks.items
export function useNowPlaying() {
  const [track,setTrack] = useState<Track|null>(null); const [error,setError] = useState('')
  useEffect(() => {
    if (!isConnected()) return
    let alive = true
    const tick = async () => { try { const j = await spotifyGet('/me/player/currently-playing'); if (alive) { setTrack(j?.item ?? null); setError('') } }
      catch (e) { if (alive) setError((e as Error).message) } }
    tick(); const id = setInterval(tick, 5000); return () => { alive = false; clearInterval(id) }
  }, [])
  return { track, error }
}
