import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const STORIES = [
  {
    id: 1,
    name: "Sarah Kim",
    category: "admission",
    university: "Harvard University",
    major: "Computer Science",
    year: "2024",
    quote: "Newton School taught me how to think, not just how to test. That made all the difference.",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 2,
    name: "David Park",
    category: "improvement",
    title: "SAT Score Improvement",
    stats: "1200 → 1560",
    quote: "I never thought I could break 1500. The personalized coaching was incredible.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 3,
    name: "Emily Chen",
    category: "admission",
    university: "MIT",
    major: "Engineering",
    year: "2023",
    quote: "The math program here is world-class. It prepared me perfectly for engineering.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 4,
    name: "Michael Lee",
    category: "improvement",
    title: "ACT Score Improvement",
    stats: "26 → 35",
    quote: "The strategies they taught me were game-changers. I finished sections with time to spare.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 5,
    name: "Jessica Wu",
    category: "admission",
    university: "Princeton",
    major: "Economics",
    year: "2024",
    quote: "They helped me craft a story for my application that was authentically me.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=300&q=80"
  },
  {
    id: 6,
    name: "Daniel Cho",
    category: "testimonial",
    role: "Parent",
    quote: "My son's confidence soared after just one semester. The teachers truly care.",
    rating: 5,
    image: null
  }
];

const filterButtons = [
  { key: 'all', label: 'All Stories', color: '#00f0ff' },
  { key: 'admission', label: 'College Admissions', color: '#9d4edd' },
  { key: 'improvement', label: 'Score Improvements', color: '#00ff88' },
  { key: 'testimonial', label: 'Testimonials', color: '#ff00aa' }
];

export default function SuccessStories() {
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
            Success <span className="text-[#00ff88]">Stories</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Celebrating the achievements of our dedicated students.
          </p>
        </div>
      </div>

      {/* University Logos */}
      <div className="border-y border-white/10 py-12 bg-[#12121a]/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-8">Trusted by students admitted to</p>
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
                              {story.category === 'admission' ? `Class of ${story.year}` :
                                story.category === 'improvement' ? 'Student' : story.role}
                            </p>
                          </div>
                        </div>

                        {/* Admission Badge */}
                        {story.category === 'admission' && (
                          <div className="bg-[#9d4edd]/10 border border-[#9d4edd]/30 p-4 rounded-xl mb-4">
                            <div className="flex items-center gap-2 text-[#9d4edd] font-bold mb-1">
                              <Award size={18} />
                              <span>Accepted to</span>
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
