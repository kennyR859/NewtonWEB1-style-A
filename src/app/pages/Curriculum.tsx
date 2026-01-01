import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Check, Users, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function Curriculum() {
  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Our Curriculum</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive programs designed to challenge and inspire students at every grade level.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="math" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-2xl grid-cols-4 bg-[#F1F5F9] p-1 rounded-xl h-auto">
                <TabsTrigger value="math" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">Math</TabsTrigger>
                <TabsTrigger value="science" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">Science</TabsTrigger>
                <TabsTrigger value="english" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">English</TabsTrigger>
                <TabsTrigger value="prep" className="py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg font-medium">Test Prep</TabsTrigger>
              </TabsList>
            </div>

            <div className="max-w-4xl mx-auto">
              <TabsContent value="math" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">Mathematics Program</h2>
                  <p className="text-[#64748B]">From fundamental arithmetic to advanced calculus, we build a robust mathematical mindset.</p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="elementary">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Elementary Math (Grades 1-5)</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Focus on arithmetic operations, number sense, basic geometry, and word problems. We ensure students are comfortable with numbers and basic logic.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="middle">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Pre-Algebra & Algebra I (Grades 6-8)</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Introduction to variables, equations, functions, and graphing. Emphasis on algebraic thinking and problem-solving strategies.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="high">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Geometry, Algebra II & Pre-Calculus</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Advanced topics including proofs, trigonometry, polynomials, and complex numbers. Preparation for AP Calculus and standardized tests.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="advanced">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">AP Calculus AB/BC</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      College-level calculus covering limits, derivatives, integrals, and series. Rigorous practice for the AP exam.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              <TabsContent value="science" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">Science Program</h2>
                  <p className="text-[#64748B]">Exploration and inquiry-based learning in Biology, Chemistry, and Physics.</p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="general">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">General Science (Grades 4-8)</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      An integrated approach to earth, life, and physical sciences. Hands-on experiments and observation.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="biology">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Biology & AP Biology</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Study of living organisms, cells, genetics, evolution, and ecology. Lab work and detailed analysis.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="chemistry">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Chemistry & AP Chemistry</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Atomic structure, bonding, stoichiometry, and thermodynamics. Focus on quantitative analysis and chemical principles.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="physics">
                    <AccordionTrigger className="text-lg font-semibold text-[#1E3A5F]">Physics & AP Physics</AccordionTrigger>
                    <AccordionContent className="text-[#64748B]">
                      Mechanics, electricity, magnetism, and waves. Mathematical modeling of physical phenomena.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              <TabsContent value="english" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">English & Language Arts</h2>
                  <p className="text-[#64748B]">Critical reading, persuasive writing, and vocabulary development.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-[#1E3A5F]">Reading Comprehension</CardTitle>
                    </CardHeader>
                    <CardContent className="text-[#64748B]">
                      Strategies for analyzing complex texts, understanding themes, and inference. Exposure to classic and contemporary literature.
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-[#1E3A5F]">Writing & Grammar</CardTitle>
                    </CardHeader>
                    <CardContent className="text-[#64748B]">
                      From sentence structure to essay composition. Focus on clarity, coherence, and argumentation. Creative and academic writing tracks.
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="prep" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-3">Standardized Test Prep</h2>
                  <p className="text-[#64748B]">Targeted strategies for SAT, ACT, SSAT, and ISEE.</p>
                </div>
                <Card className="bg-[#1E3A5F] text-white">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#059669]">SAT & ACT</h3>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> Full-length practice tests</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> Personalized score analysis</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> Time management strategies</li>
                          <li className="flex items-center gap-2"><Check className="text-[#059669]" size={18} /> Intensive bootcamps available</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#3B82F6]">Admission Counseling</h3>
                        <p className="text-gray-300 mb-4">
                          Beyond testing, we guide students through the entire application process, including essay editing and interview prep.
                        </p>
                        <Button asChild variant="secondary" className="w-full">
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

      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading font-bold text-3xl text-[#1E3A5F] mb-12 text-center">Flexible Learning Formats</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-t-4 border-t-[#2563EB]">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-[#2563EB]">
                  <Users size={32} />
                </div>
                <CardTitle className="text-2xl font-bold text-[#1E3A5F]">Small Group Class</CardTitle>
                <CardDescription>Collaborative learning environment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> 3-6 students per class</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> Peer interaction and discussion</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> Structured curriculum pace</li>
                  <li className="flex items-center gap-3"><Check className="text-[#2563EB]" size={18} /> More affordable option</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#059669]">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-[#059669]">
                  <User size={32} />
                </div>
                <CardTitle className="text-2xl font-bold text-[#1E3A5F]">1:1 Private Tutoring</CardTitle>
                <CardDescription>Fully customized attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <ul className="space-y-3">
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> 100% personalized curriculum</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> Flexible scheduling</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> Focus on specific weak areas</li>
                  <li className="flex items-center gap-3"><Check className="text-[#059669]" size={18} /> Accelerated learning pace</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
