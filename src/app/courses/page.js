"use client";

import { useAppContext } from "@/components/context/AppContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default function Courses() {
  const { courses } = useAppContext();
  const router = useRouter();
  const [loader, setLoader] = useState(true);
  const category = [...new Set(courses.map((course) => course.category).filter(Boolean))];

  useEffect(() => { const timer = setTimeout(() => setLoader(false), 450); return () => clearTimeout(timer); }, []);

  return loader ? <div className="flex min-h-[70vh] items-center justify-center"><div className="spinner"/></div> : (
    <main className="min-h-screen pt-28">
      <section className="section-shell py-12">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#24234c] via-[#403b91] to-[#625bff] px-7 py-12 text-white sm:px-12 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-widest text-violet-100"><BookOpen size={14}/> Learning catalogue</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">Find the skill you want to build.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">Explore practical courses across programming, development and essential computer skills.</p>
        </div>
        <div className="mt-12 space-y-14">
          {category.map((cat) => <section key={cat}><div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-4"><div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-violet-600">Explore category</p><h2 className="mt-2 text-2xl font-black capitalize text-slate-900 sm:text-3xl">{cat}</h2></div><span className="text-sm font-semibold text-slate-400">{courses.filter((c)=>c.category===cat).length} courses</span></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{courses.filter((course)=>course.category===cat).map((course,idx)=><button key={course._id || course.courseName || idx} onClick={()=>router.push(`/courses/course-details/overview/${course.courseName}`)} className="card-modern group overflow-hidden text-left"><div className="overflow-hidden bg-slate-100"><img src={course.avatarImage} alt={course.courseName} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"/></div><div className="flex items-center justify-between gap-3 p-5"><span><span className="text-xs font-bold uppercase tracking-wider text-violet-600">{course.category}</span><span className="mt-1 block text-lg font-extrabold text-slate-900">{course.courseName}</span></span><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700 group-hover:bg-violet-600 group-hover:text-white"><ArrowUpRight size={18}/></span></div></button>)}</div></section>)}
          {courses.length===0 && <p className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">Courses are being updated. Please check back soon.</p>}
        </div>
      </section>
    </main>
  );
}
