import { motion } from 'motion/react';
import { Clock, Users, Sparkles, Dumbbell, MapPin } from 'lucide-react';

const features = [
  {
    icon: <Clock className="w-8 h-8 text-orange-500" />,
    title: 'Open 24 Hours',
    description: 'Train on your schedule. Our facility is accessible 24/7 for ultimate flexibility.',
  },
  {
    icon: <Users className="w-8 h-8 text-orange-500" />,
    title: 'Friendly Environment',
    description: 'A welcoming, small-town atmosphere where everyone feels comfortable training.',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-orange-500" />,
    title: 'Clean & Organized',
    description: 'We pride ourselves on maintaining a spotless facility for your health and safety.',
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-orange-500" />,
    title: 'Quality Equipment',
    description: 'Top-tier machines and free weights for everyday training and serious athletes.',
  },
  {
    icon: <MapPin className="w-8 h-8 text-orange-500" />,
    title: 'Convenient Location',
    description: 'Located right in the heart of Oakwood, making it easy to fit fitness into your day.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Why Choose <span className="text-orange-500">Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-400"
          >
            Experience the difference of a gym that puts its members first. From our spotless facility to our 24/7 access, we're built for your success.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800/50 p-8 rounded-2xl hover:bg-zinc-800/50 transition-colors group"
            >
              <div className="bg-zinc-950 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-zinc-800">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
          
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-2xl flex flex-col justify-center items-start relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">Ready to start?</h3>
              <p className="text-white/90 mb-6 font-medium">Join the Oakwood fitness community today.</p>
              <a
                href="#pricing"
                className="bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:bg-zinc-100 transition-colors inline-flex items-center gap-2"
              >
                View Plans
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
