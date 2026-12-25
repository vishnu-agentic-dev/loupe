// Fixture: React triggers for the scan rules. The rule ID is named beside each trigger.
import { Sparkles, Zap } from 'lucide-react'; // I1 (Sparkles) and I2 (lucide)
import AOS from 'aos'; // M1
import { motion } from 'framer-motion';

AOS.init(); // M1: fade in on scroll

export function App() {
  return (
    <main className="bg-[#F4F1EA]">{/* K1: cream background */}
      <p className="text-xs uppercase tracking-widest">Eyebrow</p>{/* Y3: Tailwind eyebrow */}
      <h2 className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">Title</h2>{/* Y5, K2 */}
      <div className="animate-pulse" />{/* I3: pulse */}
      <div className="animate-ping" />{/* I3: ping */}
      <div className="backdrop-blur-md" />{/* K4 */}
      <div className="blur-3xl" />{/* K3 */}
      <div className="border-l-4 border-purple-500" />{/* K7 */}
      <button className="transition-all duration-500 outline-none hover:bg-gray-100">Save</button>{/* M2, M6, S6, M4 */}
      <motion.div whileInView={{ opacity: 1 }}>x</motion.div>{/* M1 */}
      <h2>✨ AI draft</h2>{/* I1, C6 */}
      <p className="text-justify leading-[22px] p-[13px] gap-[22px]">Justified</p>{/* Y10, Y11, L9 */}
      <p style={{ textAlign: 'justify', lineHeight: '22px', marginTop: '13px' }}>Inline</p>{/* Y10, Y11, L9 */}
      <span className="text-sm">a</span><span className="text-3xl">b</span>
    </main>
  );
}
