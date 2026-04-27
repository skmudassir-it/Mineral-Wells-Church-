"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const beliefs = [
  { title: "The Bible", desc: "We believe the Bible is the inspired, authoritative Word of God and our guide for faith and life." },
  { title: "Salvation by Grace", desc: "We believe salvation is a gift of God's grace, received through faith in Jesus Christ alone." },
  { title: "The Trinity", desc: "We believe in one God eternally existing as Father, Son, and Holy Spirit." },
  { title: "Community & Fellowship", desc: "We believe God designed us to live in authentic community, growing together in love and truth." },
  { title: "Service & Outreach", desc: "We are called to serve our neighbors and make disciples of all nations." },
  { title: "Prayer", desc: "We believe prayer changes things and is central to a vibrant relationship with God." },
];

const leadership = [
  { name: "Pastor John Smith", role: "Lead Pastor", bio: "Pastor John has served Mineral Wells Church for over 15 years. His passion is helping people encounter the living God and grow in their faith." },
  { name: "Sarah Johnson", role: "Worship Director", bio: "Sarah leads our worship ministry with excellence and a heart for authentic, Spirit-led praise." },
  { name: "Mike Williams", role: "Youth Pastor", bio: "Mike has a heart for the next generation and leads our thriving student ministry with energy and vision." },
  { name: "Lisa Chen", role: "Children's Director", bio: "Lisa creates a safe, joyful environment where children discover how much God loves them." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 overflow-hidden min-h-[420px] flex items-center">
        <Image src="/images/about-hero.png" alt="Our pastor at Mineral Wells Church" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/75 via-[#1E3A8A]/50 to-transparent" />
        <div className="max-w-3xl mx-auto text-center relative z-10 py-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">Our Story</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-white mb-6">About Mineral Wells Church</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-white/85 text-lg leading-relaxed">
            For decades, Mineral Wells Church has been a beacon of hope, love, and community in Olive Branch, Mississippi. We are people from all walks of life, united by faith in Jesus Christ and a desire to see our community transformed by His grace.
          </motion.p>
        </div>
      </section>

      {/* Photo strip */}
      <section className="py-8 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-3">
          {["/images/community-fellowship.png", "/images/worship-hands.png", "/images/church-exterior.png"].map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden aspect-video relative">
              <Image src={src} alt="Church life" fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <SectionHeader title="Who We Are" centered={false} />
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>Mineral Wells Church is a United Methodist congregation rooted in the heart of Olive Branch, MS. We are committed to loving God, loving people, and serving our community.</p>
              <p>Our mission is simple: to make disciples of Jesus Christ for the transformation of the world. We do this through vibrant worship, authentic community, biblical teaching, and practical service.</p>
              <p>We welcome everyone — no matter your background, story, or season of life. If you are searching for a church home, we would love for you to join us.</p>
            </div>
            <div className="mt-8">
              <GlowButton href="/visit">Plan Your Visit</GlowButton>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <GlassCard>
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed italic text-lg border-l-4 border-[#FBBF24] pl-4">
                &ldquo;To make disciples of Jesus Christ for the transformation of the world — one life, one family, one community at a time.&rdquo;
              </p>
              <div className="mt-6 space-y-3">
                {["Worship that honors God", "Teaching grounded in Scripture", "Community built on love", "Service that changes lives"].map((v, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FBBF24]" />
                    <span className="text-slate-700 text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title="What We Believe" subtitle="Our faith is grounded in the historic Christian tradition and the authority of Scripture." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beliefs.map((b, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlassCard className="h-full">
                  <h3 className="font-bold text-[#1E3A8A] text-base mb-2">{b.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{b.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title="Our Leadership" subtitle="Servant leaders who are passionate about guiding this community with love and wisdom." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {leadership.map((l, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlassCard className="flex gap-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex items-center justify-center text-white font-bold text-xl">
                    {l.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E3A8A] text-base">{l.name}</h3>
                    <p className="text-[#FBBF24] text-xs font-semibold uppercase tracking-wide mb-2">{l.role}</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{l.bio}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story in Olive Branch */}
      <section className="py-20 px-4 sm:px-6 bg-[#1E3A8A] relative overflow-hidden">
        <div className="blob w-64 h-64 bg-[#FBBF24] -bottom-16 right-0 opacity-25" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-white mb-6">Our Story in Olive Branch</motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="text-white/80 leading-relaxed mb-8">
            Rooted in the Olive Branch community, Mineral Wells Church has been serving our neighbors for generations. From community outreach programs to local partnerships, we are committed to being the hands and feet of Jesus right here at home. We believe that a healthy church makes a healthier community.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
            <GlowButton href="/ministries" variant="secondary">See Our Ministries</GlowButton>
            <GlowButton href="/contact" variant="secondary">Get In Touch</GlowButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
