import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award, Target, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const PRINCIPAL_IMAGE = "https://images.unsplash.com/photo-1674916974247-64a74f1ee042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlZHVjYXRpb24lMjBwcmluY2lwYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzEyNjA2NXww&ixlib=rb-4.1.0&q=80&w=1080";

export default function About() {
  return (
    <div className="font-body text-gray-300 bg-[#0a0a0f]">
      {/* Hero Section */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00f0ff]/10 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4 text-white"
          >
            About <span className="text-[#00f0ff]">Newton School</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Dedicated to fostering intellectual growth and character development since 2008.
          </p>
        </div>
      </div>

      {/* Principal Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#00f0ff]/30 to-[#9d4edd]/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <img
                  src={PRINCIPAL_IMAGE}
                  alt="Principal Kenny"
                  className="rounded-2xl w-full object-cover aspect-[3/4] relative z-10 border border-white/10"
                />
              </div>
              <div className="mt-6 text-center md:text-left">
                <h3 className="font-heading font-bold text-2xl text-white">Dr. Kenny Lee</h3>
                <p className="text-[#00f0ff] font-medium">Principal & Founder</p>
              </div>
            </div>
            <div className="md:w-2/3 space-y-6">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                A Message from the <span className="text-[#9d4edd]">Principal</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Welcome to Newton School. For over 15 years, we have been committed to a simple yet powerful educational philosophy:
                  <strong className="text-[#00f0ff]"> "Understanding principles makes everything easier."</strong>
                </p>
                <p>
                  In today's fast-paced educational environment, students are often pressured to memorize facts and formulas without truly understanding the underlying concepts. This approach may yield short-term results, but it fails to prepare students for the rigorous challenges of higher education and beyond.
                </p>
                <p>
                  At Newton School, we take a different approach. We focus on building a deep, conceptual understanding of every subject. We encourage students to ask "why" and "how," not just "what." By mastering the fundamental principles, our students develop the critical thinking skills and intellectual confidence to tackle any problem they encounter.
                </p>
                <p>
                  Our goal is not just to help students achieve high scores, but to help them become lifelong learners who are capable of independent thought and innovation. We invite you to join us on this journey of discovery and growth.
                </p>
              </div>
              <Card variant="glass" className="p-6 flex gap-4">
                <Quote className="text-[#00f0ff] shrink-0" size={32} />
                <p className="italic text-white font-medium text-lg">
                  "Education is not the filling of a pail, but the lighting of a fire."
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#12121a] to-[#0a0a0f]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-4 block">Our Values</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">Mission & Values</h2>
            <p className="text-gray-400 text-lg">We are guided by a commitment to excellence, integrity, and student success.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To empower students with the knowledge, skills, and character to succeed in top universities and become responsible global citizens.",
                color: "#00f0ff"
              },
              {
                icon: Heart,
                title: "Student-Centered",
                desc: "We believe every student is unique. We tailor our teaching methods to meet individual needs and learning styles.",
                color: "#9d4edd"
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "We hold ourselves and our students to the highest standards of academic integrity and personal achievement.",
                color: "#ff00aa"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <Card variant="glass" className="p-8 text-center hover-lift h-full">
                  <CardContent className="p-0">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ backgroundColor: `${item.color}15`, boxShadow: `0 0 30px ${item.color}30` }}
                    >
                      <item.icon size={32} style={{ color: item.color }} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white mb-3">{item.title}</h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-12 text-center">
            Our <span className="text-[#00f0ff]">History</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#00f0ff] before:via-[#9d4edd] before:to-[#ff00aa]">
            {[
              { year: "2008", title: "Newton School Founded", desc: "Established in Fort Lee, NJ with a vision for premium education." },
              { year: "2012", title: "Expanded Curriculum", desc: "Added specialized SAT/ACT prep and advanced science courses." },
              { year: "2018", title: "New Facility", desc: "Moved to our current modern facility to accommodate growing student body." },
              { year: "2023", title: "100+ Ivy League Acceptances", desc: "Celebrated a milestone of over 100 students accepted to Ivy League universities." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0a0a0f] border-2 border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-3 h-3 bg-[#00f0ff] rounded-full" />
                </div>
                <Card variant="glass" className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6">
                  <CardContent className="p-0">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-heading font-bold text-white">{item.title}</div>
                      <time className="font-mono font-medium text-[#00f0ff]">{item.year}</time>
                    </div>
                    <div className="text-gray-400">{item.desc}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
