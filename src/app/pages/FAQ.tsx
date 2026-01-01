import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MessageCircle, HelpCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    category: "Admissions",
    question: "How do I enroll my child?",
    answer: "You can start by scheduling a consultation through our website. We will assess your child's needs and recommend the best program."
  },
  {
    category: "Admissions",
    question: "Is there an entrance exam?",
    answer: "We conduct a diagnostic assessment for all new students to understand their current academic level, but it is not a pass/fail exam."
  },
  {
    category: "Academics",
    question: "What is the student-to-teacher ratio?",
    answer: "Our small group classes typically have 3-6 students. We also offer 1:1 private tutoring."
  },
  {
    category: "Academics",
    question: "Do you offer homework help?",
    answer: "Yes, we provide homework assistance as part of our comprehensive support system."
  },
  {
    category: "Tuition",
    question: "What are your tuition rates?",
    answer: "Tuition varies by program and frequency. Please contact us for a detailed fee schedule."
  },
  {
    category: "Tuition",
    question: "Do you offer sibling discounts?",
    answer: "Yes, we offer a 10% discount for the second child enrolled."
  }
];

const categoryColors: Record<string, string> = {
  "Admissions": "#00f0ff",
  "Academics": "#9d4edd",
  "Tuition": "#00ff88"
};

export default function FAQ() {
  const [search, setSearch] = useState("");

  const filteredFaqs = FAQS.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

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
            Frequently Asked <span className="text-[#00f0ff]">Questions</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Find answers to common questions about our programs and policies.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00f0ff]" size={20} />
            <Input
              placeholder="Search questions..."
              className="pl-12 h-14 rounded-full bg-white/5 backdrop-blur-md border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20 shadow-[0_0_20px_rgba(0,240,255,0.1)]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <AccordionItem
                    value={`item-${i}`}
                    className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 px-2 overflow-hidden"
                  >
                    <AccordionTrigger className="text-left font-medium text-white px-4 py-5 hover:no-underline group">
                      <div className="flex items-center gap-3">
                        <span
                          className="px-2 py-0.5 text-xs font-bold rounded-full"
                          style={{
                            backgroundColor: `${categoryColors[faq.category]}15`,
                            color: categoryColors[faq.category],
                            border: `1px solid ${categoryColors[faq.category]}40`
                          }}
                        >
                          {faq.category}
                        </span>
                        <span className="group-hover:text-[#00f0ff] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-5 text-gray-400">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <HelpCircle size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-500">No results found for "{search}".</p>
              <Button
                variant="ghost"
                className="mt-4 text-[#00f0ff]"
                onClick={() => setSearch("")}
              >
                Clear search
              </Button>
            </div>
          )}

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Card variant="glass" className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-[#9d4edd]/10 text-[#9d4edd] rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(157,78,221,0.2)]">
                  <MessageCircle size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2">Still have questions?</h3>
                <p className="text-gray-400 mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
                <Button asChild variant="neonPurple">
                  <Link to="/contact">Contact Support</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
