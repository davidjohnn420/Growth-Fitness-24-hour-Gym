import { Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 pt-24 pb-12 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Pre-Footer CTA */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-12 mb-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
              Ready to Transform Your Life?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto font-medium">
              Join Growth Fitness today and get access to our state-of-the-art facility 24/7. Your first workout is on us.
            </p>
            <a
              href="#pricing"
              className="inline-block bg-white text-orange-600 hover:bg-zinc-100 px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 uppercase tracking-wider text-sm"
            >
              Start Your Journey
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <img 
                src="https://i.ibb.co/FbPs32Lq/2026-03-13-02-19-35-Window-removebg-preview.png" 
                alt="Growth Fitness Logo" 
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Your local 24/7 gym in Oakwood, Ohio. Clean, strong, and always open. We're dedicated to helping you reach your fitness goals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-orange-500 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-orange-500 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-orange-500 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wide mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-zinc-400 hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="#classes" className="text-zinc-400 hover:text-orange-500 transition-colors">Programs</a></li>
              <li><a href="#trainers" className="text-zinc-400 hover:text-orange-500 transition-colors">Trainers</a></li>
              <li><a href="#pricing" className="text-zinc-400 hover:text-orange-500 transition-colors">Memberships</a></li>
              <li><a href="#timetable" className="text-zinc-400 hover:text-orange-500 transition-colors">Schedule</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wide mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-zinc-400 hover:text-orange-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">Gym Rules</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wide mb-6">Newsletter</h4>
            <p className="text-zinc-400 mb-4">Subscribe to get the latest fitness tips and gym updates.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold transition-colors uppercase tracking-wider text-sm"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Growth Fitness 24 Hour Gym. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-orange-500 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
