import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
export const metadata: Metadata = { title:'Каталог модулей', description:'Каталог учебных модулей' };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ru"><body className="min-h-screen flex flex-col">
  <header className="border-b border-slate-200 bg-white"><div className="container-page flex min-h-16 items-center justify-between gap-4"><Link href="/" className="text-lg font-extrabold tracking-tight text-slate-900">Каталог модулей</Link><nav className="flex gap-5 text-sm font-semibold text-slate-600"><Link className="hover:text-indigo-700" href="/">Главная</Link><Link className="hover:text-indigo-700" href="/about">О проекте</Link></nav></div></header>
  <main className="container-page w-full flex-1 py-10">{children}</main>
  <footer className="mt-12 border-t border-slate-200 bg-white py-5"><div className="container-page text-center text-sm text-slate-500">Говорин Никита Юрьевич · группа 23-06 · поток 09:00</div></footer>
 </body></html>;
}
