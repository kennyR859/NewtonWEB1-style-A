import React, { useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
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

export default function FAQ() {
  const [search, setSearch] = useState("");

  const filteredFaqs = FAQS.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Find answers to common questions about our programs and policies.
          </p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search questions..."
              className="pl-10 h-12 rounded-full bg-white text-gray-900 border-none shadow-lg focus-visible:ring-2 focus-visible:ring-[#059669]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border border-gray-100 px-2 shadow-sm">
                  <AccordionTrigger className="text-left font-medium text-[#1E3A5F] px-4 py-4 hover:no-underline hover:text-[#2563EB]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 text-[#64748B]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No results found for "{search}".</p>
            </div>
          )}

          <div className="mt-16 text-center bg-white p-8 rounded-2xl shadow-md border border-gray-100">
            <div className="w-16 h-16 bg-blue-50 text-[#2563EB] rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={32} />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mb-2">Still have questions?</h3>
            <p className="text-[#64748B] mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
            <Button asChild className="bg-[#1E3A5F] hover:bg-[#152943]">
              <Link to="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
