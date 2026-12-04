"use client";

import { useAppContext } from "@/components/context/AppContext";
import { useState } from "react";
import { ChevronDown, ChevronUp, Quote } from "lucide-react";

export default function Testimonials() {
  const [textExpand, setTextExpand] = useState("");
  const { testimonials } = useAppContext();
  return (
    <main className="min-h-screen pt-28">
      <section className="section-shell py-12">
        <div className="text-center"><span className="section-kicker">Learner experiences</span><h1 className="section-title mt-4">Messages from our students</h1><p className="section-copy mx-auto mt-3">A few words from people who have learned and grown with us.</p></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((card,index)=><article key={card._id || card.name || index} className="card-modern flex flex-col p-6">
            <Quote className="text-violet-500" size={27}/>
            <p className={`mt-4 text-sm leading-7 text-slate-600 ${textExpand===index ? "" : "line-clamp-5"}`}>{card.message}</p>
            <button onClick={()=>setTextExpand(textExpand===index ? "" : index)} className="mt-3 flex items-center gap-2 self-start text-xs font-extrabold text-violet-700">{textExpand===index ? <>Show less <ChevronUp size={15}/></> : <>Read more <ChevronDown size={15}/></>}</button>
            <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5"><img src={card.image} alt={card.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-violet-100"/><div><h2 className="font-extrabold text-slate-900">{card.name}</h2><p className="text-xs font-semibold text-slate-500">{card.Course}</p></div></div>
          </article>)}
        </div>
        {testimonials.length===0 && <p className="mt-10 text-center text-slate-500">Student stories will appear here soon.</p>}
      </section>
    </main>
  );
}
