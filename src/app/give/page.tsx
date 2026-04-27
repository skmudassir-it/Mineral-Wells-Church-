"use client";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const reasons = [
  { icon: "🌍", title: "Local Outreach", desc: "Your giving funds food drives, community events, and local missions that transform lives in Olive Branch." },
  { icon: "👶", title: "Kids & Youth", desc: "You invest in the next generation — providing resources, leaders, and safe spaces for children and students to encounter God." },
  { icon: "🎵", title: "Worship & Facilities", desc: "Your generosity keeps the lights on, the music playing, and the doors open every Sunday and throughout the week." },
  { icon: "🌐", title: "Global Missions", desc: "We partner with missionaries around the world. Your giving extends the reach of the Gospel far beyond Olive Branch." },
];

export default function GivePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-[#EEF2FF] to-[#F0F7FF] overflow-hidden">
        <div className="blob w-72 h-72 bg-[#FBBF24] -top-20 -right-20 opacity-20" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">Generosity</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-[#1E3A8A] mb-6">Give</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-slate-600 text-lg leading-relaxed">
            Generosity is an act of worship. When you give, you partner with God in transforming lives and communities for His glory.
          </motion.p>
        </div>
      </section>

      {/* Why Give */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title="Your Giving Makes a Difference" subtitle="Every dollar given is a seed planted in the Kingdom of God." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((r, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlassCard className="flex gap-4">
                  <div className="text-4xl flex-shrink-0">{r.icon}</div>
                  <div>
                    <h3 className="font-bold text-[#1E3A8A] mb-1">{r.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Give */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader title="Ways to Give" />
          <div className="space-y-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <GlassCard>
                <h3 className="font-bold text-[#1E3A8A] text-lg mb-2">🏛️ In Person</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Offering baskets are passed during our Sunday worship service at 10:00 AM. You can give by cash or check made payable to <strong>Mineral Wells Church</strong>.
                </p>
              </GlassCard>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <GlassCard>
                <h3 className="font-bold text-[#1E3A8A] text-lg mb-2">✉️ By Mail</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Send your check to:<br />
                  <strong>Mineral Wells Church</strong><br />
                  5400 Center Hill Rd.<br />
                  Olive Branch, MS 38654
                </p>
              </GlassCard>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <GlassCard>
                <h3 className="font-bold text-[#1E3A8A] text-lg mb-2">📞 Contact Us</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                  Have questions about giving or want to set up recurring giving? Contact our church office and we will be happy to help.
                </p>
                <a href="tel:6628952208" className="text-[#1E3A8A] font-medium hover:underline">(662) 895-2208</a>
                <span className="text-slate-400 mx-2">·</span>
                <a href="mailto:info@mineralwellschurch.org" className="text-[#1E3A8A] font-medium hover:underline">info@mineralwellschurch.org</a>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scripture quote */}
      <section className="py-16 px-4 sm:px-6 bg-[#1E3A8A]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-white/90 text-2xl italic leading-relaxed mb-4">
            &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
          </p>
          <p className="text-[#FBBF24] font-semibold">2 Corinthians 9:7</p>
        </div>
      </section>
    </>
  );
}
