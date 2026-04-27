"use client";
import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const reasons = ["General Inquiry", "Prayer Request", "Plan a Visit", "Volunteer", "Ministries", "Other"];

type FormState = { name: string; email: string; phone: string; reason: string; message: string };
type Status = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", reason: "General Inquiry", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [responseMsg, setResponseMsg] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setResponseMsg(data.message);
        setForm({ name: "", email: "", phone: "", reason: "General Inquiry", message: "" });
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setResponseMsg("Network error. Please try again.");
    }
  }

  const inputClass = "w-full rounded-xl border border-white/40 bg-white/70 px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/40 transition";

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-[#EEF2FF] to-[#F0F7FF] overflow-hidden">
        <div className="blob w-72 h-72 bg-[#1E3A8A] -top-20 -right-20 opacity-20" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">We&apos;d Love to Hear From You</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-[#1E3A8A] mb-6">Contact Us</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-slate-600 text-lg">
            Have a question, prayer request, or just want to say hello? We are here for you.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-2 space-y-4">
            <SectionHeader title="Get in Touch" centered={false} />
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] mb-3">📍 Address</h3>
              <address className="not-italic text-slate-600 text-sm leading-relaxed">
                5400 Center Hill Rd.<br />
                Olive Branch, MS 38654
              </address>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] mb-3">📞 Phone</h3>
              <a href="tel:6628952208" className="text-slate-600 text-sm hover:text-[#1E3A8A] transition-colors">(662) 895-2208</a>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] mb-3">✉️ Email</h3>
              <a href="mailto:info@mineralwellschurch.org" className="text-slate-600 text-sm hover:text-[#1E3A8A] transition-colors break-all">info@mineralwellschurch.org</a>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] mb-3">🕐 Office Hours</h3>
              <div className="text-slate-600 text-sm space-y-1">
                <div className="flex justify-between"><span>Monday – Friday</span><span>9 AM – 4 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>9 AM – 12 PM</span></div>
              </div>
            </GlassCard>
            <a href="https://www.facebook.com/mineralwellsumc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#1E3A8A] hover:text-[#FBBF24] transition-colors font-medium text-sm mt-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.024 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796v8.437C19.612 23.093 24 18.097 24 12.073z" />
              </svg>
              Follow us on Facebook
            </a>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="lg:col-span-3">
            <GlassCard>
              <h2 className="text-xl font-bold text-[#1E3A8A] mb-6">Send a Message</h2>
              {status === "success" ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">✅</div>
                  <p className="text-[#1E3A8A] font-semibold text-lg mb-2">Message Sent!</p>
                  <p className="text-slate-600 text-sm">{responseMsg}</p>
                  <button onClick={() => setStatus("idle")} className="mt-6 text-sm text-[#1E3A8A] hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5" htmlFor="name">Name *</label>
                      <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5" htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5" htmlFor="phone">Phone (optional)</label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="(662) 555-0000" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5" htmlFor="reason">Reason</label>
                      <select id="reason" name="reason" value={form.reason} onChange={handleChange} className={inputClass}>
                        {reasons.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5" htmlFor="message">Message *</label>
                    <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required placeholder="How can we help you?" className={`${inputClass} resize-none`} />
                  </div>
                  {status === "error" && (
                    <p className="text-red-500 text-sm">{responseMsg}</p>
                  )}
                  <GlowButton type="submit" disabled={status === "loading"}>
                    {status === "loading" ? "Sending…" : "Send Message"}
                  </GlowButton>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-white/30">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271!2d-89.8287!3d34.9516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f89b1a5f3b123%3A0xabcdef1234567890!2s5400+Center+Hill+Rd%2C+Olive+Branch%2C+MS+38654!5e0!3m2!1sen!2sus!4v1714000000000"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mineral Wells Church Map"
          />
        </div>
      </section>
    </>
  );
}
