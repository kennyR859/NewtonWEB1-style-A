import React, { useState } from 'react';
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { X, ZoomIn, Wifi, Coffee, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1762512346990-22d810fe4252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Quiet Study Library" },
  { src: "https://images.unsplash.com/photo-1736066331063-3dcc2b02713f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Collaborative Classrooms" },
  { src: "https://images.unsplash.com/photo-1562774053-701939374585?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Student Lounge" },
  { src: "https://images.unsplash.com/photo-1598981493997-718839884648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Computer Lab" },
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Seminar Room" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", caption: "Individual Study Pods" }
];

export default function Facilities() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Our Facilities</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            A modern, comfortable environment designed to maximize focus and learning.
          </p>
        </div>
      </div>

      <section className="py-12 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Campus-wide connectivity for digital learning." },
              { icon: Monitor, title: "Modern Tech", desc: "Interactive smart boards and computer labs." },
              { icon: Coffee, title: "Student Lounge", desc: "Relaxing areas for breaks and casual study." }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="bg-blue-50 text-[#2563EB] p-3 rounded-lg">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#1E3A5F]">{item.title}</h3>
                  <p className="text-sm text-[#64748B]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
            <Masonry gutter="24px">
              {PHOTOS.map((photo, i) => (
                <div
                  key={i}
                  className="relative group rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all"
                  onClick={() => setSelectedImage(photo.src)}
                >
                  <img src={photo.src} alt={photo.caption} className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ZoomIn className="text-white" size={32} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white font-medium">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-4 right-4 text-white hover:text-gray-300">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
