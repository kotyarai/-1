"use client";
import Link from 'next/link';
import type { CourseModule } from '@/data/modules';
interface ModuleCardProps { module: CourseModule; }
export default function ModuleCard({ module }: ModuleCardProps) {
  return <Link href={`/modules/${module.id}`} className="card group block">
    <div className="flex items-center justify-between gap-3"><span className="tag">{module.track}</span><span className="text-sm text-slate-500">{module.hours} ч.</span></div>
    <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-700">{module.title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-600">{module.shortDesc}</p>
    <div className="mt-5 flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{module.level}</span><span className="text-sm font-semibold text-indigo-700">Подробнее →</span></div>
  </Link>;
}
