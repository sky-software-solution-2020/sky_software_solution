"use client";

import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "../ui/sheet";

const links = [
  ["Home", "/"], ["Courses", "/courses"], ["Resume Builder", "/create-resume"],
  ["Events", "/events"], ["Quiz", "/quiz-test"], ["About", "/about-us"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", mobileNumber: "", message: "" });

  const handleChange = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/v1/form-submit", { form }, {
        headers: { "Content-Type": "application/json" },
      });
      if (response.status === 200) {
        await Swal.fire({ title: "Thank you!", text: "Your enquiry has been submitted successfully.", icon: "success", confirmButtonColor: "#635bff" });
        setForm({ name: "", email: "", mobileNumber: "", message: "" });
      }
    } catch (error) {
      Swal.fire({ title: "Unable to submit", text: error?.response?.data?.message || "Please try again in a moment.", icon: "error", confirmButtonColor: "#635bff" });
    }
  };

  const EnquiryForm = () => (
    <form className="flex flex-col gap-4 mt-5" onSubmit={handleSubmit}>
      {[["name","Name","text"],["email","Email","email"],["mobileNumber","Mobile number","tel"]].map(([name,label,type]) => (
        <label key={name} className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          {label}
          <input type={type} name={name} value={form[name]} onChange={handleChange} required
            maxLength={name === "mobileNumber" ? 10 : undefined}
            minLength={name === "mobileNumber" ? 10 : undefined}
            placeholder={`Enter your ${label.toLowerCase()}`} className="w-full px-4 py-3" />
        </label>
      ))}
      <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
        Message
        <textarea name="message" value={form.message} onChange={handleChange} required rows={4}
          placeholder="Tell us what you're looking for..." className="w-full px-4 py-3 resize-none" />
      </label>
      <button type="submit" className="primary-btn w-full">Send enquiry <ArrowUpRight size={17} /></button>
    </form>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/85 px-4 sm:px-6 py-3 shadow-[0_8px_35px_rgba(28,39,71,.09)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <img src="https://res.cloudinary.com/dhelke9k1/image/upload/v1745390515/Screenshot_2022-06-20_100555_1_unxj7n.png" alt="Sky Software Solution" className="h-10 w-10 rounded-xl object-contain" />
          <span className="leading-tight">
            <span className="block text-[15px] sm:text-base font-extrabold tracking-tight text-slate-900">Sky Software</span>
            <span className="block text-[11px] font-semibold tracking-[.16em] uppercase text-violet-600">Solution</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-xl px-3 py-2 text-[13px] font-bold text-slate-600 hover:bg-violet-50 hover:text-violet-700">{label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger className="primary-btn !py-2.5 !px-4 text-sm">Enquire <ArrowUpRight size={15} /></SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-2xl font-extrabold text-slate-900">Let&apos;s talk</SheetTitle>
                <p className="text-sm text-slate-500">Share your details and our team will get in touch.</p>
                <EnquiryForm />
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white bg-white/95 p-3 shadow-xl backdrop-blur-xl lg:hidden animate-fade-up">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 font-bold text-slate-700 hover:bg-violet-50 hover:text-violet-700">
              {label}<ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
