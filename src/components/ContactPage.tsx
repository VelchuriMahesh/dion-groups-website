"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="relative z-20 bg-[#0a0a0a] min-h-screen pt-40 pb-20 px-6 md:px-12 overflow-hidden" id="contact">
      {/* Cinematic Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header / Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center md:text-left"
        >
          <nav className="flex justify-center md:justify-start items-center gap-2 text-blue-500 font-mono text-xs uppercase tracking-widest mb-4">
            <span>Home</span>
            <span className="w-4 h-[1px] bg-white/20"></span>
            <span className="text-gray-500">Contact</span>
          </nav>
          <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter">
            GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">TOUCH.</span>
          </h1>
        </motion.div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: <Phone size={24} />, title: "Call Us", detail: "9502806740", sub: "7306433688" },
            { icon: <MapPin size={24} />, title: "Location", detail: "150, 1, Infantry Rd, Bengaluru", sub: "opp. Commissioner Office" },
            { icon: <Mail size={24} />, title: "Official Email", detail: "Diondigital@gmail.com", sub: "24/7 Support" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 glass hover:bg-white/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-2">{item.title}</h4>
              <p className="text-white font-bold text-lg mb-1">{item.detail}</p>
              <p className="text-gray-500 text-sm">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="p-10 rounded-4xl bg-white/5 border border-white/10 glass relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-2">Book Appointment</h3>
              <p className="text-gray-400 mb-8">Have questions? Let's build your revenue engine.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Name" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                  <input type="email" placeholder="Email*" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <input type="text" placeholder="Phone" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                <textarea rows={4} placeholder="Tell Us About Project *" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
                
                <button className="w-full py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-3">
                  Book Now <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>

          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="h-full min-h-[500px] rounded-4xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000 group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.825633145455!2d77.59392277594511!3d12.982999414592003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae166412803621%3A0x7d63604f3d1787c8!2s150%2C%20Infantry%20Rd%2C%20Vasanth%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:scale-105 transition-transform duration-1000"
            ></iframe>
          </motion.div>
        </div>

        {/* Footer Quick Links */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-20 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12"
        >
          <div>
            <h5 className="text-white font-bold mb-6 italic">Useful Link</h5>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">About Us</li>
              <li className="hover:text-blue-400 cursor-pointer">Careers</li>
              <li className="hover:text-blue-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-blue-400 cursor-pointer">Help Desk</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 italic">Services</h5>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li className="hover:text-blue-400 cursor-pointer">Performance Marketing</li>
              <li className="hover:text-blue-400 cursor-pointer">D2C Scaling</li>
              <li className="hover:text-blue-400 cursor-pointer">Lead Generation</li>
            </ul>
          </div>
          <div className="col-span-2">
            <h5 className="text-white font-bold mb-6 italic">Get Subscribed!</h5>
            <div className="flex gap-2">
               <input type="email" placeholder="Enter your e-mail" className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none" />
               <button className="px-6 py-3 bg-blue-600 rounded-xl font-bold">Join</button>
            </div>
            <p className="mt-8 text-gray-600 text-xs">Copyright 2026 Diondigital. All Rights Reserved by Dion Group</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}