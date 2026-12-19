import type { ReactNode } from 'react'
export const Page = ({ title, sub, children }: { title:string; sub?:string; children:ReactNode }) => (
  <section className="fade space-y-5"><header><h1 className="text-2xl font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-1 text-sm text-zinc-400">{sub}</p>}</header>{children}</section>)
export const Card = ({ children }: { children:ReactNode }) => <div className="rounded-2xl border border-line bg-panel/80 p-5">{children}</div>
export const Btn = (p: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...p} className={`rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white transition hover:brightness-110 disabled:opacity-40 ${p.className ?? ''}`} />
