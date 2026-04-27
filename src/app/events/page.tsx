"use client";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";
import { events } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-[#EEF2FF] to-[#F0F7FF] overflow-hidden">
        <div className="blob w-72 h-72 bg-[#FBBF24] -top-20 -right-20 opacity-20" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">What&apos;s Happening</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-[#1E3A8A] mb-6">Upcoming Events</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-slate-600 text-lg">
            Stay connected with the life of Mineral Wells Church. There is always something happening here for everyone.
          </motion.p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {events.length > 0 ? (
            events.map((ev, i) => (
              <motion.div key={ev.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlassCard>
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex flex-col items-center justify-center text-white">
                      <span className="text-sm font-bold uppercase">
                        {new Date(ev.date).toLocaleString("en-US", { month: "short" })}
                      </span>
                      <span className="text-3xl font-bold leading-none">
                        {new Date(ev.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-[#1E3A8A] mb-1">{ev.title}</h2>
                      <p className="text-sm text-slate-500 mb-3">
                        {formatDate(ev.date)}
                        {ev.time && <span> · {ev.time}</span>}
                        {ev.location && <span> · {ev.location}</span>}
                      </p>
                      <p className="text-slate-600 leading-relaxed">{ev.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))
          ) : (
            <GlassCard className="text-center py-12">
              <p className="text-4xl mb-4">📅</p>
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-2">No Upcoming Events</h3>
              <p className="text-slate-600 mb-6">Check back soon or follow us on Facebook for the latest updates.</p>
              <a href="https://www.facebook.com/mineralwellsumc" target="_blank" rel="noopener noreferrer">
                <GlowButton>Visit Our Facebook Page</GlowButton>
              </a>
            </GlassCard>
          )}
        </div>
      </section>

      {/* Facebook CTA */}
      <section className="py-12 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-slate-600 mb-4">Follow us on Facebook for the most up-to-date event announcements.</p>
          <a href="https://www.facebook.com/mineralwellsumc" target="_blank" rel="noopener noreferrer">
            <GlowButton>Follow on Facebook</GlowButton>
          </a>
        </div>
      </section>
    </>
  );
}
