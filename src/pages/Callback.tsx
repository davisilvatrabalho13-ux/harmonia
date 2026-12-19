import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { finishLogin } from '../features/spotify/spotify'
export default function Callback() {
  const nav = useNavigate(); const [err,setErr] = useState('')
  useEffect(() => { const p = new URLSearchParams(location.search); const code = p.get('code')
    if (!code) { setErr(p.get('error') ?? 'Código ausente'); return }
    finishLogin(code).then(() => nav('/identificar', { replace:true })).catch(e => setErr(e.message)) }, [nav])
  return <p className="p-8 text-sm">{err || 'Conectando ao Spotify…'}</p>
}
