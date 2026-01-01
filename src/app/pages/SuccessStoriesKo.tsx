import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const STORIES = [
  {
    id: 1,
    name: "김사라",
    category: "admission",
    university: "하버드 대학교",
    major: "컴퓨터 과학",
    year: "2024",
    quote: "뉴턴스쿨은 시험을 치는 법이 아니라 생각하는 법을 가르쳐 주었습니다. 그것이 모든 차이를 만들었어요.",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 2,
    name: "박데이비드",
    category: "improvement",
    title: "SAT 점수 향상",
    stats: "1200 → 1560",
    quote: "1500점을 넘을 수 있을 거라고는 생각도 못 했어요. 개인화된 코칭이 정말 놀라웠습니다.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 3,
    name: "첸에밀리",
    category: "admission",
    university: "MIT",
    major: "공학",
    year: "2023",
    quote: "여기 수학 프로그램은 세계 최고 수준입니다. 공학을 위해 완벽하게 준비시켜 주었어요.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 4,
    name: "이마이클",
    category: "improvement",
    title: "ACT 점수 향상",
    stats: "26 → 35",
    quote: "그들이 가르쳐준 전략은 게임 체인저였습니다. 시간이 남도록 섹션을 끝낼 수 있었어요.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 5,
    name: "우제시카",
    category: "admission",
    university: "프린스턴",
    major: "경제학",
    year: "2024",
    quote: "그들은 진정한 나를 보여주는 지원서 스토리를 만드는 것을 도와주었습니다.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 6,
    name: "조다니엘",
    category: "testimonial",
    role: "학부모",
    quote: "아들의 자신감이 한 학기 만에 급상승했습니다. 선생님들이 정말 관심을 가져주세요.",
    rating: 5,
    image: null
  }
];

const filterButtons = [
  { key: 'all', label: '전체 스토리', color: '#00f0ff' },
  { key: 'admission', label: '대학 합격', color: '#9d4edd' },
  { key: 'improvement', label: '점수 향상', color: '#00ff88' },
  { key: 'testimonial', label: '후기', color: '#ff00aa' }
];

export default function SuccessStoriesKo() {
  const [filter, setFilter] = useState<'all' | 'admission' | 'improvement' | 'testimonial'>('all');

  const filteredStories = STORIES.filter(story => filter === 'all' || story.category === filter);

  return (
    <div className="font-body text-gray-300 bg-[#0a0a0f]">
      {/* Hero Section */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00ff88]/10 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4 text-white"
          >
            성공 <span className="text-[#00ff88]">스토리</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            헌신적인 학생들의 성취를 축하합니다.
          </p>
        </div>
      </div>

      {/* University Logos */}
      <div className="border-y border-white/10 py-12 bg-[#12121a]/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-8">합격생들이 입학한 대학</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { name: "HARVARD", color: "#A51C30" },
              { name: "MIT", color: "#A31F34" },
              { name: "PRINCETON", color: "#E77500" },
              { name: "YALE", color: "#00356B" },
              { name: "CORNELL", color: "#C90016" },
              { name: "COLUMBIA", color: "#003B5C" }
            ].map((uni, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 1, scale: 1.05 }}
                className="text-2xl font-serif font-bold transition-all cursor-default"
                style={{ color: uni.color }}
              >
                {uni.name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Stories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filter Buttons */}
          <div className="flex justify-center mb-12 flex-wrap gap-4">
            {filterButtons.map((btn) => (
              <Button
                key={btn.key}
                variant={filter === btn.key ? "neonFilled" : "glass"}
                onClick={() => setFilter(btn.key as any)}
                className={filter === btn.key ? "" : "hover:border-white/30"}
                style={filter === btn.key ? { backgroundColor: btn.color, color: '#0a0a0f' } : {}}
              >
                {btn.label}
              </Button>
            ))}
          </div>

          {/* Story Cards */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredStories.map((story) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={story.id}
                >
                  <Card variant="glass" className="h-full hover-lift overflow-hidden">
                    <CardContent className="p-0">
                      <div className="p-8 space-y-4">
                        {/* Profile */}
                        <div className="flex items-center gap-4 mb-4">
                          {story.image ? (
                            <div className="relative">
                              <div className="absolute -inset-1 bg-gradient-to-r from-[#00f0ff] to-[#9d4edd] rounded-full blur-sm opacity-50" />
                              <img
                                src={story.image}
                                alt={story.name}
                                className="relative w-16 h-16 rounded-full object-cover border-2 border-white/20"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-[#00f0ff]/10 flex items-center justify-center text-[#00f0ff] font-bold text-xl border border-[#00f0ff]/30">
                              {story.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h3 className="font-heading font-bold text-lg text-white">{story.name}</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                              {story.category === 'admission' ? `${story.year}년 졸업` :
                                story.category === 'improvement' ? '학생' : story.role}
                            </p>
                          </div>
                        </div>

                        {/* Admission Badge */}
                        {story.category === 'admission' && (
                          <div className="bg-[#9d4edd]/10 border border-[#9d4edd]/30 p-4 rounded-xl mb-4">
                            <div className="flex items-center gap-2 text-[#9d4edd] font-bold mb-1">
                              <Award size={18} />
                              <span>합격</span>
                            </div>
                            <p className="font-heading font-bold text-xl text-white">{story.university}</p>
                            <p className="text-sm text-gray-400">{story.major}</p>
                          </div>
                        )}

                        {/* Score Improvement */}
                        {story.category === 'improvement' && (
                          <div className="bg-[#00ff88]/10 border border-[#00ff88]/30 p-4 rounded-xl mb-4">
                            <div className="flex items-center gap-2 text-[#00ff88] font-bold mb-1">
                              <TrendingUp size={18} />
                              <span>{story.title}</span>
                            </div>
                            <p className="font-heading font-bold text-2xl text-white font-mono">{story.stats}</p>
                          </div>
                        )}

                        {/* Testimonial Rating */}
                        {story.category === 'testimonial' && (
                          <div className="flex gap-1 text-[#ffaa00] mb-2">
                            {[...Array(story.rating)].map((_, i) => (
                              <Star key={i} size={16} fill="currentColor" />
                            ))}
                          </div>
                        )}

                        {/* Quote */}
                        <div className="relative">
                          <Quote className="absolute -top-2 -left-2 text-white/10" size={24} />
                          <p className="text-gray-400 italic relative z-10 pl-4">"{story.quote}"</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
