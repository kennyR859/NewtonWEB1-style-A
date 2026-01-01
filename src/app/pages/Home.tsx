import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Trophy, Star, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const HERO_IMAGE = "https://images.unsplash.com/photo-1758270705172-07b53627dfcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGluJTIwbW9kZXJuJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2NzEyNjAyNHww&ixlib=rb-4.1.0&q=80&w=1080";
const FEATURE_IMAGE = "https://images.unsplash.com/photo-1762972922113-878e5223711f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzY2hvb2wlMjBleHRlcmlvciUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjcxMjYwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080";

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
    <div className="font-body text-[#334155]">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Students studying"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1E3A5F]/80 mix-blend-multiply" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.h1 variants={fadeInUp} className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
              Principles First,<br />Success Follows
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              At Newton School, we don't just teach answers. We cultivate the deep understanding and critical thinking skills that top universities demand.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild size="lg" className="bg-[#059669] hover:bg-[#047857] text-white text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-[#059669]/30 transition-all">
                <Link to="/contact">Book a Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-[#1E3A5F] text-lg px-8 py-6 rounded-xl">
                <Link to="/curriculum">Explore Curriculum</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white -mt-10 relative z-20 container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          {[
            { label: "Years Experience", value: "15+" },
            { label: "Students Taught", value: "500+" },
            { label: "University Acceptance", value: "98%" },
            { label: "Parent Satisfaction", value: "95%" },
          ].map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="font-heading font-bold text-3xl md:text-4xl text-[#1E3A5F]">{stat.value}</div>
              <div className="text-sm md:text-base text-[#64748B] font-medium uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#1E3A5F] mb-4">Why Newton School?</h2>
            <p className="text-[#64748B] text-lg">We provide a learning environment that goes beyond rote memorization, focusing on the fundamental principles that drive academic excellence.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Deep Understanding",
                desc: "We focus on the 'why' behind every concept, ensuring students build a solid foundation for advanced learning."
              },
              {
                icon: Trophy,
                title: "Proven Results",
                desc: "Our students consistently achieve top scores in standardized tests and gain admission to prestigious universities."
              },
              {
                icon: Users,
                title: "Personalized Care",
                desc: "With small class sizes and dedicated mentorship, every student receives the attention they need to thrive."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-[#2563EB]">
                  <feature.icon size={28} />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mb-3">{feature.title}</h3>
                <p className="text-[#64748B] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={FEATURE_IMAGE}
                alt="School Philosophy"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                <p className="font-heading font-bold text-[#1E3A5F] text-lg italic">"Education is not the learning of facts, but the training of the mind to think."</p>
                <p className="text-[#64748B] text-sm mt-2">- Albert Einstein</p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-[#059669] font-bold tracking-widest uppercase text-sm">About Us</span>
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-[#1E3A5F] leading-tight">
                Developing Future Leaders Through True Education
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed">
                At Newton School, we believe that every student has the potential to excel when they understand the fundamental principles of what they are learning. Our curriculum is designed to challenge students, encourage curiosity, and build the confidence needed for academic success.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "Experienced educators with proven track records",
                  "Curriculum aligned with top university standards",
                  "Focus on critical thinking and problem solving"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#334155]">
                    <CheckCircle className="text-[#059669] shrink-0" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Button asChild className="bg-[#1E3A5F] text-white hover:bg-[#152943] rounded-xl px-8 h-12">
                  <Link to="/about">Meet Our Principal</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="py-20 bg-[#1E3A5F] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#059669] font-bold tracking-widest uppercase text-sm mb-2 block">Curriculum</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl">Tailored Programs for Every Level</h2>
            </div>
            <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white hover:text-[#1E3A5F] rounded-xl">
              <Link to="/curriculum">View All Programs</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Elementary School",
                desc: "Building strong foundations in math and reading through interactive learning.",
                tags: ["Grades 1-5", "Math", "English"]
              },
              {
                title: "Middle School",
                desc: "Developing critical thinking and advanced problem-solving skills for high school prep.",
                tags: ["Grades 6-8", "Pre-Algebra", "Science"]
              },
              {
                title: "High School & Test Prep",
                desc: "Rigorous preparation for SAT/ACT and college-level coursework.",
                tags: ["Grades 9-12", "SAT/ACT", "Calculus"]
              }
            ].map((program, i) => (
              <Card key={i} className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors text-white">
                <CardContent className="p-8 space-y-4">
                  <h3 className="font-heading font-bold text-xl">{program.title}</h3>
                  <p className="text-gray-300">{program.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {program.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium bg-white/10 px-3 py-1 rounded-full text-blue-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#059669] to-[#0D9488]">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">Ready to Unlock Your Potential?</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Schedule a consultation today to discuss your academic goals and how Newton School can help you achieve them.
          </p>
          <Button asChild size="lg" className="bg-white text-[#059669] hover:bg-gray-100 text-lg px-10 py-6 rounded-xl shadow-xl">
            <Link to="/contact">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
