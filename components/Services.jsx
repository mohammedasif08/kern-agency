"use client";
import { motion } from "framer-motion";
import {
  Palette,
  Code2,
  MonitorSmartphone,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Create memorable brands with modern visual identity systems, logos and brand strategy.",
    tags: ["Branding", "Strategy", "Identity"],
  },
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Fast, responsive and scalable websites built with modern technologies like Next.js.",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    icon: MonitorSmartphone,
    title: "UI / UX Design",
    description:
      "Design intuitive user experiences that are clean, accessible and conversion focused.",
    tags: ["Figma", "Prototype", "Research"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Grow your online presence through SEO, content strategy and digital campaigns.",
    tags: ["SEO", "Ads", "Analytics"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="uppercase tracking-[0.3em] text-indigo-600 text-sm font-semibold">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Services That Help Brands Grow
          </h2>

          <p className="mt-6 text-slate-600 leading-8">
            From strategy and branding to development and marketing, we create
            digital experiences that make businesses stand out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <Icon size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="mt-8 inline-flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowUpRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
