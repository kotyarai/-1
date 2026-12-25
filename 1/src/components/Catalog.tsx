"use client";
import { useMemo, useState } from 'react';
import { COURSE_MODULES, type ModuleTrack } from '@/data/modules';
import ModuleCard from './ModuleCard';
const tracks: Array<'Все' | ModuleTrack> = ['Все','Frontend','Backend','Инструменты'];
export default function Catalog() {
  const [query,setQuery] = useState('');
  const [track,setTrack] = useState<'Все' | ModuleTrack>('Все');
  const [sort,setSort] = useState<'asc'|'desc'>('asc');
  const filtered = useMemo(() => COURSE_MODULES
    .filter(m => m.title.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru')))
    .filter(m => track === 'Все' || m.track === track)
    .sort((a,b) => sort === 'asc' ? a.hours-b.hours : b.hours-a.hours),[query,track,sort]);
  return <section>
    <div className="panel mb-7 grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
      <label className="field-label">Поиск по названию<input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Например, TypeScript" /></label>
      <label className="field-label">Направление<select className="field" value={track} onChange={e=>setTrack(e.target.value as 'Все'|ModuleTrack)}>{tracks.map(t=><option key={t}>{t}</option>)}</select></label>
      <label className="field-label">Сортировка по часам<select className="field" value={sort} onChange={e=>setSort(e.target.value as 'asc'|'desc')}><option value="asc">Сначала меньше часов</option><option value="desc">Сначала больше часов</option></select></label>
    </div>
    <p className="mb-4 text-sm text-slate-500">Найдено модулей: {filtered.length}</p>
    {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(m=><ModuleCard key={m.id} module={m}/>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-lg font-semibold text-slate-600">Модули не найдены</div>}
  </section>;
}
