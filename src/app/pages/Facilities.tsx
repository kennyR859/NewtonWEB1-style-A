import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { X, ZoomIn, Wifi, Coffee, Monitor } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1762512346990-22d810fe4252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Quiet Study Library" },
  { src: "https://images.unsplash.com/photo-1736066331063-3dcc2b02713f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Collaborative Classrooms" },
  { src: "https://images.unsplash.com/photo-1562774053-701939374585?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Student Lounge" },
  { src: "https://images.unsplash.com/photo-1598981493997-718839884648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Computer Lab" },
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Seminar Room" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Individual Study Pods" }
];

const FEATURES = [
  { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Campus-wide connectivity for digital learning.", color: "#00f0ff" },
  { icon: Monitor, title: "Modern Tech", desc: "Interactive smart boards and computer labs.", color: "#9d4edd" },
  { icon: Coffee, title: "Student Lounge", desc: "Relaxing areas for breaks and casual study.", color: "#ff00aa" }
];

export default function Facilities() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
            Our <span className="text-[#9d4edd]">Facilities</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A modern, comfortable environment designed to maximize focus and learning.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card variant="glass" className="hover-lift">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        backgroundColor: `${item.color}15`,
                        boxShadow: `0 0 20px ${item.color}30`
                      }}
                    >
                      <item.icon size={24} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-white">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
            <Masonry gutter="24px">
              {PHOTOS.map((photo, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group rounded-2xl overflow-hidden cursor-pointer border border-white/10"
                  onClick={() => setSelectedImage(photo.src)}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00f0ff]/20 p-4 rounded-full backdrop-blur-sm border border-[#00f0ff]/50">
                      <ZoomIn className="text-[#00f0ff]" size={24} />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0a0f] to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white font-medium">{photo.caption}</p>
                  </div>
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#0a0a0f]/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-4 right-4 text-[#00f0ff] hover:text-white transition-colors p-2 rounded-full bg-white/5 border border-white/10">
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              className="max-w-full max-h-[90vh] rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.2)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
