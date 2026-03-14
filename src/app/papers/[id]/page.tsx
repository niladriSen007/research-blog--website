'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function PaperDetail() {
  return (
    <motion.main 
      className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:px-8 bg-white dark:bg-slate-900 min-h-screen"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      {/* Header / Navigation */}
      <motion.div variants={fadeInUp} className="flex items-center pb-4 border-b border-slate-200 dark:border-slate-800 mb-6 justify-between">
        <Link href="/papers" className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 px-4 truncate">Research Paper</h2>
        <div className="flex gap-2 items-center justify-end">
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-transparent text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">bookmark</span>
          </button>
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-transparent text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </motion.div>

      {/* Paper Info Section */}
      <motion.div variants={fadeInUp} className="mb-8">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">Deep Learning</span>
          <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">NLP</span>
          <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">Transformer</span>
        </div>
        <h1 className="text-slate-900 dark:text-slate-100 text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Attention Is All You Need</h1>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/20 flex items-center justify-center rounded-full h-10 w-10 text-primary">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div className="flex flex-col">
            <p className="text-slate-900 dark:text-slate-100 text-sm font-semibold">Ashish Vaswani, Noam Shazeer, et al.</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">NeurIPS 2017 • 82,104 Citations</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-wider mb-3">Abstract</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800">
            The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and the decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.
          </p>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-xl mb-4 hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20"
        >
          <span className="material-symbols-outlined">download</span>
          Download PDF (2.4 MB)
        </motion.button>
      </motion.div>

      {/* PDF Viewer Mockup */}
      <motion.div variants={fadeInUp} className="bg-slate-100 dark:bg-slate-800/50 p-4 md:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-12">
        <div className="flex items-center justify-between mb-4 text-slate-600 dark:text-slate-400 px-1">
          <span className="text-sm font-semibold uppercase tracking-wider">Preview (15 Pages)</span>
          <button className="hover:text-primary transition-colors hover:bg-white dark:hover:bg-slate-800 p-1.5 rounded-lg">
            <span className="material-symbols-outlined text-xl">fullscreen</span>
          </button>
        </div>
        
        <div className="flex flex-col gap-6 overflow-y-auto max-h-[600px] bg-slate-200 dark:bg-slate-900 p-4 md:p-8 rounded-xl shadow-inner no-scrollbar items-center">
          {/* Page 1 */}
          <div className="bg-white max-w-2xl w-full aspect-[1/1.414] shadow-md hover:shadow-lg transition-shadow rounded flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col gap-6">
              <div className="h-6 w-3/4 bg-slate-200 rounded"></div>
              <div className="h-3 w-1/2 bg-slate-100 rounded"></div>
              <div className="mt-12 space-y-3">
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-4/5 bg-slate-50 rounded"></div>
              </div>
              <div className="mt-12 flex justify-center">
                <div className="h-64 w-full bg-slate-100 rounded flex items-center justify-center border-2 border-dashed border-slate-200">
                  <span className="material-symbols-outlined text-slate-300 text-6xl">schema</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Page 2 */}
          <div className="bg-white max-w-2xl w-full aspect-[1/1.414] shadow-md hover:shadow-lg transition-shadow rounded flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col gap-6">
              <div className="space-y-3">
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
              </div>
              <div className="mt-8 h-48 w-full bg-slate-100 rounded border-2 border-dashed border-slate-200"></div>
              <div className="space-y-3">
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
                <div className="h-3 w-full bg-slate-50 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Discussion Section */}
      <motion.div variants={fadeInUp} className="pt-8 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-slate-900 dark:text-slate-100 text-2xl font-bold">Discussion</h3>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg cursor-pointer">
            <span className="material-symbols-outlined text-lg">sort</span>
            <select className="bg-transparent border-none focus:ring-0 cursor-pointer p-0 text-sm font-medium outline-none">
              <option>Popular</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        {/* Comment Input */}
        <div className="flex gap-4 mb-10">
          <div className="bg-primary size-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
            <span className="material-symbols-outlined">person</span>
          </div>
          <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 p-2 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
            <textarea className="w-full bg-transparent border-none text-sm focus:ring-0 resize-none outline-none mt-2 px-2" placeholder="Share your thoughts on this paper..." rows={3}></textarea>
            <div className="flex justify-end mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
              <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm shadow-primary/20 hover:bg-primary/90 transition-colors">Post Comment</button>
            </div>
          </div>
        </div>

        {/* Threaded Comments */}
        <div className="space-y-8">
          {/* Comment 1 */}
          <div className="flex gap-4">
            <div className="bg-slate-200 dark:bg-slate-700 size-10 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-300">face</span>
            </div>
            <div className="flex-1">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl rounded-tl-none border border-slate-100 dark:border-slate-800 mb-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">Dr. Elena Smith</span>
                  <span className="text-xs text-slate-500 font-medium bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">2h ago</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">The architecture change from RNNs to self-attention was a massive leap. It&apos;s interesting how positional encoding handled the sequence order.</p>
              </div>
              <div className="flex items-center gap-6 px-2">
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">thumb_up</span> 42
                </button>
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">reply</span> Reply
                </button>
              </div>

              {/* Nested Reply */}
              <div className="mt-4 pl-4 border-l-2 border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex gap-3">
                  <div className="bg-slate-200 dark:bg-slate-700 size-8 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-slate-500 dark:text-slate-300 text-sm">face_3</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl rounded-tl-none border border-slate-100 dark:border-slate-800 mb-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">Mark Jensen</span>
                        <span className="text-[10px] text-slate-500 font-medium bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">1h ago</span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300">Exactly, and the parallelization allowed for much larger training sets than before.</p>
                    </div>
                    <div className="flex items-center gap-6 px-2">
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-[10px] font-bold">
                        <span className="material-symbols-outlined text-xs">thumb_up</span> 12
                      </button>
                      <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-[10px] font-bold">
                        <span className="material-symbols-outlined text-xs">reply</span> Reply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comment 2 */}
          <div className="flex gap-4">
            <div className="bg-slate-200 dark:bg-slate-700 size-10 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-300">face_2</span>
            </div>
            <div className="flex-1">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl rounded-tl-none border border-slate-100 dark:border-slate-800 mb-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">Sarah Chen</span>
                  <span className="text-xs text-slate-500 font-medium bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">5h ago</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">Can someone explain the multi-head attention section (page 5) in simpler terms?</p>
              </div>
              <div className="flex items-center gap-6 px-2">
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">thumb_up</span> 8
                </button>
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-xs font-bold">
                  <span className="material-symbols-outlined text-sm">reply</span> Reply
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center border-t border-slate-100 dark:border-slate-800 pt-8">
          <button className="text-slate-600 dark:text-slate-400 font-semibold text-sm hover:text-primary transition-colors px-6 py-2 rounded-full border border-slate-200 dark:border-slate-700 hover:border-primary/50">Load Previous Comments...</button>
        </div>
      </motion.div>
    </motion.main>
  );
}
