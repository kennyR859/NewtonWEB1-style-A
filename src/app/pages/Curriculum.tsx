import React from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Check, Users, User, Calculator, FlaskConical, BookOpen, GraduationCap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function Curriculum() {
  return (
    <div className="font-body text-gray-300 bg-[#0a0a0f]">
      {/* Hero Section */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#9d4edd]/10 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4 text-white"
          >
            Our <span className="text-[#9d4edd]">Curriculum</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive programs designed to challenge and inspire students at every grade level.
          </p>
        </div>
      </div>

      {/* Tabs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="math" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-3xl grid-cols-4 bg-white/5 backdrop-blur-md border border-white/10 p-1.5 rounded-xl h-auto">
                <TabsTrigger
                  value="math"
                  className="py-3 px-4 data-[state=active]:bg-[#00f0ff]/10 data-[state=active]:text-[#00f0ff] data-[state=active]:border-[#00f0ff] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <Calculator size={18} />
                  Math
                </TabsTrigger>
                <TabsTrigger
                  value="science"
                  className="py-3 px-4 data-[state=active]:bg-[#9d4edd]/10 data-[state=active]:text-[#9d4edd] data-[state=active]:border-[#9d4edd] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <FlaskConical size={18} />
                  Science
                </TabsTrigger>
                <TabsTrigger
                  value="english"
                  className="py-3 px-4 data-[state=active]:bg-[#ff00aa]/10 data-[state=active]:text-[#ff00aa] data-[state=active]:border-[#ff00aa] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <BookOpen size={18} />
                  English
                </TabsTrigger>
                <TabsTrigger
                  value="prep"
                  className="py-3 px-4 data-[state=active]:bg-[#00ff88]/10 data-[state=active]:text-[#00ff88] data-[state=active]:border-[#00ff88] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <GraduationCap size={18} />
                  Test Prep
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Math Tab */}
              <TabsContent value="math" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    Mathematics <span className="text-[#00f0ff]">Program</span>
                  </h2>
                  <p className="text-gray-400">From fundamental arithmetic to advanced calculus, we build a robust mathematical mindset.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { value: "elementary", title: "Elementary Math (Grades 1-5)", content: "Focus on arithmetic operations, number sense, basic geometry, and word problems. We ensure students are comfortable with numbers and basic logic." },
                    { value: "middle", title: "Pre-Algebra & Algebra I (Grades 6-8)", content: "Introduction to variables, equations, functions, and graphing. Emphasis on algebraic thinking and problem-solving strategies." },
                    { value: "high", title: "Geometry, Algebra II & Pre-Calculus", content: "Advanced topics including proofs, trigonometry, polynomials, and complex numbers. Preparation for AP Calculus and standardized tests." },
                    { value: "advanced", title: "AP Calculus AB/BC", content: "College-level calculus covering limits, derivatives, integrals, and series. Rigorous practice for the AP exam." }
                  ].map((item, i) => (
                    <AccordionItem key={item.value} value={item.value} className="border border-white/10 rounded-xl px-6 bg-white/5 backdrop-blur-sm">
                      <AccordionTrigger className="text-lg font-semibold text-white hover:text-[#00f0ff] transition-colors py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-400 pb-5">
                        {item.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              {/* Science Tab */}
              <TabsContent value="science" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    Science <span className="text-[#9d4edd]">Program</span>
                  </h2>
                  <p className="text-gray-400">Exploration and inquiry-based learning in Biology, Chemistry, and Physics.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { value: "general", title: "General Science (Grades 4-8)", content: "An integrated approach to earth, life, and physical sciences. Hands-on experiments and observation." },
                    { value: "biology", title: "Biology & AP Biology", content: "Study of living organisms, cells, genetics, evolution, and ecology. Lab work and detailed analysis." },
                    { value: "chemistry", title: "Chemistry & AP Chemistry", content: "Atomic structure, bonding, stoichiometry, and thermodynamics. Focus on quantitative analysis and chemical principles." },
                    { value: "physics", title: "Physics & AP Physics", content: "Mechanics, electricity, magnetism, and waves. Mathematical modeling of physical phenomena." }
                  ].map((item) => (
                    <AccordionItem key={item.value} value={item.value} className="border border-white/10 rounded-xl px-6 bg-white/5 backdrop-blur-sm">
                      <AccordionTrigger className="text-lg font-semibold text-white hover:text-[#9d4edd] transition-colors py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-400 pb-5">
                        {item.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              {/* English Tab */}
              <TabsContent value="english" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    English & <span className="text-[#ff00aa]">Language Arts</span>
                  </h2>
                  <p className="text-gray-400">Critical reading, persuasive writing, and vocabulary development.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card variant="glass" className="hover-lift">
                    <CardHeader>
                      <CardTitle className="text-white">Reading Comprehension</CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-400">
                      Strategies for analyzing complex texts, understanding themes, and inference. Exposure to classic and contemporary literature.
                    </CardContent>
                  </Card>
                  <Card variant="glass" className="hover-lift">
                    <CardHeader>
                      <CardTitle className="text-white">Writing & Grammar</CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-400">
                      From sentence structure to essay composition. Focus on clarity, coherence, and argumentation. Creative and academic writing tracks.
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Test Prep Tab */}
              <TabsContent value="prep" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    Standardized <span className="text-[#00ff88]">Test Prep</span>
                  </h2>
                  <p className="text-gray-400">Targeted strategies for SAT, ACT, SSAT, and ISEE.</p>
                </div>
                <Card className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border border-white/10">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#00ff88]">SAT & ACT</h3>
                        <ul className="space-y-3 text-gray-300">
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> Full-length practice tests</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> Personalized score analysis</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> Time management strategies</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> Intensive bootcamps available</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#00f0ff]">Admission Counseling</h3>
                        <p className="text-gray-400 mb-4">
                          Beyond testing, we guide students through the entire application process, including essay editing and interview prep.
                        </p>
                        <Button asChild variant="neon" className="w-full">
                          <Link to="/contact">Schedule Assessment</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      {/* Learning Formats Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#12121a] to-[#0a0a0f]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h2 className="font-heading font-bold text-3xl text-white mb-12 text-center">
            Flexible <span className="text-[#00f0ff]">Learning Formats</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card variant="glass" className="h-full border-t-2 border-t-[#00f0ff]">
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto bg-[#00f0ff]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                    <Users size={32} className="text-[#00f0ff]" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white">Small Group Class</CardTitle>
                  <CardDescription className="text-gray-400">Collaborative learning environment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> 3-6 students per class</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> Peer interaction and discussion</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> Structured curriculum pace</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> More affordable option</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="glass" className="h-full border-t-2 border-t-[#9d4edd]">
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto bg-[#9d4edd]/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(157,78,221,0.2)]">
                    <User size={32} className="text-[#9d4edd]" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white">1:1 Private Tutoring</CardTitle>
                  <CardDescription className="text-gray-400">Fully customized attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> 100% personalized curriculum</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> Flexible scheduling</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> Focus on specific weak areas</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> Accelerated learning pace</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
