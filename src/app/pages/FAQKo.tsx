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
    category: "입학",
    question: "자녀를 어떻게 등록하나요?",
    answer: "웹사이트를 통해 상담을 예약하시면 됩니다. 자녀의 필요에 맞는 최적의 프로그램을 평가하고 추천해 드립니다."
  },
  {
    category: "입학",
    question: "입학 시험이 있나요?",
    answer: "모든 신입생을 대상으로 현재 학업 수준을 파악하기 위한 진단 평가를 실시하지만, 합격/불합격 시험은 아닙니다."
  },
  {
    category: "학업",
    question: "학생 대 교사 비율은 어떻게 되나요?",
    answer: "소그룹 수업은 보통 3-6명의 학생으로 구성됩니다. 1:1 개인 과외도 제공합니다."
  },
  {
    category: "학업",
    question: "숙제 도움을 받을 수 있나요?",
    answer: "네, 종합적인 지원 시스템의 일환으로 숙제 도움을 제공합니다."
  },
  {
    category: "수업료",
    question: "수업료는 얼마인가요?",
    answer: "수업료는 프로그램과 횟수에 따라 다릅니다. 자세한 요금표는 문의해 주세요."
  },
  {
    category: "수업료",
    question: "형제 할인이 있나요?",
    answer: "네, 두 번째 자녀 등록 시 10% 할인을 제공합니다."
  }
];

const categoryColors: Record<string, string> = {
  "입학": "#00f0ff",
  "학업": "#9d4edd",
  "수업료": "#00ff88"
};

export default function FAQKo() {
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
            자주 묻는 <span className="text-[#00f0ff]">질문</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            프로그램과 정책에 대한 일반적인 질문에 대한 답변을 찾아보세요.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00f0ff]" size={20} />
            <Input
              placeholder="질문 검색..."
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
              <p className="text-gray-500">"{search}"에 대한 결과가 없습니다.</p>
              <Button
                variant="ghost"
                className="mt-4 text-[#00f0ff]"
                onClick={() => setSearch("")}
              >
                검색 지우기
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
                <h3 className="font-heading font-bold text-xl text-white mb-2">아직 궁금한 점이 있으신가요?</h3>
                <p className="text-gray-400 mb-6">원하는 답변을 찾지 못하셨나요? 친절한 팀에게 문의해 주세요.</p>
                <Button asChild variant="neonPurple">
                  <Link to="/ko/contact">문의하기</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
