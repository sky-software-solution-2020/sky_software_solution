
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";

const quickLinks = [
  ["Home", "/"],
  ["Courses", "/courses"],
  ["Resume Builder", "/create-resume"],
  ["Events", "/events"],
  ["About us", "/about-us"],
  ["Student stories", "/testimonials"],
];

const popular = [
  ["Java", "/courses/course-details/overview/java"],
  ["C++", "/courses/course-details/overview/c++"],
  ["Web Development", "/courses/course-details/overview/web development"],
  ["Basic Computer", "/courses/course-details/overview/basic computer"],
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#171b32] text-white">
      <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="section-shell relative grid gap-12 py-14 md:grid-cols-2 xl:grid-cols-[1.25fr_.8fr_.8fr_1.2fr]">

        {/* Brand Section */}
        <div>
          <Link href="/" className="mb-5 flex items-center gap-3">
            <img
              src="https://res.cloudinary.com/dhelke9k1/image/upload/v1745390515/Screenshot_2022-06-20_100555_1_unxj7n.png"
              alt="Sky Software Solution"
              className="h-12 w-12 rounded-xl bg-white object-contain p-1"
            />

            <span>
              <b className="block text-lg">Sky Software</b>
              <span className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">
                Solution
              </span>
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-7 text-slate-300">
            Practical technology education, career-focused training and digital
            solutions designed to move your ideas forward.
          </p>

          {/* Social Media Icons */}
          <div className="mt-6 flex gap-3">
            <Link
              aria-label="WhatsApp"
              href="https://wa.me/919575113506"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#25D366]"
            >
              <FaWhatsapp size={21} />
            </Link>

            <Link
              aria-label="Facebook"
              href="https://www.facebook.com/SkySoftwareSolution1"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1877F2]"
            >
              <FaFacebookF size={19} />
            </Link>

            <Link
              aria-label="Instagram"
              href="https://www.instagram.com/skysoftwaresolution"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400"
            >
              <FaInstagram size={21} />
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[.16em] text-violet-300">
            Explore
          </h3>

          <ul className="space-y-3">
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Courses */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[.16em] text-violet-300">
            Popular courses
          </h3>

          <ul className="space-y-3">
            {popular.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[.16em] text-violet-300">
            Get in touch
          </h3>

          <div className="space-y-4 text-sm text-slate-300">
            <p className="flex gap-3">
              <MapPin className="mt-1 shrink-0 text-violet-300" size={18} />
              Office No. 25, 3rd Floor, Jaroli Trade Center, Neemuch, Madhya
              Pradesh 458441
            </p>

            <p className="flex gap-3">
              <Phone className="shrink-0 text-violet-300" size={18} />
              <span>
                <Link href="tel:919691113506">+91 96911 13506</Link>
                <br />
                <Link href="tel:919575113506">+91 95751 13506</Link>
              </span>
            </p>

            <p className="flex gap-3">
              <Mail className="shrink-0 text-violet-300" size={18} />
              <Link href="mailto:skysoftware2020@gmail.com">
                skysoftware2020@gmail.com
              </Link>
            </p>
          </div>

          <Link
            href="/about-us"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet-300 transition-colors hover:text-white"
          >
            Find out more <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Sky Software Solution. All rights
            reserved.
          </span>

          <span>Learn. Build. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
