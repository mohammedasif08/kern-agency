"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden min-h-screen flex items-center pt-24 bg-white"
    >
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-indigo-50 via-white to-cyan-50" />
      <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-indigo-400/20 blur-[140px] -z-10" />
      <div className="absolute -bottom-40 -left-32 w-[450px] h-[450px] rounded-full bg-sky-300/20 blur-[130px] -z-10" />

      <div
        className="absolute inset-0 -z-30 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(to right, #6366f1 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-white shadow-lg border border-slate-200 px-5 py-2">
              <div className="text-yellow-400">★★★★★</div>
              <span className="text-sm font-medium text-slate-700">
                Trusted by 50+ Companies
              </span>
            </div>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">
              We Build
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500">
                Digital
              </span>
              Experiences
              <span className="block">That Inspire.</span>
            </h1>

            <p className="mt-6 text-indigo-600 font-semibold uppercase tracking-[0.3em] text-xs">
              Modern Design • Strategy • Development
            </p>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              We design beautiful brands, modern websites and powerful digital
              experiences that help startups and businesses grow faster.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-8 py-4 text-white font-semibold transition-all duration-300 hover:bg-indigo-600 hover:-translate-y-1 hover:scale-105"
              >
                Start Project
                <ArrowRight size={18} />
              </a>

              <a
                href="#portfolio"
                className="rounded-full border border-slate-300 px-8 py-4 font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-500 hover:text-indigo-600"
              >
                View Portfolio
              </a>
            </div>

            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                ["250+", "Projects"],
                ["120+", "Clients"],
                ["8+", "Years"],
                ["99.8%", "Success"],
              ].map(([v, l]) => (
                <div key={l}>
                  <h3 className="text-3xl font-bold">{v}</h3>
                  <p className="text-slate-500 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative hidden lg:flex justify-center items-center">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="absolute w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[130px]"
            />
            <div className="relative w-[520px] rounded-[32px] bg-white shadow-[0_40px_80px_rgba(0,0,0,0.12)] border border-slate-200 overflow-hidden">
              <div className="flex gap-2 p-5 border-b">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="p-8 space-y-6">
                <div className="h-6 w-44 rounded-full bg-indigo-600" />
                <div className="grid grid-cols-2 gap-5">
                  <div className="rounded-2xl h-36 bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">
                    UI Design
                  </div>
                  <div className="rounded-2xl h-36 bg-cyan-50 flex items-center justify-center font-bold text-cyan-700">
                    Branding
                  </div>
                </div>
                <div className="rounded-2xl h-28 bg-slate-100" />
              </div>
            </div>
          </div>
        </div>

        <motion.a
          href="#services"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center text-slate-500"
        >
          <span className="text-sm mb-2 tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.a>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
