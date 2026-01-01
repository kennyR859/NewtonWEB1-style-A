import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, GraduationCap, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white pt-16 pb-8 font-ui">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none">Newton</span>
                <span className="font-heading font-semibold text-sm text-[#059669] leading-none tracking-widest">SCHOOL</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Understanding principles makes everything easier. We foster true intellectual growth and problem-solving skills for future leaders.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#2563EB] transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#E1306C] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-[#1DA1F2] transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-300">
              <li><NavLink to="/about" className="hover:text-[#059669] transition-colors">About Us</NavLink></li>
              <li><NavLink to="/curriculum" className="hover:text-[#059669] transition-colors">Curriculum</NavLink></li>
              <li><NavLink to="/facilities" className="hover:text-[#059669] transition-colors">Our Facilities</NavLink></li>
              <li><NavLink to="/success-stories" className="hover:text-[#059669] transition-colors">Success Stories</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-[#059669] transition-colors">Contact Us</NavLink></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#059669] shrink-0 mt-1" />
                <span>2175 Lemoine Ave #304,<br />Fort Lee, NJ 07024</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#059669] shrink-0" />
                <span>(201) 252-7252</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#059669] shrink-0" />
                <span>Kenny@newtonschool.net</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-[#059669] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span>Mon-Fri: 3PM - 9PM</span>
                  <span>Sat: 10AM - 6PM</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Location</h4>
            <div className="rounded-xl overflow-hidden h-40 bg-gray-700 relative group cursor-pointer">
              <div className="absolute inset-0 bg-slate-600 flex items-center justify-center group-hover:bg-slate-500 transition-colors">
                <MapPin className="text-white opacity-50" size={32} />
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.558368943644!2d-73.96886492415135!3d40.86632497137107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6d0b64c0001%3A0x6c00000000000000!2s2175%20Lemoine%20Ave%20%23304%2C%20Fort%20Lee%2C%20NJ%2007024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{border:0}}
                allowFullScreen={true}
                loading="lazy"
                className="opacity-70 hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Newton School. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <NavLink to="/policy" className="hover:text-white transition-colors">Privacy Policy</NavLink>
            <NavLink to="/policy" className="hover:text-white transition-colors">Terms of Service</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
