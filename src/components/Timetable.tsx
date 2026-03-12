import { motion } from 'motion/react';
import { Clock, CheckCircle2 } from 'lucide-react';

export default function Timetable() {
  return (
    <section id="timetable" className="py-24 bg-zinc-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6"
            >
              Train on <span className="text-orange-500">Your Schedule</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-400 mb-8 leading-relaxed"
            >
              We know life gets busy. That's why Growth Fitness is open 24 hours a day, 7 days a week, 365 days a year. Whether you're an early bird or a night owl, our doors are always open for you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4 mb-10"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
                <span className="text-zinc-300 font-medium text-lg">Secure key-fob entry</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
                <span className="text-zinc-300 font-medium text-lg">24/7 video surveillance</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
                <span className="text-zinc-300 font-medium text-lg">Well-lit parking lot</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
                <span className="text-zinc-300 font-medium text-lg">Emergency contact stations</span>
              </div>
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
            >
              Get Your Access Key
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-red-600 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl" />
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 relative z-10 shadow-2xl">
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-800">
                <div className="bg-orange-500/10 p-4 rounded-2xl">
                  <Clock className="w-10 h-10 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-wide">Facility Hours</h3>
                  <p className="text-orange-500 font-medium">Always Open</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 font-medium uppercase tracking-wider">Monday - Sunday</span>
                  <span className="text-white font-bold text-xl">24 Hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 font-medium uppercase tracking-wider">Holidays</span>
                  <span className="text-white font-bold text-xl">24 Hours</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <h4 className="text-white font-bold uppercase tracking-wide mb-4">Staffed Hours</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Mon - Fri</span>
                    <span className="text-zinc-300 font-medium">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Saturday</span>
                    <span className="text-zinc-300 font-medium">9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Sunday</span>
                    <span className="text-zinc-300 font-medium">Unstaffed</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
