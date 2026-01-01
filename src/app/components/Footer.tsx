import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, GraduationCap, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0f] text-white pt-16 pb-8 font-body border-t border-white/5">
      {/* Decorative top border with gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#00f0ff] to-[#9d4edd]">
                <GraduationCap size={24} className="text-[#0a0a0f]" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white leading-none tracking-wider">NEWTON</span>
                <span className="font-heading font-semibold text-xs text-[#00f0ff] leading-none tracking-[0.3em]">SCHOOL</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Understanding principles makes everything easier. We foster true intellectual growth and problem-solving skills for future leaders.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-[#00f0ff]/10 hover:border-[#00f0ff]/30 hover:text-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-[#ff00aa]/10 hover:border-[#ff00aa]/30 hover:text-[#ff00aa] hover:shadow-[0_0_15px_rgba(255,0,170,0.2)] transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-[#9d4edd]/10 hover:border-[#9d4edd]/30 hover:text-[#9d4edd] hover:shadow-[0_0_15px_rgba(157,78,221,0.2)] transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-[#00f0ff]">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <NavLink to="/about" className="hover:text-[#00f0ff] hover:pl-2 transition-all duration-300">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/curriculum" className="hover:text-[#00f0ff] hover:pl-2 transition-all duration-300">
                  Curriculum
                </NavLink>
              </li>
              <li>
                <NavLink to="/facilities" className="hover:text-[#00f0ff] hover:pl-2 transition-all duration-300">
                  Our Facilities
                </NavLink>
              </li>
              <li>
                <NavLink to="/success-stories" className="hover:text-[#00f0ff] hover:pl-2 transition-all duration-300">
                  Success Stories
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="hover:text-[#00f0ff] hover:pl-2 transition-all duration-300">
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-[#00f0ff]">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3 group">
                <MapPin size={20} className="text-[#00f0ff] shrink-0 mt-1 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all" />
                <span className="group-hover:text-white transition-colors">2175 Lemoine Ave #304,<br />Fort Lee, NJ 07024</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone size={20} className="text-[#00f0ff] shrink-0 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all" />
                <span className="group-hover:text-white transition-colors font-mono">(201) 252-7252</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail size={20} className="text-[#00f0ff] shrink-0 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all" />
                <span className="group-hover:text-white transition-colors">Kenny@newtonschool.net</span>
              </li>
              <li className="flex items-start gap-3 group">
                <Clock size={20} className="text-[#00f0ff] shrink-0 mt-1 group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all" />
                <div className="flex flex-col group-hover:text-white transition-colors">
                  <span>Mon-Fri: 3PM - 9PM</span>
                  <span>Sat: 10AM - 6PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-[#00f0ff]">Location</h4>
            <div className="rounded-2xl overflow-hidden h-40 bg-[#12121a] border border-white/10 relative group cursor-pointer hover:border-[#00f0ff]/30 transition-all duration-300">
              <div className="absolute inset-0 bg-[#12121a] flex items-center justify-center group-hover:opacity-0 transition-opacity z-10">
                <MapPin className="text-[#00f0ff] opacity-50" size={32} />
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.558368943644!2d-73.96886492415135!3d40.86632497137107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6d0b64c0001%3A0x6c00000000000000!2s2175%20Lemoine%20Ave%20%23304%2C%20Fort%20Lee%2C%20NJ%2007024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{border:0}}
                allowFullScreen={true}
                loading="lazy"
                className="opacity-50 group-hover:opacity-80 transition-opacity"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} <span className="text-[#00f0ff]">Newton School</span>. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <NavLink to="/policy" className="hover:text-[#00f0ff] transition-colors">Privacy Policy</NavLink>
            <NavLink to="/policy" className="hover:text-[#00f0ff] transition-colors">Terms of Service</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
