import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Trophy, Star, CheckCircle, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { FleeingGraphics } from '../components/FleeingGraphics';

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

export default function HomeKo() {
  return (
    <div className="font-body text-gray-300 bg-[#050508] noise-overlay">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden scanlines">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="미래형 교실"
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
              <span className="text-sm text-[#00f0ff] font-semibold tracking-wider uppercase">미래 교육에 오신 것을 환영합니다</span>
            </motion.div>

            {/* Heading with Glitch Effect */}
            <motion.h1 variants={fadeInUp} className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
              <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">원리가 먼저,</span>
              <br />
              <span
                className="gradient-text-animated inline-block"
                data-text="성공이 따라옵니다"
              >
                성공이 따라옵니다
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              뉴턴스쿨에서는 단순히 정답을 가르치지 않습니다. 명문 대학이 요구하는 깊은 이해력과 비판적 사고력을 길러드립니다.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild variant="neonFilled" size="xl" className="rounded-xl">
                <Link to="/ko/contact" className="flex items-center gap-2">
                  상담 예약하기
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="neon" size="xl" className="rounded-xl">
                <Link to="/ko/curriculum">커리큘럼 보기</Link>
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
            { label: "경력 연수", value: "15+", icon: Target, color: "#00f0ff" },
            { label: "교육 학생 수", value: "500+", icon: Users, color: "#9d4edd" },
            { label: "대학 합격률", value: "98%", icon: Trophy, color: "#ff00aa" },
            { label: "학부모 만족도", value: "95%", icon: Star, color: "#00ff88" },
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
            <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-4 block">왜 우리인가</span>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mb-4">
              왜 뉴턴스쿨인가요?
            </h2>
            <p className="text-gray-400 text-lg">
              우리는 단순 암기를 넘어, 학업 우수성을 이끄는 근본 원리에 집중하는 학습 환경을 제공합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "깊은 이해",
                desc: "모든 개념의 '왜'에 집중하여 학생들이 고급 학습을 위한 탄탄한 기초를 쌓도록 합니다.",
                color: "#00f0ff"
              },
              {
                icon: Trophy,
                title: "검증된 결과",
                desc: "우리 학생들은 표준화 시험에서 지속적으로 최고 점수를 달성하고 명문 대학에 입학합니다.",
                color: "#9d4edd"
              },
              {
                icon: Users,
                title: "개인화된 관심",
                desc: "소규모 수업과 헌신적인 멘토십으로 모든 학생이 성장하는 데 필요한 관심을 받습니다.",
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
                  alt="학교 철학"
                  className="w-full object-cover aspect-[4/3]"
                />
              </div>
              {/* Quote Card */}
              <div className="absolute -bottom-6 -right-6 glass-card p-6 max-w-xs hidden md:block">
                <p className="font-heading font-bold text-white text-lg italic">
                  "교육은 사실의 학습이 아니라, 생각하도록 마음을 훈련하는 것이다."
                </p>
                <p className="text-[#00f0ff] text-sm mt-2">- 알버트 아인슈타인</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm">소개</span>
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight">
                <span className="text-[#9d4edd]">진정한 교육</span>을 통해
                미래의 리더를 육성합니다
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                뉴턴스쿨에서는 모든 학생이 배우는 것의 근본 원리를 이해할 때 뛰어날 수 있다고 믿습니다. 우리의 커리큘럼은 학생들에게 도전하고, 호기심을 장려하며, 학업 성공에 필요한 자신감을 길러주도록 설계되었습니다.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "검증된 실적을 가진 경험 많은 교육자",
                  "명문 대학 기준에 맞춘 커리큘럼",
                  "비판적 사고와 문제 해결에 집중"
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
                  <Link to="/ko/about">원장 소개</Link>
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
              <span className="text-[#00f0ff] font-bold tracking-widest uppercase text-sm mb-2 block">커리큘럼</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                모든 수준에 맞춘 맞춤 프로그램
              </h2>
            </div>
            <Button asChild variant="neon" className="rounded-xl">
              <Link to="/ko/curriculum" className="flex items-center gap-2">
                전체 프로그램 보기
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "초등학교",
                desc: "인터랙티브 학습을 통해 수학과 읽기의 탄탄한 기초를 다집니다.",
                tags: ["1-5학년", "수학", "영어"],
                color: "#00f0ff"
              },
              {
                title: "중학교",
                desc: "고등학교 준비를 위한 비판적 사고와 고급 문제 해결 능력을 발달시킵니다.",
                tags: ["6-8학년", "예비 대수", "과학"],
                color: "#9d4edd"
              },
              {
                title: "고등학교 & 시험 준비",
                desc: "SAT/ACT와 대학 수준 과정을 위한 철저한 준비.",
                tags: ["9-12학년", "SAT/ACT", "미적분"],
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
              당신의{' '}
              <span className="gradient-text-animated">
                잠재력
              </span>을 발휘할 준비가 되셨나요?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              오늘 상담을 예약하여 학업 목표와 뉴턴스쿨이 어떻게 도움을 드릴 수 있는지 논의하세요.
            </p>
            <Button asChild variant="neonFilled" size="xl" className="rounded-xl neon-glow">
              <Link to="/ko/contact" className="flex items-center gap-2">
                지금 시작하기
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
