import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "Great gym that has good equipment! It is always so clean and organized every time I go.",
    author: "Sarah M.",
    role: "Member since 2022",
    rating: 5,
  },
  {
    text: "Small town gym, that's got nearly every piece of equipment you'd need for an amazing workout, always kept clean.",
    author: "Mike T.",
    role: "Member since 2021",
    rating: 5,
  },
  {
    text: "Good gym to train every day. The 24/7 access is a lifesaver for my crazy work schedule.",
    author: "Jessica R.",
    role: "Member since 2023",
    rating: 4.9,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-900 relative overflow-hidden">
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
              Member <span className="text-orange-500">Stories</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-400"
            >
              Don't just take our word for it. See what our community has to say about training at Growth Fitness.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 bg-zinc-950 px-6 py-4 rounded-2xl border border-zinc-800"
          >
            <div className="text-4xl font-black text-white">4.9</div>
            <div className="flex flex-col">
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>
              <span className="text-sm text-zinc-400 font-medium">Based on 20+ reviews</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800/50 relative group hover:border-orange-500/50 transition-colors"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-zinc-800 group-hover:text-orange-500/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>
              
              <p className="text-zinc-300 text-lg leading-relaxed mb-8 italic relative z-10">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-white uppercase">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wide">{testimonial.author}</h4>
                  <p className="text-zinc-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
