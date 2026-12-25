import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COURSE_MODULES } from '@/data/modules';
export function generateStaticParams(){return COURSE_MODULES.map(m=>({id:String(m.id)}));}
export default async function ModuleDetails({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 const module=COURSE_MODULES.find(m=>m.id===Number(id));
 if(!module || !Number.isInteger(Number(id))) notFound();
 return <article className="mx-auto max-w-3xl"><Link href="/" className="text-sm font-semibold text-indigo-700 hover:underline">← Назад к каталогу</Link><div className="panel mt-6"><div className="flex flex-wrap items-center justify-between gap-3"><span className="tag">{module.track}</span><span className="text-sm text-slate-500">{module.hours} академ. ч.</span></div><h1 className="mt-5 text-3xl font-extrabold">{module.title}</h1><p className="mt-2 font-medium text-slate-500">Уровень: {module.level}</p><p className="mt-6 leading-7 text-slate-700">{module.fullDesc}</p><h2 className="mt-8 text-xl font-bold">Темы модуля</h2><ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">{module.topics.map(topic=><li key={topic}>{topic}</li>)}</ul></div></article>;
}
