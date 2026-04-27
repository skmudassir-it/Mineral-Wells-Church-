"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";
import { ministries } from "@/data";

const ministryImages: Record<string, string> = {
  kids: "/images/kids-ministry.png",
  youth: "/images/youth-group.png",
  smallgroups: "/images/small-groups.png",
  worship: "/images/worship-team.png",
  missions: "/images/missions-trip.png",
  prayer: "/images/prayer-circle.png",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function MinistriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden min-h-[400px] flex items-center">
        <Image src="/images/outreach.png" alt="Mineral Wells Church Ministries" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/80 via-[#1E3A8A]/50 to-transparent" />
        <div className="max-w-3xl mx-auto text-center relative z-10 py-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">Get Involved</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-white mb-6">Our Ministries</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-white/85 text-lg">
            Whether you are brand new to faith or a lifelong believer, there is a place for you to grow, serve, and connect here at Mineral Wells Church.
          </motion.p>
        </div>
      </section>

      {/* Ministry Cards */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministries.map((m, i) => (
            <motion.div key={m.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <GlassCard className="h-full flex flex-col p-0 overflow-hidden">
                {ministryImages[m.id] && (
                  <div className="relative h-44 w-full rounded-t-2xl overflow-hidden">
                    <Image src={ministryImages[m.id]} alt={m.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-3xl">{m.icon}</span>
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-[#1E3A8A] mb-2">{m.name}</h2>
                <p className="text-slate-600 text-sm leading-relaxed flex-1">{m.description}</p>
                {m.meetingTimes && (
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[#FBBF24]">🕐</span>
                    <span className="text-xs text-slate-500">{m.meetingTimes}</span>
                  </div>
                )}
                {m.contactEmail && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[#FBBF24]">✉️</span>
                    <a href={`mailto:${m.contactEmail}`} className="text-xs text-[#1E3A8A] hover:underline">{m.contactEmail}</a>
                  </div>
                )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] relative overflow-hidden">
        <div className="blob w-48 h-48 bg-[#FBBF24] -bottom-10 right-10 opacity-30" />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-white mb-4">Ready to Get Involved?</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="text-white/80 mb-8">Reach out to us and we will help you find your place in our church family.</motion.p>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlowButton href="/contact" variant="secondary">Contact Us</GlowButton>
            <GlowButton href="/visit" variant="secondary">Plan Your Visit</GlowButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
