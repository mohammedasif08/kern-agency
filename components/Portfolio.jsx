"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Train Booking System",
    category: "Full Stack Web App",
    image: "/projects/train-booking.png",
    tech: ["Next.js", "Tailwind", "Django"],
  },
  {
    title: "AI Resume Analyzer",
    category: "AI Application",
    image: "/projects/resume-analyzer.png",
    tech: ["React", "Python", "OpenAI"],
  },
  {
    title: "Developer Portfolio",
    category: "Portfolio",
    image: "/projects/portfolio.png",
    tech: ["Next.js", "Framer Motion"],
  },
  {
    title: "ERP Dashboard",
    category: "Dashboard",
    image: "/projects/erp-dashboard.png",
    tech: ["React", "Charts"],
  },
  {
    title: "Restaurant Website",
    category: "UI/UX",
    image: "/projects/restaurant.png",
    tech: ["Next.js", "Tailwind"],
  },
  {
    title: "Travel Landing Page",
    category: "Landing Page",
    image: "/projects/travel.png",
    tech: ["React", "GSAP"],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="uppercase tracking-[0.3em] text-indigo-600 text-sm font-semibold">
            Featured Projects
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Work that delivers results.
          </h2>
          <p className="mt-5 text-slate-600">
            A selection of modern web experiences crafted with performance,
            usability and beautiful design in mind.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition text-white font-semibold flex items-center gap-2">
                    View Project <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-indigo-600 text-sm font-medium">
                  {project.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600 hover:gap-3 transition-all">
                  View Details
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
