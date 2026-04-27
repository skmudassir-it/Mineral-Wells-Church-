"use client";
import { motion } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import GlowButton from "@/components/GlowButton";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const faqs = [
  { q: "What should I wear?", a: "Come as you are! We have people in everything from jeans to dress clothes. There is no dress code — just bring yourself." },
  { q: "How long is the service?", a: "Our Sunday worship service is typically about 60–75 minutes, including worship music and a message." },
  { q: "What is the worship style?", a: "Our worship blends contemporary music with a warm, welcoming atmosphere. Expect live music, heartfelt singing, and an encouraging message from Scripture." },
  { q: "Is there something for my kids?", a: "Absolutely! We have safe, fun, and faith-filled programming for children from birth through 5th grade every Sunday during the worship service." },
  { q: "Where do I park?", a: "We have plenty of free parking available in our main lot. Look for greeters who will help direct you." },
  { q: "Do I need to sign up or register?", a: "No registration needed — just show up! We would love to meet you." },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-gradient-to-br from-[#EEF2FF] to-[#F0F7FF] overflow-hidden">
        <div className="blob w-72 h-72 bg-[#1E3A8A] -top-20 -left-20 opacity-20" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-[#FBBF24] font-semibold uppercase tracking-widest text-sm mb-3">We&apos;re Glad You&apos;re Coming</motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1} className="text-4xl sm:text-5xl font-bold text-[#1E3A8A] mb-6">Plan Your Visit</motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2} className="text-slate-600 text-lg">
            We know visiting a new church can feel uncertain. We want you to feel welcome, comfortable, and at home from the moment you arrive.
          </motion.p>
        </div>
      </section>

      {/* Welcome + What to Expect */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <SectionHeader title="What to Expect" centered={false} />
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>When you arrive at Mineral Wells Church, you will be greeted by friendly faces. Our greeters are here to help answer any questions and point you in the right direction.</p>
              <p>Our worship service lasts about 60–75 minutes and includes contemporary worship music, Scripture reading, and a practical message from the Bible. You can expect to leave feeling encouraged and uplifted.</p>
              <p>After the service, we encourage you to connect with others over coffee and conversation. We love getting to know new people!</p>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="space-y-4">
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] text-lg mb-3">📅 Service Times</h3>
              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="font-medium">Sunday Worship</span>
                  <span className="text-[#FBBF24] font-semibold">10:00 AM</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="font-medium">Wednesday Youth Night</span>
                  <span className="text-[#FBBF24] font-semibold">6:30 PM</span>
                </div>
              </div>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] text-lg mb-3">📍 Location & Parking</h3>
              <address className="not-italic text-slate-600 text-sm leading-relaxed">
                5400 Center Hill Rd.<br />
                Olive Branch, MS 38654<br />
                <br />
                Free parking is available in our main lot. Accessible parking is near the main entrance.
              </address>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=5400+Center+Hill+Rd+Olive+Branch+MS+38654"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-[#1E3A8A] text-sm font-medium hover:underline"
              >
                Get Directions on Google Maps →
              </a>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-[#1E3A8A] text-lg mb-3">👶 Kids Check-In</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our Kids Ministry check-in is located near the main entrance. Our friendly team will help you get your children checked in quickly. Kids programming is available for birth through 5th grade every Sunday.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-[#EEF2FF] to-[#F0F7FF]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader title="Common Questions" subtitle="Everything you need to know before your first visit." />
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlassCard>
                  <h3 className="font-bold text-[#1E3A8A] mb-2">{faq.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="Find Us" subtitle="5400 Center Hill Rd., Olive Branch, MS 38654" />
          <div className="rounded-2xl overflow-hidden shadow-lg border border-white/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271!2d-89.8287!3d34.9516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f89b1a5f3b123%3A0xabcdef1234567890!2s5400+Center+Hill+Rd%2C+Olive+Branch%2C+MS+38654!5e0!3m2!1sen!2sus!4v1714000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mineral Wells Church Location"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 bg-[#1E3A8A]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Have Questions?</h2>
          <p className="text-white/80 mb-6">We are happy to answer any questions before you visit.</p>
          <GlowButton href="/contact" variant="secondary">Contact Us</GlowButton>
        </div>
      </section>
    </>
  );
}
