import React from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Check, Users, User, Calculator, FlaskConical, BookOpen, GraduationCap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function CurriculumKo() {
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
            <span className="text-[#9d4edd]">커리큘럼</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            모든 학년의 학생들에게 도전과 영감을 주는 종합적인 프로그램입니다.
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
                  수학
                </TabsTrigger>
                <TabsTrigger
                  value="science"
                  className="py-3 px-4 data-[state=active]:bg-[#9d4edd]/10 data-[state=active]:text-[#9d4edd] data-[state=active]:border-[#9d4edd] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <FlaskConical size={18} />
                  과학
                </TabsTrigger>
                <TabsTrigger
                  value="english"
                  className="py-3 px-4 data-[state=active]:bg-[#ff00aa]/10 data-[state=active]:text-[#ff00aa] data-[state=active]:border-[#ff00aa] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <BookOpen size={18} />
                  영어
                </TabsTrigger>
                <TabsTrigger
                  value="prep"
                  className="py-3 px-4 data-[state=active]:bg-[#00ff88]/10 data-[state=active]:text-[#00ff88] data-[state=active]:border-[#00ff88] data-[state=active]:border rounded-lg font-medium text-gray-400 transition-all flex items-center gap-2"
                >
                  <GraduationCap size={18} />
                  시험 준비
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Math Tab */}
              <TabsContent value="math" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    수학 <span className="text-[#00f0ff]">프로그램</span>
                  </h2>
                  <p className="text-gray-400">기초 산술부터 고급 미적분까지, 탄탄한 수학적 사고력을 길러드립니다.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { value: "elementary", title: "초등 수학 (1-5학년)", content: "사칙연산, 수 감각, 기초 기하학, 문장제 문제에 중점을 둡니다. 학생들이 숫자와 기본 논리에 익숙해지도록 합니다." },
                    { value: "middle", title: "예비 대수 & 대수 I (6-8학년)", content: "변수, 방정식, 함수, 그래프에 대한 소개. 대수적 사고와 문제 해결 전략을 강조합니다." },
                    { value: "high", title: "기하학, 대수 II & 예비 미적분", content: "증명, 삼각함수, 다항식, 복소수를 포함한 고급 주제. AP 미적분과 표준화 시험 준비." },
                    { value: "advanced", title: "AP 미적분 AB/BC", content: "극한, 미분, 적분, 급수를 다루는 대학 수준의 미적분. AP 시험을 위한 철저한 연습." }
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
                    과학 <span className="text-[#9d4edd]">프로그램</span>
                  </h2>
                  <p className="text-gray-400">생물학, 화학, 물리학에서의 탐구 및 탐구 기반 학습.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { value: "general", title: "일반 과학 (4-8학년)", content: "지구, 생명, 물리 과학에 대한 통합적 접근. 실험과 관찰을 통한 학습." },
                    { value: "biology", title: "생물학 & AP 생물학", content: "생물체, 세포, 유전학, 진화, 생태학 연구. 실험 작업과 상세한 분석." },
                    { value: "chemistry", title: "화학 & AP 화학", content: "원자 구조, 결합, 화학양론, 열역학. 정량 분석과 화학 원리에 중점." },
                    { value: "physics", title: "물리학 & AP 물리학", content: "역학, 전기, 자기, 파동. 물리적 현상의 수학적 모델링." }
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
                    영어 & <span className="text-[#ff00aa]">언어 예술</span>
                  </h2>
                  <p className="text-gray-400">비판적 읽기, 설득력 있는 글쓰기, 어휘 발달.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card variant="glass" className="hover-lift">
                    <CardHeader>
                      <CardTitle className="text-white">독해력</CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-400">
                      복잡한 텍스트 분석, 주제 이해, 추론을 위한 전략. 고전 및 현대 문학 노출.
                    </CardContent>
                  </Card>
                  <Card variant="glass" className="hover-lift">
                    <CardHeader>
                      <CardTitle className="text-white">작문 & 문법</CardTitle>
                    </CardHeader>
                    <CardContent className="text-gray-400">
                      문장 구조부터 에세이 작성까지. 명확성, 일관성, 논증에 중점. 창작 및 학술 작문 트랙.
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Test Prep Tab */}
              <TabsContent value="prep" className="space-y-8 animate-in fade-in-50 duration-500">
                <div className="text-center mb-8">
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">
                    표준화 <span className="text-[#00ff88]">시험 준비</span>
                  </h2>
                  <p className="text-gray-400">SAT, ACT, SSAT, ISEE를 위한 맞춤형 전략.</p>
                </div>
                <Card className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border border-white/10">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#00ff88]">SAT & ACT</h3>
                        <ul className="space-y-3 text-gray-300">
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> 전체 모의고사</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> 개인별 점수 분석</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> 시간 관리 전략</li>
                          <li className="flex items-center gap-2"><Check className="text-[#00ff88]" size={18} /> 집중 부트캠프 가능</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-2xl mb-4 text-[#00f0ff]">입학 상담</h3>
                        <p className="text-gray-400 mb-4">
                          시험 준비를 넘어, 에세이 편집과 인터뷰 준비를 포함한 전체 지원 과정을 안내해 드립니다.
                        </p>
                        <Button asChild variant="neon" className="w-full">
                          <Link to="/ko/contact">상담 예약</Link>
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
            유연한 <span className="text-[#00f0ff]">수업 형태</span>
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
                  <CardTitle className="text-2xl font-bold text-white">소그룹 수업</CardTitle>
                  <CardDescription className="text-gray-400">협력적 학습 환경</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> 클래스당 3-6명</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> 또래 상호작용 및 토론</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> 체계적인 커리큘럼 진도</li>
                    <li className="flex items-center gap-3"><Check className="text-[#00f0ff]" size={18} /> 더 저렴한 옵션</li>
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
                  <CardTitle className="text-2xl font-bold text-white">1:1 개인 과외</CardTitle>
                  <CardDescription className="text-gray-400">완전 맞춤형 지도</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> 100% 개인화된 커리큘럼</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> 유연한 스케줄</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> 특정 약점 집중 보완</li>
                    <li className="flex items-center gap-3"><Check className="text-[#9d4edd]" size={18} /> 가속화된 학습 진도</li>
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
