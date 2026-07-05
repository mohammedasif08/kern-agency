"use client";

import { useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!values.email.trim()) {
      nextErrors.email = "Enter your email.";
    } else if (!emailPattern.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.message.trim()) nextErrors.message = "Tell us a bit about your project.";
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // No backend wired up for this task — simulate a successful send.
      setSubmitted(true);
      setValues({ name: "", email: "", message: "" });
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-ink/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
        <div>
          <p className="font-body text-sm tracking-widest uppercase text-slate mb-4">
            Get in touch
          </p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tightest mb-6">
            Tell us about
            <br />
            your project
          </h2>
          <p className="text-ink/65 font-body text-sm leading-relaxed max-w-sm">
            Share a few details and we&apos;ll get back to you within two
            working days with next steps and a rough scope.
          </p>
        </div>

        <div>
          {submitted ? (
            <div
              role="status"
              className="rounded-2xl border border-cobalt/30 bg-cobalt/5 p-8"
            >
              <p className="font-display text-xl mb-2">Message sent</p>
              <p className="text-ink/65 font-body text-sm">
                Thanks for reaching out — we&apos;ll be in touch shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-medium underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-cobalt py-2.5 outline-none transition-colors"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-xs text-red-600 mt-1.5">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-cobalt py-2.5 outline-none transition-colors"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-red-600 mt-1.5">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-cobalt py-2.5 outline-none transition-colors resize-none"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-red-600 mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="bg-ink text-paper font-body text-sm font-medium px-7 py-3.5 rounded-full hover:bg-cobalt transition-colors"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
