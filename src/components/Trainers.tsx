import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Thorne',
    role: 'Head Coach',
    specialty: 'Powerlifting & Strength',
    bio: 'With over 10 years of experience, Marcus specializes in building raw strength and perfect form.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Conditioning Coach',
    specialty: 'HIIT & Functional Fitness',
    bio: 'Sarah brings high energy and intense conditioning routines to push you past your limits.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'David Chen',
    role: 'Personal Trainer',
    specialty: 'Weight Loss & Nutrition',
    bio: 'David combines tailored workout plans with nutritional guidance for sustainable results.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Strength Specialist',
    specialty: 'Bodybuilding & Hypertrophy',
    bio: 'Elena focuses on muscle growth, symmetry, and advanced bodybuilding techniques.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Meet Our <span className="text-orange-500">Trainers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-400"
          >
            Our expert coaches are here to guide, motivate, and push you to achieve your fitness goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-zinc-950"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80" />
                
                {/* Social Links Overlay */}
                <div className="absolute top-4 right-4 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="bg-zinc-900/80 p-2 rounded-full text-white hover:text-orange-500 hover:bg-zinc-800 transition-colors backdrop-blur-sm">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="bg-zinc-900/80 p-2 rounded-full text-white hover:text-orange-500 hover:bg-zinc-800 transition-colors backdrop-blur-sm">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="bg-zinc-900/80 p-2 rounded-full text-white hover:text-orange-500 hover:bg-zinc-800 transition-colors backdrop-blur-sm">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="p-6 relative z-10 -mt-12">
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">{trainer.name}</h3>
                <p className="text-orange-500 font-medium text-sm uppercase tracking-wider mb-3">{trainer.role}</p>
                <p className="text-zinc-400 text-sm mb-6 line-clamp-3">{trainer.bio}</p>
                <a
                  href="#contact"
                  className="block w-full text-center bg-zinc-800 hover:bg-orange-500 text-white py-3 rounded-lg font-bold transition-colors uppercase tracking-wider text-sm"
                >
                  Book a Session
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
