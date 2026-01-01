import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Trophy, Star, CheckCircle, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { FleeingGraphics } from '../components/FleeingGraphics';
import { CyberNeonEffect } from '../components/CyberNeonEffect';

const HERO_IMAGE = "/images/hero-futuristic.png";
const PARTICLES_BG = "/images/particles-bg.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="font-body text-gray-300 bg-[#050508] noise-overlay">
      {/* Cyber Neon Effect - Digital Rain, Neon Shapes, Electric Sparks */}
      <CyberNeonEffect />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden scanlines">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Futuristic classroom"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#050508]/70 to-[#050508]" />
        </div>

        {/* Animated Grid Pattern Overlay */}
        <div className="absolute inset-0 grid-pattern opacity-40" />

        {/* Fleeing Graphics - Interactive floating elements */}
        <FleeingGraphics
          itemCount={25}
          className="absolute inset-0 z-[5] pointer-events-auto"
        />

        {/* Cyber corner decorations */}
        <div className="absolute top-20 left-8 w-32 h-32 border-l-2 border-t-2 border-[#00f0ff]/30 hidden lg:block" />
        <div className="absolute top-20 right-8 w-32 h-32 border-r-2 border-t-2 border-[#9d4edd]/30 hidden lg:block" />
        <div className="absolute bottom-20 left-8 w-32 h-32 border-l-2 border-b-2 border-[#ff00aa]/30 hidden lg:block" />
        <div className="absolute bottom-20 right-8 w-32 h-32 border-r-2 border-b-2 border-[#00f0ff]/30 hidden lg:block" />

        {/* Content */}
        <div className="container relative z-10 px-4 md:px-6 text-center pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-8"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00f0ff]/5 border border-[#00f0ff]/40 backdrop-blur-md holographic">
              <Sparkles size={16} className="text-[#00f0ff] animate-pulse" />
              <span className="text-sm text-[#00f0ff] font-semibold tracking-wider uppercase">Welcome to the Future of Education</span>
            </motion.div>

            {/* Heading with Glitch Effect */}
            <motion.h1 variants={fadeInUp} className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
              <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">Principles First,</span>
              <br />
              <span
                className="gradient-text-animated inline-block"
                data-text="Success Follows"
              >
                Success Follows
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              At Newton School, we don't just teach answers. We cultivate the deep understanding and critical thinking skills that top universities demand.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild variant="neonFilled" size="xl" className="rounded-xl">
                <Link to="/contact" className="flex items-center gap-2">
                  Book a Consultation
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="neon" size="xl" className="rounded-xl">
                <Link to="/curriculum">Explore Curriculum</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-[#00f0ff]/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#00f0ff] rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 relative z-20 container mx-auto px-4 -mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: "Years Experience", value: "15+", icon: Target, color: "#00f0ff" },
            { label: "Students Taught", value: "500+", icon: Users, color: "#9d4edd" },
            { label: "University Acceptance", value: "98%", icon: Trophy, color: "#ff00aa" },
            { label: "Parent Satisfaction", value: "95%", icon: Star, color: "#00ff88" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center hover-lift holographic"
            >
              <stat.icon
                className="w-8 h-8 mx-auto mb-3"
                style={{
                  color: stat.color,
                  filter: `drop-shadow(0 0 8px ${stat.color})`
                }}
              />
              <div
                className="font-mono font-bold text-3xl md:text-4xl neon-text"
                style={{
                  color: stat.color,
                  textShadow: `0 0 10px ${stat.color}, 0 0 20px ${stat.color}50`
                }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 font-semibold uppercase tracking-widest mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 md:py-28 bg-[#0a0a0f]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-4 block">Why Choose Us</span>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mb-4">
              Why Newton School?
            </h2>
            <p className="text-gray-400 text-lg">
              We provide a learning environment that goes beyond rote memorization, focusing on the fundamental principles that drive academic excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Deep Understanding",
                desc: "We focus on the 'why' behind every concept, ensuring students build a solid foundation for advanced learning.",
                color: "#00f0ff"
              },
              {
                icon: Trophy,
                title: "Proven Results",
                desc: "Our students consistently achieve top scores in standardized tests and gain admission to prestigious universities.",
                color: "#9d4edd"
              },
              {
                icon: Users,
                title: "Personalized Care",
                desc: "With small class sizes and dedicated mentorship, every student receives the attention they need to thrive.",
                color: "#ff00aa"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <Card variant="glass" className="p-8 hover-lift h-full">
                  <CardContent className="p-0 space-y-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${feature.color}15`,
                        boxShadow: `0 0 20px ${feature.color}30`
                      }}
                    >
                      <feature.icon size={28} style={{ color: feature.color }} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img src={PARTICLES_BG} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#0a0a0f]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#00f0ff]/20 to-[#9d4edd]/20 rounded-3xl blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={HERO_IMAGE}
                  alt="School Philosophy"
                  className="w-full object-cover aspect-[4/3]"
                />
              </div>
              {/* Quote Card */}
              <div className="absolute -bottom-6 -right-6 glass-card p-6 max-w-xs hidden md:block">
                <p className="font-heading font-bold text-white text-lg italic">
                  "Education is not the learning of facts, but the training of the mind to think."
                </p>
                <p className="text-[#00f0ff] text-sm mt-2">- Albert Einstein</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm">About Us</span>
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight">
                Developing Future Leaders Through{' '}
                <span className="text-[#9d4edd]">True Education</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                At Newton School, we believe that every student has the potential to excel when they understand the fundamental principles of what they are learning. Our curriculum is designed to challenge students, encourage curiosity, and build the confidence needed for academic success.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "Experienced educators with proven track records",
                  "Curriculum aligned with top university standards",
                  "Focus on critical thinking and problem solving"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 rounded-full bg-[#00f0ff]/10 flex items-center justify-center">
                      <CheckCircle className="text-[#00f0ff] w-4 h-4" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Button asChild variant="neon" size="lg" className="rounded-xl">
                  <Link to="/about">Meet Our Principal</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#12121a] to-[#0a0a0f]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-2 block">Curriculum</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                Tailored Programs for Every Level
              </h2>
            </div>
            <Button asChild variant="neon" className="rounded-xl">
              <Link to="/curriculum" className="flex items-center gap-2">
                View All Programs
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Elementary School",
                desc: "Building strong foundations in math and reading through interactive learning.",
                tags: ["Grades 1-5", "Math", "English"],
                color: "#00f0ff"
              },
              {
                title: "Middle School",
                desc: "Developing critical thinking and advanced problem-solving skills for high school prep.",
                tags: ["Grades 6-8", "Pre-Algebra", "Science"],
                color: "#9d4edd"
              },
              {
                title: "High School & Test Prep",
                desc: "Rigorous preparation for SAT/ACT and college-level coursework.",
                tags: ["Grades 9-12", "SAT/ACT", "Calculus"],
                color: "#ff00aa"
              }
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card variant="glass" className="p-8 hover-lift h-full group">
                  <CardContent className="p-0 space-y-4">
                    <div
                      className="w-2 h-12 rounded-full"
                      style={{ backgroundColor: program.color }}
                    />
                    <h3 className="font-heading font-bold text-xl text-white group-hover:text-[#00f0ff] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-gray-400">{program.desc}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {program.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-3 py-1 rounded-full border"
                          style={{
                            borderColor: `${program.color}40`,
                            color: program.color,
                            backgroundColor: `${program.color}10`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden circuit-corner">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/10 via-[#9d4edd]/15 to-[#ff00aa]/10" />
        <div className="absolute inset-0 bg-[#050508]/85 backdrop-blur-sm" />

        {/* Animated Border with Glow */}
        <div className="cyber-divider absolute top-0 left-0 right-0" />
        <div className="cyber-divider absolute bottom-0 left-0 right-0" style={{ background: 'linear-gradient(90deg, transparent 0%, #ff00aa 20%, #9d4edd 50%, #00f0ff 80%, transparent 100%)' }} />

        {/* Grid overlay */}
        <div className="absolute inset-0 grid-pattern-glow opacity-20" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center neon-pulse">
              <Zap className="w-8 h-8 text-[#00f0ff]" style={{ filter: 'drop-shadow(0 0 10px #00f0ff)' }} />
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mb-6">
              Ready to Unlock Your{' '}
              <span className="gradient-text-animated">
                Potential?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Schedule a consultation today to discuss your academic goals and how Newton School can help you achieve them.
            </p>
            <Button asChild variant="neonFilled" size="xl" className="rounded-xl neon-glow">
              <Link to="/contact" className="flex items-center gap-2">
                Get Started Now
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
