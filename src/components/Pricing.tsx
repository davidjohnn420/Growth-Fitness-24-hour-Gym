import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Basic Membership',
    price: '39',
    period: '/month',
    description: 'Perfect for those who just want to come in and train.',
    features: [
      '24/7 Gym Access',
      'Full use of cardio & weights',
      'Locker room access',
      'Free Wi-Fi',
      'Month-to-month contract',
    ],
    recommended: false,
    cta: 'Join Basic',
  },
  {
    name: 'Premium Membership',
    price: '69',
    period: '/month',
    description: 'Our most popular plan with access to all classes and amenities.',
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      '1 Free Personal Training session/mo',
      'Guest passes (2/month)',
      'Towel service',
      'Nutrition consultation',
    ],
    recommended: true,
    cta: 'Join Premium',
  },
  {
    name: 'Personal Training',
    price: '199',
    period: '/month',
    description: 'Dedicated coaching to guarantee you hit your fitness goals.',
    features: [
      'Everything in Premium',
      '4 Personal Training sessions/mo',
      'Customized workout plan',
      'Weekly progress check-ins',
      'Priority class booking',
      'Exclusive PT area access',
    ],
    recommended: false,
    cta: 'Start Training',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Membership <span className="text-orange-500">Plans</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-400"
          >
            Simple, transparent pricing. No hidden fees. Choose the plan that fits your goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col h-full ${
                plan.recommended
                  ? 'bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-orange-500 shadow-2xl shadow-orange-500/20 scale-105 z-10'
                  : 'bg-zinc-900/50 border border-zinc-800'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg">
                  <Star className="w-4 h-4 fill-white" />
                  Recommended
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">{plan.name}</h3>
                <p className="text-zinc-400 text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">${plan.price}</span>
                <span className="text-zinc-400 font-medium">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.recommended ? 'text-orange-500' : 'text-zinc-500'}`} />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center py-4 rounded-xl font-bold transition-all uppercase tracking-wider text-sm ${
                  plan.recommended
                    ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-orange-500/50'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
