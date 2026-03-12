import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How does 24/7 access work?",
    answer: "Upon joining, you'll receive a secure key fob that grants you access to the facility at any time, day or night. Our gym is equipped with 24/7 video surveillance and emergency contact stations for your safety."
  },
  {
    question: "Do I have to sign a long-term contract?",
    answer: "No! We offer flexible month-to-month memberships. We believe our facility and community will keep you coming back, not a piece of paper."
  },
  {
    question: "What is included in the free trial?",
    answer: "Your free trial gives you full access to the gym floor, cardio equipment, and free weights for one day during staffed hours. You can also book a brief consultation with a trainer."
  },
  {
    question: "Are group classes included in my membership?",
    answer: "Group classes are included in our Premium Membership. Basic members can drop into classes for a small fee per session."
  },
  {
    question: "Do you have locker rooms and showers?",
    answer: "Yes, we have clean, fully equipped locker rooms with private showers, changing areas, and daily-use lockers available for all members."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-zinc-900 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Frequently Asked <span className="text-orange-500">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-400"
          >
            Got questions? We've got answers. If you don't see your question here, feel free to contact us.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-orange-500 transition-transform duration-300 shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-zinc-400 leading-relaxed border-t border-zinc-800/50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
