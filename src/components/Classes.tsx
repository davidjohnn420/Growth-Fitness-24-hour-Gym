import { motion } from 'motion/react';
import { Dumbbell, Activity, HeartPulse, Target, Shield, Flame } from 'lucide-react';

const programs = [
  {
    title: 'Strength Training',
    description: 'Build muscle and increase power with our extensive free weights and machines.',
    icon: <Dumbbell className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Functional Fitness',
    description: 'Improve your everyday movements with kettlebells, battle ropes, and plyo boxes.',
    icon: <Activity className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Cardio Conditioning',
    description: 'Boost endurance with our top-of-the-line treadmills, ellipticals, and rowers.',
    icon: <HeartPulse className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1887&auto=format&fit=crop',
  },
  {
    title: 'Personal Training',
    description: 'Get one-on-one guidance tailored specifically to your fitness goals.',
    icon: <Target className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Beginner Coaching',
    description: 'New to the gym? Learn the basics safely with our expert introductory sessions.',
    icon: <Shield className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop',
  },
  {
    title: 'Weight Loss Programs',
    description: 'Structured routines designed to maximize calorie burn and fat loss.',
    icon: <Flame className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
            >
              Training <span className="text-orange-500">Programs</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-400"
            >
              Whether you're a seasoned athlete or just starting out, we have the equipment and expertise to help you succeed.
            </motion.p>
          </div>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            href="#contact"
            className="hidden md:inline-flex items-center justify-center bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full font-bold transition-colors uppercase tracking-wider text-sm"
          >
            View Schedule
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-zinc-900"
            >
              <img
                src={program.image}
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center text-white mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {program.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">{program.title}</h3>
                <p className="text-zinc-300 mb-6 line-clamp-2">{program.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-orange-500 font-bold hover:text-orange-400 transition-colors uppercase tracking-wider text-sm"
                >
                  Learn More <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
