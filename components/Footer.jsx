"use client";
import { Mail, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo */}

          <div>
            <h2 className="text-3xl font-black text-slate-900">
              Nova<span className="text-indigo-600">.</span>
            </h2>

            <p className="mt-5 text-slate-600 leading-7">
              We create premium digital experiences, websites and brands that
              help businesses grow faster.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="font-semibold text-slate-900 mb-5">Quick Links</h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#top"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#portfolio"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Portfolio
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}

          <div>
            <h3 className="font-semibold text-slate-900 mb-5">Services</h3>

            <ul className="space-y-3">
              <li>UI / UX Design</li>

              <li>Web Development</li>

              <li>Brand Identity</li>

              <li>Digital Strategy</li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="font-semibold text-slate-900 mb-5">Let's Connect</h3>

            <a
              href="mailto:hello@nova.com"
              className="flex items-center gap-3 hover:text-indigo-600 transition-colors"
            >
              <Mail size={18} />
              hello@nova.com
            </a>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-600 hover:text-white transition"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-600 hover:text-white transition"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-indigo-600 hover:text-white transition"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Nova Studio. All rights reserved.
          </p>

          <a
            href="#top"
            className="group flex items-center gap-2 text-sm font-medium hover:text-indigo-600 transition"
          >
            Back to Top
            <ArrowUpRight
              size={16}
              className="group-hover:-translate-y-1 group-hover:translate-x-1 transition"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
