'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <main className="max-w-7xl w-full mx-auto px-4 py-8 flex-1 overflow-hidden">
      {/* Search Section */}
      <motion.section 
        className="max-w-3xl mx-auto mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-extrabold mb-6 tracking-tight">The home of breakthrough research.</h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input className="w-full pl-12 pr-4 py-4 rounded-xl border border-border bg-card text-card-foreground dark:border-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm transition-all" placeholder="Search 2,400,000+ research papers, authors, or topics..." type="text"/>
        </div>
        {/* Tags Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 mt-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-sm shadow-primary/20">All Topics</motion.button>
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-sm font-medium transition-colors">AI</motion.button>
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-sm font-medium transition-colors">Machine Learning</motion.button>
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-sm font-medium transition-colors">NLP</motion.button>
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-sm font-medium transition-colors">Computer Vision</motion.button>
          <motion.button variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-1.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-sm font-medium transition-colors">Biotech</motion.button>
        </motion.div>
      </motion.section>

      {/* Featured Research */}
      <motion.section 
        className="mb-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold border-l-4 border-primary pl-4">Featured Research</h3>
          <Link className="text-sm font-semibold text-primary flex items-center gap-1 hover:underline" href="/papers">
            View Trending
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Card 1 */}
          <Link href="/papers/attention-is-all-you-need" className="group cursor-pointer block">
            <motion.article variants={fadeInUp} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="aspect-[16/9] overflow-hidden rounded-xl mb-4 relative">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Neural network visualization with bright blue sparks" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjJb6-plBEvCiJzS_M0uDLP1SEJmkWO1j5gY8E5FmJKQAQQTN6zXOY7ym7xqxgajRDVM-aoMSiJR30PRl66Xjf558sIwPoo5Ia6Lavd7sfgAcWvmpFu7PinT3lM-3gowuZAqvKfuEys_A2QgoD-7yqwgS1JjxXg9kJdwa53JohTaybKB60ieHqlzzHl1_nyF-pfvzUQcuJRByA708Mdfi-HoVo1HueLJwgezzZPd_tx6Q0qWR1lkpHN2-ERMAfojijHtwtGeIxzRs"/>
                <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">Hot</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                  <span>Artificial Intelligence</span>
                  <span>•</span>
                  <span>12 Min Read</span>
                </div>
                <h4 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">Attention is All You Need: Scaling Transformer Architectures</h4>
                <p className="text-muted-foreground line-clamp-2 text-sm">Vaswani et al. explores the paradigm shift in natural language processing through the introduction of self-attention mechanisms.</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200">
                    <img className="rounded-full w-full h-full object-cover" alt="Author portrait of a male researcher" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQV7M5mUY7z2i6rQ3MUIkJw8-f5Db0lXkik1aCjzPorKH8q4ScPUprBkfR011oNKh6pKW9E-s9K9jPbu2Q4eF7NbCC27iDvgyi3vN1YUKRUD1HedTkjoFSb2TI48pTr-0u8qktjf8TGvcOnVkseTdCELR9I3z8cTEhu3oKG_im_TCUjikppuHPhVmh0sUZVAOqUk5j0Q6fDVjTrrybguVN-a9bBZjugUmP9nBakKhK59r3kAunWFs7NCM-xdkvmYRjg9HHtzGC9Q8"/>
                  </div>
                  <span className="text-xs font-medium text-foreground/80 italic">Ashish Vaswani, et al.</span>
                </div>
              </div>
            </motion.article>
          </Link>
          {/* Featured Card 2 */}
          <Link href="/papers/gpt-4" className="group cursor-pointer block">
            <motion.article variants={fadeInUp} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="aspect-[16/9] overflow-hidden rounded-xl mb-4 relative">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Server rack blue lights in data center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJyZwl_iqumtLcm4XvMFdF0Dn14Dn8pDelFBwovm2YGypnEh74fugzrdl0Iey1ADlcC7Ia5lmcCMforBb0IwuwZiV6Tn3nHq2PaM_3Y_BZoViEy-CBifh276k8bSMidmu2lATVEID2f2XXoLfhy_hjRAoIwvhmP6ds1Wl7i5gOJLIf_8PwKHgo0awKj8bbPCPmiEODC-hwz5BGRUSbylnQac4Vj7bJc-6mnaJxSIQ5qkm8XsuIdn6I858A0_R7TbBi3i5W1BCP9xg"/>
                <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">Recent</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                  <span>Deep Learning</span>
                  <span>•</span>
                  <span>18 Min Read</span>
                </div>
                <h4 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">GPT-4 Technical Report: Capabilities and Safety Measures</h4>
                <p className="text-muted-foreground line-clamp-2 text-sm">A comprehensive look into the development, safety alignment, and performance benchmarks of OpenAI&apos;s latest model.</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200">
                    <img className="rounded-full w-full h-full object-cover" alt="Robot head silhouette on blue background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoKNWHwx9AVUa8FUdhISL_AwIT_V0mXIAza3qquc8CWnWHg6KtujeUsC0reyZtb3Y-7gmsFmMlCbXIlFdOPAaH5N7yceIHIwLk_XMYxkveXS8ONAOydnw_UeCVW02tZ56mhTaLu9wr0nW1ORE0L_bgYKk456lq2MSBWrCZN62mED_YkeL9bmGo0l_SCQvnbiTidMC2AahWbMtLNwxbVZBZM_1UQ-Xzl_oWMoVsY3xfXxxew77Cbtfpod06_XQgPbQ0lML80mBjmZg"/>
                  </div>
                  <span className="text-xs font-medium text-foreground/80 italic">OpenAI Research Team</span>
                </div>
              </div>
            </motion.article>
          </Link>
          {/* Featured Card 3 */}
          <Link href="/papers/resnet" className="group cursor-pointer block">
            <motion.article variants={fadeInUp} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="aspect-[16/9] overflow-hidden rounded-xl mb-4 relative">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Microscope lens and laboratory research equipment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEHLcP9n0T4brNgUjDVKbJnETZkAh8k0Bp3ofCAumZV0lMMlIDwzzDglVAI5yb9nZbCu1pKUUe_CBsQf6o_7Lw3QNJdsiP15blzkXXy7I5gm-wm2HOmuhFT4iJjsJYmmO0OefDIpZGxHUddTquOOwEDqQ5aWVaeHa9ahTUj8mMNF0Q6YUsZkuE39WpijOhQnletIhdBgfnyACUOpAg6XDpDbfUqKx9JcwsT2H3ehHDaT2S_5q8DNvTTY2v77hl-d24nEYrYeNqWgw"/>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                  <span>Computer Vision</span>
                  <span>•</span>
                  <span>15 Min Read</span>
                </div>
                <h4 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">ResNet: Deep Residual Learning for Image Recognition</h4>
                <p className="text-muted-foreground line-clamp-2 text-sm">Redefining deep neural networks using residual mapping to enable training of significantly deeper architectures.</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200">
                    <img className="rounded-full w-full h-full object-cover" alt="Author portrait of a professional academic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzggN_AF6__Z6Z1nfr14GkakOTT7qREdWRi4DH3W8zlcibcl5Phi-k9yQqCBaE555fBLtgpnYE5LUdIVlNzIl3nEbAbej3DJoXTqBz7nxzVsyU0Rq0jPNlwZOyZSEgQkKaf_fBTQuSQPzn4Ats1A8N3MWH7L2gM3FmPqbDjakKUTR18JxmWs59UG5zqfpouDFDgw-Cm4eEGu69G2uoJLPAi-KMVNEfSTKmsHrVt78FrAqTMjbHshDHvaI9B8H7pdZcRA6BWsYCYpc"/>
                  </div>
                  <span className="text-xs font-medium text-foreground/80 italic">Kaiming He, et al.</span>
                </div>
              </div>
            </motion.article>
          </Link>
        </div>
      </motion.section>

      {/* Recent Uploads List */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold border-l-4 border-border pl-4">Recent Uploads</h3>
          <div className="flex items-center gap-4 text-sm font-medium">
            <button className="text-primary border-b-2 border-primary pb-1">Latest</button>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 pb-1">Most Cited</button>
          </div>
        </motion.div>
        <div className="space-y-8 max-w-4xl">
          {/* Recent Item 1 */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 items-start group">
            <div className="flex-1 order-2 sm:order-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">NLP</span>
                <span className="text-xs text-slate-400">Dec 12, 2023</span>
              </div>
              <Link href="/papers/lora">
                <h5 className="text-lg font-bold mb-1 hover:text-primary transition-colors">Efficient Fine-Tuning of Large Language Models with LoRA</h5>
                <p className="text-muted-foreground text-sm mb-3">Exploring low-rank adaptation to reduce the number of trainable parameters for task-specific fine-tuning.</p>
              </Link>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="material-symbols-outlined text-sm">visibility</span> 4.2k views
                  <span className="material-symbols-outlined text-sm">download</span> 892 downloads
                </div>
                <button className="text-primary hover:bg-primary/10 p-1.5 rounded-full transition-colors hidden sm:block">
                  <span className="material-symbols-outlined">bookmark_add</span>
                </button>
              </div>
            </div>
            <Link href="/papers/lora" className="w-full sm:w-32 h-32 shrink-0 bg-secondary rounded-lg overflow-hidden order-1 sm:order-2">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Abstract colorful light streaks on dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARy1XA31exxHfhrgQtBC2CQTBbQLJN9wlRJ4fk8vaveNXhXNDKJG9ewitMPUkGkbzovFJs--PI5lZCEGHPSDN7DX2IiViyZp8YB7SLBBEpFoOKV3wVCBhzuj5CwAIUOZmLMNjsEQKp99jhwVkxsBubWiVvBygMMhwbUVTRgpP1jicudmmkBvzVdKfCHR0EXCDKLrz4jpdusIrDAcfxD4JPAda_CS4e74K9BoXdE0iyGprhTY5H6PU4Xj4lHcd4IxaY-4bH9klqxUc"/>
            </Link>
          </motion.div>
          <hr className="border-border"/>
          {/* Recent Item 2 */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 items-start group">
            <div className="flex-1 order-2 sm:order-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">Medicine</span>
                <span className="text-xs text-slate-400">Dec 10, 2023</span>
              </div>
              <Link href="/papers/genomic-sequencing">
                <h5 className="text-lg font-bold mb-1 hover:text-primary transition-colors">Genomic sequencing in early diagnosis of rare pediatric disorders</h5>
                <p className="text-muted-foreground text-sm mb-3">A study on the efficacy of rapid whole-genome sequencing for infants in intensive care units.</p>
              </Link>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="material-symbols-outlined text-sm">visibility</span> 2.1k views
                  <span className="material-symbols-outlined text-sm">download</span> 540 downloads
                </div>
                <button className="text-primary hover:bg-primary/10 p-1.5 rounded-full transition-colors hidden sm:block">
                  <span className="material-symbols-outlined text-sm">bookmark_add</span>
                </button>
              </div>
            </div>
            <Link href="/papers/genomic-sequencing" className="w-full sm:w-32 h-32 shrink-0 bg-secondary rounded-lg overflow-hidden order-1 sm:order-2">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Lab technician working with test tubes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx70qGugewC4CzT6mu-xAw8ITndBZTJJQFZ1cvvG5fnx7YMBfTYZ5xmkNMyp5Z4cniXqMcbOXtX1E7_cgCNpvJXrRfTmc5MNww2xvigaiIToUoyMRRi-fa3PB2uJK9AfDM9IYiDUmK_H3nmh_ob4M5SNoosC-rQ7ky7TqvthdyChN76Mt_wM0qLYK2H2svzBT59BhLw2p_xAnjrAS5aKB05ysivXmb6WOUvy2JYh5RpXeHa206YB3bnWG998IgYY4c9FNU5bGu3SY"/>
            </Link>
          </motion.div>
          <hr className="border-border"/>
          {/* Recent Item 3 */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 items-start group">
            <div className="flex-1 order-2 sm:order-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">Climate</span>
                <span className="text-xs text-slate-400">Dec 08, 2023</span>
              </div>
              <Link href="/papers/oceanic-thermal-shifts">
                <h5 className="text-lg font-bold mb-1 hover:text-primary transition-colors">Oceanic thermal shifts and their impact on global coral ecosystems</h5>
                <p className="text-muted-foreground text-sm mb-3">Predicting bleaching events using high-resolution satellite temperature data and machine learning.</p>
              </Link>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="material-symbols-outlined text-sm">visibility</span> 1.8k views
                  <span className="material-symbols-outlined text-sm">download</span> 210 downloads
                </div>
                <button className="text-primary hover:bg-primary/10 p-1.5 rounded-full transition-colors hidden sm:block">
                  <span className="material-symbols-outlined text-sm">bookmark_add</span>
                </button>
              </div>
            </div>
            <Link href="/papers/oceanic-thermal-shifts" className="w-full sm:w-32 h-32 shrink-0 bg-secondary rounded-lg overflow-hidden order-1 sm:order-2">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Satellite view of earth glowing blue" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABY8OSTXwcNxHxkb-q90Ze_q8JtB8lAZ4m1SitBVJ34jlnCP_RLjD6pzCRvNDQnSx63mu4ZpiYR2_AZeSjkU5JOUvPiBqUnl4h4UXOTVRsaxytv77jCz9rz6uH4iluoGX4TVCGiUtL7EZSpM1wmhl4pQWOCeb8wK09Bx2NXlsikI9FePQ5_b1V22tTaZDYLRvX6V-4MGIySJbIcGzkSV-iPIclRfkmHdnQxEfH1IoJM6uJmblLdWs5NY8TPAR60wpVEM4roF-TGKo"/>
            </Link>
          </motion.div>
        </div>
        <motion.button 
          variants={fadeInUp}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-12 w-full py-4 border border-border rounded-xl text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Load More Research
        </motion.button>
      </motion.section>
    </main>
  );
}
