"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAppContext } from "@/components/context/AppContext";
import { ArrowRight, ArrowUpRight, Code2, GraduationCap, Laptop, Sparkles, Play, CheckCircle2, Quote } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaEnvelope } from "react-icons/fa";
import {
  SiWhatsapp,
  SiFacebook,
  SiInstagram,
  SiGmail,
} from "react-icons/si";

const heroImage = "https://res.cloudinary.com/dm4yt4r0k/image/upload/v1748761540/1699551909901_i9qlyo.png";
const highlights = [
  { icon: <Code2 size={21}/>, title: "Industry-relevant skills", text: "Learn the tools and technologies employers use." },
  { icon: <Laptop size={21}/>, title: "Hands-on projects", text: "Turn concepts into practical, portfolio-ready work." },
  { icon: <GraduationCap size={21}/>, title: "Career guidance", text: "Build confidence with structured learning support." },
];

export default function Home() {
  const { courses, testimonials, setIsScroll } = useAppContext();
  const [activeSocial, setActiveSocial] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScroll(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setIsScroll]);

  const featuredCourses = useMemo(() => courses.slice(0, 8), [courses]);
  const featuredTestimonials = useMemo(() => testimonials.slice(0, 3), [testimonials]);

  return (
    <main className="overflow-hidden pt-24 sm:pt-28">
      <section className="section-shell relative grid min-h-[620px] items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="relative z-10 animate-fade-up">
          <span className="section-kicker"><Sparkles size={14}/> Learn skills. Shape your future.</span>
          <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.04] tracking-[-.055em] text-slate-950 sm:text-6xl xl:text-[4.6rem]">
            Build skills for a <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">future that moves.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Learn programming, web development and essential digital skills through practical training designed to turn curiosity into capability.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/courses" className="primary-btn">Explore courses <ArrowRight size={18}/></Link>
            <Link href="/about-us" className="secondary-btn">Discover our story <ArrowUpRight size={17}/></Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-500"/> Practical learning</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-500"/> Guided projects</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-500"/> Career focused</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[590px] animate-fade-up [animation-delay:120ms]">
          <div className="absolute -right-5 -top-7 h-36 w-36 rounded-full border-[24px] border-emerald-200/60" />
          <div className="absolute -bottom-8 -left-7 h-40 w-40 rounded-full bg-violet-200/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(38,42,85,.18)]">
            <img src={heroImage} alt="Students exploring technology and programming" className="h-[330px] w-full rounded-[1.45rem] object-cover sm:h-[430px]" />
            <div className="absolute inset-x-7 bottom-7 flex items-center justify-between rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-xl">
              <div><p className="text-xs font-bold uppercase tracking-widest text-violet-600">Your next chapter</p><p className="mt-1 font-extrabold text-slate-900">Start learning today</p></div>
              <Link href="/courses" aria-label="Explore courses" className="grid h-12 w-12 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/30 hover:bg-violet-700"><Play size={19} fill="currentColor"/></Link>
            </div>
          </div>
          <div className="absolute -left-7 top-16 hidden rounded-2xl border border-white bg-white/90 p-4 shadow-xl backdrop-blur md:block" style={{animation:"float 5s ease-in-out infinite"}}>
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Code2 size={20}/></span><span><b className="block text-sm text-slate-900">Learn by doing</b><small className="text-slate-500">Create real projects</small></span></div>
          </div>
        </div>
      </section>

      <section className="section-shell -mt-1 grid gap-4 pb-20 md:grid-cols-3">
        {highlights.map((item, i) => <article key={item.title} className="card-modern flex gap-4 p-6 animate-fade-up" style={{animationDelay:`${i*100}ms`}}>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-50 text-violet-700">{item.icon}</span>
          <span><b className="block text-base text-slate-900">{item.title}</b><span className="mt-1 block text-sm leading-6 text-slate-500">{item.text}</span></span>
        </article>)}
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="section-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><span className="section-kicker">Find your direction</span><h2 className="section-title mt-4">Explore our courses</h2><p className="section-copy mt-3">Choose a learning path and take the next step toward your goals.</p></div>
            <Link href="/courses" className="secondary-btn w-fit">View all courses <ArrowUpRight size={17}/></Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course, i) => <Link href={`/courses/course-details/overview/${course.courseName}`} key={course._id || course.courseName || i} className="card-modern group overflow-hidden">
              <div className="overflow-hidden bg-slate-100"><img src={course.avatarImage} alt={course.courseName} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"/></div>
              <div className="flex items-center justify-between gap-3 p-5"><div><p className="text-xs font-bold uppercase tracking-wider text-violet-600">{course.category || "Course"}</p><h3 className="mt-1 text-lg font-extrabold text-slate-900">{course.courseName}</h3></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white"><ArrowUpRight size={18}/></span></div>
            </Link>)}
          </div>
          {featuredCourses.length === 0 && <p className="mt-8 rounded-2xl bg-slate-50 p-8 text-center text-slate-500">Courses will appear here soon.</p>}
        </div>
      </section>

      <section className="section-shell py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div><span className="section-kicker">Learning that goes further</span><h2 className="section-title mt-4">A practical approach to a changing world.</h2><p className="section-copy mt-4">From your first line of code to building real-world applications, our focus is on helping you learn with clarity, practice with purpose and grow with confidence.</p><Link href="/about-us" className="primary-btn mt-7">More about us <ArrowRight size={17}/></Link></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card-modern col-span-2 overflow-hidden p-2"><img src="https://res.cloudinary.com/dm4yt4r0k/image/upload/v1748763175/WhatsApp_Image_2025-05-14_at_5.16.23_PM_n0c7jw.jpg" alt="Students learning at Sky Software Solution" className="h-56 w-full rounded-2xl object-cover sm:h-72"/></div>
            <div className="card-modern p-5"><span className="text-3xl font-black text-violet-600">01</span><h3 className="mt-2 font-extrabold">Learn the fundamentals</h3><p className="mt-1 text-sm text-slate-500">Build a strong base.</p></div>
            <div className="card-modern bg-[#e9fbf4] p-5"><span className="text-3xl font-black text-emerald-600">02</span><h3 className="mt-2 font-extrabold text-slate-900">Create and practice</h3><p className="mt-1 text-sm text-slate-600">Apply what you learn.</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#171b32] py-20 text-white sm:py-24">
        <div className="section-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="section-kicker !border-white/10 !bg-white/10 !text-violet-200">Student voices</span><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Real stories. Real progress.</h2><p className="mt-3 max-w-xl text-slate-300">Hear from learners who have been part of the journey.</p></div><Link href="/testimonials" className="secondary-btn w-fit">Read all stories <ArrowUpRight size={17}/></Link></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredTestimonials.map((item, i) => <article key={item._id || item.name || i} className="rounded-3xl border border-white/10 bg-white/[.06] p-6 backdrop-blur transition hover:-translate-y-2 hover:bg-white/[.09]"><Quote size={25} className="text-violet-300"/><p className="mt-4 line-clamp-5 text-sm leading-7 text-slate-200">{item.message}</p><div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5"><img src={item.image} alt={item.name} className="h-11 w-11 rounded-full object-cover"/><div><b className="block text-sm">{item.name}</b><span className="text-xs text-slate-400">{item.Course}</span></div></div></article>)}
          </div>
          {featuredTestimonials.length === 0 && <p className="mt-8 text-slate-300">Student stories will appear here soon.</p>}
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-[#303b83] px-7 py-12 text-center text-white shadow-[0_25px_70px_rgba(79,70,229,.25)] sm:px-14 sm:py-16">
          <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10"/><div className="absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-emerald-300/20 blur-2xl"/>
          <div className="relative"><span className="text-xs font-extrabold uppercase tracking-[.2em] text-violet-200">Your future starts here</span><h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">Ready to turn your interest into a skill?</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">Explore our learning paths or send us an enquiry. We&apos;ll help you find a good place to begin.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/courses" className="rounded-xl bg-white px-6 py-3 font-extrabold !text-violet-700 !hover:bg-violet-50">Explore courses</Link><Link href="/about-us" className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">Know more</Link></div></div>
        </div>
      </section>
    <div
  className="fixed right-0 top-1/2 z-40 -translate-y-1/2"
  onMouseEnter={() => setActiveSocial(true)}
  onMouseLeave={() => setActiveSocial(false)}
>
  <div
    className={`flex flex-col gap-2 rounded-l-2xl border border-r-0 border-slate-200 bg-white/90 p-2 shadow-xl backdrop-blur transition-transform ${
      activeSocial ? "translate-x-0" : "translate-x-1"
    }`}
  >
   <Link href="https://wa.me/919575113506" target="_blank"
  className="grid h-10 w-10 place-items-center rounded-xl bg-white hover:scale-110 transition">
  <SiWhatsapp className="text-2xl text-[#25D366]" />
</Link>

<Link href="https://www.facebook.com/SkySoftwareSolution1" target="_blank"
  className="grid h-10 w-10 place-items-center rounded-xl bg-white hover:scale-110 transition">
  <SiFacebook className="text-2xl text-[#1877F2]" />
</Link>

<Link
  href="https://www.instagram.com/skysoftwaresolution"
  target="_blank"
  className="grid h-10 w-10 place-items-center rounded-xl bg-white transition hover:scale-110"
>
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
    alt="Instagram"
    className="h-7 w-7 object-contain"
  />
</Link>
<Link
  href="https://mail.google.com/mail/?view=cm&fs=1&to=skysoftware2020@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="grid h-10 w-10 place-items-center rounded-xl bg-white transition hover:scale-110"
>
  <img
    src="https://fonts.gstatic.com/s/i/productlogos/gmail_2020q4/v8/192px.svg"
    alt="Gmail"
    className="h-7 w-7"
  />
</Link>
  </div>
</div>
    </main>
  );
}
