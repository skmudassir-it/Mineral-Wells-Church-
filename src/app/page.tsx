"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import GlassCard from "@/components/GlassCard";
import GlowButton from "@/components/GlowButton";
import SectionHeader from "@/components/SectionHeader";
import Carousel from "@/components/Carousel";
import { testimonials, ministries, events } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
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

export default function HomePage() {
  return (
    <>
      {/* ─── 1. Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/hero-worship.png"
          alt="Sunday worship at Mineral Wells Church"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/70 via-[#1E3A8A]/40 to-[#FBBF24]/20" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white/15 backdrop-blur-lg border border-white/30 p-8 sm:p-12 rounded-3xl shadow-2xl"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#FBBF24] font-semibold text-sm uppercase tracking-widest mb-4"
            >
              Olive Branch, Mississippi
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-lg"
            >
              Welcome to <br />
              <span className="bg-gradient-to-r from-white to-[#FBBF24] bg-clip-text text-transparent">
                Mineral Wells Church
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/90 text-lg sm:text-xl mb-8"
            >
              A Christ-centered community where you can belong, grow, and serve.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <GlowButton href="/visit" variant="primary">
                Plan Your Visit
              </GlowButton>
              <GlowButton href="https://www.facebook.com/mineralwellsumc" variant="secondary">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.024 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796v8.437C19.612 23.093 24 18.097 24 12.073z" />
                </svg>
                Connect on Facebook
              </GlowButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#1E3A8A]/50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ─── 2. Quick Info Strip ──────────────────────────────────── */}
      <section className="py-8 bg-[#1E3A8A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: "🕐", label: "Sunday Worship", value: "10:00 AM" },
            { icon: "📍", label: "Location", value: "5400 Center Hill Rd., Olive Branch, MS 38654" },
            {
              icon: "🗺️",
              label: "Get Directions",
              value: (
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=5400+Center+Hill+Rd+Olive+Branch+MS+38654"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FBBF24] underline hover:text-white transition-colors"
                >
                  Open in Google Maps →
                </a>
              ),
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-start gap-3 text-white"
            >
              <span className="text-2xl mt-0.5">{item.icon}</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/60 mb-1">{item.label}</p>
                <p className="text-sm font-medium">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── 3. About Preview ────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <GlassCard className="text-center">
              <SectionHeader
                title="Who We Are"
                subtitle="Mineral Wells Church is a warm, Christ-centered community in Olive Branch, MS. We believe in the power of authentic relationships, biblical teaching, and making a difference in our community and beyond."
              />
              <GlowButton href="/about">Learn More About Us</GlowButton>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ─── 4. Ministries Carousel ──────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Our Ministries"
            subtitle="From children to adults, there&apos;s a place for everyone to grow and serve."
          />
          <Carousel autoPlay interval={4500}>
            {ministries.map((m) => (
              <GlassCard key={m.id} className="h-full">
                <div className="text-4xl mb-3">{m.icon}</div>
                <h3 className="font-bold text-[#1E3A8A] text-lg mb-2">{m.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{m.description}</p>
                {m.meetingTimes && (
                  <p className="text-xs text-[#FBBF24] font-semibold uppercase tracking-wide">
                    {m.meetingTimes}
                  </p>
                )}
                <Link
                  href="/ministries"
                  className="inline-block mt-4 text-sm text-[#1E3A8A] font-medium hover:underline"
                >
                  Learn more →
                </Link>
              </GlassCard>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ─── 5. Testimonials ─────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#1E3A8A] relative overflow-hidden">
        <div className="blob w-64 h-64 bg-[#FBBF24] top-0 right-0 opacity-20" />
        <div className="blob w-48 h-48 bg-white bottom-0 left-0 opacity-10" />
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeader title="What Our Community Says" subtitle="Real stories from real people." light />
          <Carousel autoPlay interval={5000}>
            {testimonials.map((t, i) => (
              <div key={i} className="glass-dark p-6 rounded-2xl border border-white/20 h-full">
                <svg className="w-8 h-8 text-[#FBBF24] mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-white/90 italic text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-[#FBBF24] font-semibold text-sm">{t.name}</p>
                  {t.role && <p className="text-white/60 text-xs">{t.role}</p>}
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ─── 6. Upcoming Events ──────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title="Upcoming Events" subtitle="Stay connected with what&apos;s happening at Mineral Wells Church." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {events.slice(0, 4).map((ev, i) => (
              <motion.div
                key={ev.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex flex-col items-center justify-center text-white">
                      <span className="text-xs font-bold uppercase">
                        {new Date(ev.date).toLocaleString("en-US", { month: "short" })}
                      </span>
                      <span className="text-xl font-bold leading-none">
                        {new Date(ev.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#1E3A8A] text-base mb-1">{ev.title}</h3>
                      <p className="text-xs text-slate-500 mb-2">
                        {formatDate(ev.date)}{ev.time && ` · ${ev.time}`}
                        {ev.location && ` · ${ev.location}`}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">{ev.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <GlowButton href="/events">View All Events</GlowButton>
          </div>
        </div>
      </section>

      {/* ─── 7. Facebook Highlight ───────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <GlassCard className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1877F2] flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.024 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796v8.437C19.612 23.093 24 18.097 24 12.073z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#1E3A8A] mb-3">Stay Connected</h2>
              <p className="text-slate-600 mb-6">
                Follow us on Facebook for the latest updates, event announcements, sermon videos, and more.
              </p>
              <a href="https://www.facebook.com/mineralwellsumc" target="_blank" rel="noopener noreferrer">
                <GlowButton>Visit Our Facebook Page</GlowButton>
              </a>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ─── 8. Final CTA ────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] relative overflow-hidden">
        <div className="blob w-64 h-64 bg-[#FBBF24] -bottom-16 -right-16 opacity-30" />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            We&apos;d Love to Meet You This Sunday
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-white/80 text-lg mb-8"
          >
            No matter where you are in life, you are welcome here. Come as you are.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <GlowButton href="/visit" variant="secondary">
              Plan Your Visit
            </GlowButton>
            <GlowButton href="/contact" variant="secondary">
              Contact Us
            </GlowButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
