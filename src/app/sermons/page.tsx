"use client";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";
import { sermons } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function SermonsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-[#EEF2FF] to-[#F0F7FF] overflow-hidden">
        <div className="blob w-72 h-72 bg-[#1E3A8A] -top-20 -right-20 opacity-20" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">God&apos;s Word</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-[#1E3A8A] mb-6">Sermons</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-slate-600 text-lg">
            Catch up on recent messages or explore our sermon archive. Each message is grounded in Scripture and designed to encourage you in your walk with God.
          </motion.p>
        </div>
      </section>

      {/* Sermons */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {sermons.map((s, i) => (
            <motion.div key={s.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <GlassCard>
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#FBBF24] flex items-center justify-center text-white text-2xl">
                    🎙️
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-[#1E3A8A] mb-1">{s.title}</h2>
                    <p className="text-sm text-slate-500 mb-2">{formatDate(s.date)} · {s.speaker}</p>
                    {s.description && <p className="text-slate-600 text-sm leading-relaxed mb-4">{s.description}</p>}
                    <div className="flex flex-wrap gap-3">
                      {s.videoUrl && (
                        <a href={s.videoUrl} target="_blank" rel="noopener noreferrer">
                          <GlowButton variant="primary">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                            Watch on Facebook
                          </GlowButton>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Facebook CTA */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-xl mx-auto text-center">
          <GlassCard className="text-center">
            <p className="text-2xl mb-3">📺</p>
            <h3 className="text-xl font-bold text-[#1E3A8A] mb-2">Watch Live on Facebook</h3>
            <p className="text-slate-600 mb-6 text-sm">Can&apos;t make it in person? Watch our services live on Facebook every Sunday at 10:00 AM.</p>
            <a href="https://www.facebook.com/mineralwellsumc" target="_blank" rel="noopener noreferrer">
              <GlowButton>Watch on Facebook</GlowButton>
            </a>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
