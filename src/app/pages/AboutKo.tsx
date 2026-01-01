import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award, Target, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const PRINCIPAL_IMAGE = "https://images.unsplash.com/photo-1674916974247-64a74f1ee042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlZHVjYXRpb24lMjBwcmluY2lwYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzEyNjA2NXww&ixlib=rb-4.1.0&q=80&w=1080";

export default function AboutKo() {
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
            <span className="text-[#00f0ff]">뉴턴스쿨</span> 소개
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            2008년부터 지적 성장과 인성 발달을 위해 헌신해 온 교육기관입니다.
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
                  alt="케니 원장"
                  className="rounded-2xl w-full object-cover aspect-[3/4] relative z-10 border border-white/10"
                />
              </div>
              <div className="mt-6 text-center md:text-left">
                <h3 className="font-heading font-bold text-2xl text-white">케니 리 박사</h3>
                <p className="text-[#00f0ff] font-medium">원장 & 설립자</p>
              </div>
            </div>
            <div className="md:w-2/3 space-y-6">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                <span className="text-[#9d4edd]">원장</span>의 인사말
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  뉴턴스쿨에 오신 것을 환영합니다. 지난 15년 이상, 우리는 단순하지만 강력한 교육 철학에 전념해 왔습니다:
                  <strong className="text-[#00f0ff]"> "원리를 이해하면 모든 것이 쉬워진다."</strong>
                </p>
                <p>
                  오늘날 빠르게 변화하는 교육 환경에서 학생들은 종종 근본적인 개념을 진정으로 이해하지 못한 채 사실과 공식을 암기하도록 강요받습니다. 이러한 접근 방식은 단기적인 결과를 가져올 수 있지만, 고등 교육과 그 이후의 엄격한 도전에 대비하는 데는 실패합니다.
                </p>
                <p>
                  뉴턴스쿨에서는 다른 접근 방식을 취합니다. 우리는 모든 과목에 대한 깊은 개념적 이해를 구축하는 데 중점을 둡니다. 우리는 학생들이 "무엇"뿐만 아니라 "왜"와 "어떻게"를 묻도록 격려합니다. 기본 원리를 마스터함으로써 우리 학생들은 어떤 문제든 해결할 수 있는 비판적 사고력과 지적 자신감을 발달시킵니다.
                </p>
                <p>
                  우리의 목표는 단순히 학생들이 높은 점수를 받도록 돕는 것이 아니라, 독립적인 사고와 혁신이 가능한 평생 학습자가 되도록 돕는 것입니다. 발견과 성장의 여정에 함께하시기 바랍니다.
                </p>
              </div>
              <Card variant="glass" className="p-6 flex gap-4">
                <Quote className="text-[#00f0ff] shrink-0" size={32} />
                <p className="italic text-white font-medium text-lg">
                  "교육은 양동이를 채우는 것이 아니라, 불을 지피는 것이다."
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
            <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-4 block">우리의 가치</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">미션 & 가치</h2>
            <p className="text-gray-400 text-lg">우리는 탁월함, 진실성, 그리고 학생 성공에 대한 헌신으로 이끌립니다.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "우리의 미션",
                desc: "학생들에게 최고의 대학에서 성공하고 책임감 있는 글로벌 시민이 되기 위한 지식, 기술, 인성을 갖추도록 합니다.",
                color: "#00f0ff"
              },
              {
                icon: Heart,
                title: "학생 중심",
                desc: "모든 학생은 독특합니다. 우리는 개별 필요와 학습 스타일에 맞게 교육 방법을 맞춤화합니다.",
                color: "#9d4edd"
              },
              {
                icon: Award,
                title: "탁월함",
                desc: "우리는 학업 진실성과 개인적 성취의 가장 높은 기준을 우리 자신과 학생들에게 적용합니다.",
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
            우리의 <span className="text-[#00f0ff]">역사</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#00f0ff] before:via-[#9d4edd] before:to-[#ff00aa]">
            {[
              { year: "2008", title: "뉴턴스쿨 설립", desc: "NJ 포트리에서 프리미엄 교육을 위한 비전으로 설립되었습니다." },
              { year: "2012", title: "커리큘럼 확장", desc: "전문 SAT/ACT 준비반과 고급 과학 과정을 추가했습니다." },
              { year: "2018", title: "새 시설", desc: "증가하는 학생 수를 수용하기 위해 현재의 현대적 시설로 이전했습니다." },
              { year: "2023", title: "100명 이상 아이비리그 합격", desc: "100명 이상의 학생이 아이비리그 대학에 합격한 이정표를 달성했습니다." }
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
