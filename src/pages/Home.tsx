import { Link } from 'react-router-dom'
import { Page, Card } from '../components/ui'
const items = [['/identificar','Identificar música','Mostra a faixa tocando no Spotify.'],['/pesquisar','Pesquisar','Busca faixas no catálogo do Spotify.'],['/cifras','Cifras e transposição','Notas dos acordes e transposição de progressões.'],['/studio','HARMONIA Studio','Notas ao vivo pelo microfone, com confiança.'],['/instrumentos','Instrumentos','Violão, guitarra, ukulele, baixo e teclado.']]
export default function Home() {
  return (<Page title="Entenda a música que você ouve e toca." sub="Reconhecimento e análise musical, direto no navegador.">
    <div className="grid gap-3 sm:grid-cols-2">{items.map(([to,t,d]) => <Link key={to} to={to}><Card><h2 className="font-medium text-violet-200">{t}</h2><p className="mt-1 text-sm text-zinc-400">{d}</p></Card></Link>)}</div></Page>)
}
