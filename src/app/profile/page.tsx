import Link from 'next/link';

export default function UserProfile() {
  return (
    <main className="max-w-2xl mx-auto bg-white dark:bg-slate-900 shadow-sm min-h-screen flex flex-col w-full border-x border-slate-100 dark:border-slate-800">
      {/* Header */}
      <div className="flex items-center px-4 py-4 justify-between border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-4">
          <Link href="/" className="material-symbols-outlined cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-full transition-colors text-slate-900 dark:text-slate-100">arrow_back</Link>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">Profile</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-600 dark:text-slate-400">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>

      {/* Profile Hero Section */}
      <div className="p-6 flex flex-col items-center border-b border-slate-100 dark:border-slate-800">
        <div className="relative group">
          <div className="size-32 rounded-full border-4 border-white dark:border-slate-800 shadow-md bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCaC9jr5ZTFM9uznfUR2QkD9MspEPvmKsHE126g2p0cQoAlGHzSC0p3p3sYSr7GLS0q0Nyiv6sZ2zgdW-9y1igCYEXA_4OssNPG65XlLFNORx3Dr7Ton-k4Zc9OGYv3_yKNl1CqgV15_3Ck8WJRjsIekew9CaCkvKC7BrTFXhFU-DIQaAp4IkG22RWx5jZQ3CFuKr-hE3jSph1E9a0c28rD9bbGgPTgmwUSU0QZh3PMEVAp3o2a9jN9q-Ek0WcbvWPCA5mfwGrS-nA')" }} title="Dr. Aris Thorne">
          </div>
          <div className="absolute bottom-1 right-1 bg-primary text-white size-8 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm">
            <span className="material-symbols-outlined text-sm">verified</span>
          </div>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Dr. Aris Thorne</h2>
          <p className="text-primary font-medium text-sm mt-1 uppercase tracking-wider">Stanford University</p>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm max-w-md leading-relaxed mx-auto">
            Professor of Quantum Computing. Focused on the intersection of neural networks, cryptographic protocols, and post-quantum security architectures.
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm mt-6">
          <button className="flex-1 bg-primary text-white font-semibold py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-sm shadow-primary/20">
            <span className="material-symbols-outlined text-sm">person_add</span>
            Follow
          </button>
          <button className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
        <div className="flex-1 py-4 flex flex-col items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <span className="text-xl font-bold text-slate-900 dark:text-slate-50">124</span>
          <span className="text-xs text-slate-500 uppercase tracking-tighter mt-1 font-semibold">Papers</span>
        </div>
        <div className="flex-1 py-4 flex flex-col items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <span className="text-xl font-bold text-slate-900 dark:text-slate-50">3.8k</span>
          <span className="text-xs text-slate-500 uppercase tracking-tighter mt-1 font-semibold">Citations</span>
        </div>
        <div className="flex-1 py-4 flex flex-col items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
          <span className="text-xl font-bold text-slate-900 dark:text-slate-50">42</span>
          <span className="text-xs text-slate-500 uppercase tracking-tighter mt-1 font-semibold">Comments</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 sticky top-[73px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10">
        <button className="flex-1 py-4 text-sm font-bold border-b-2 border-primary text-primary">
          Papers Uploaded
        </button>
        <button className="flex-1 py-4 text-sm font-medium text-slate-500 dark:text-slate-400 border-b-2 border-transparent hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
          Comments Posted
        </button>
      </div>

      {/* Content Area: List of Papers */}
      <div className="flex-1 p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50">
        {/* Paper Card 1 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1.5 flex-1">
              <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">Journal Article</span>
              <h3 className="font-bold text-slate-900 dark:text-slate-50 leading-snug group-hover:text-primary transition-colors text-lg">Scalable Neural Architectures for Quantum Circuit Optimization</h3>
              <p className="text-xs text-slate-500 mt-1 italic font-medium">Published in Nature Communications • Jan 2024</p>
            </div>
            <button className="text-slate-400 hover:text-primary p-1">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex gap-6">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                <span className="text-xs font-semibold">1.2k</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span className="text-xs font-semibold">450</span>
              </div>
            </div>
            <Link href="/papers/scalable-neural-architectures" className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
              View Paper <span className="material-symbols-outlined text-sm">open_in_new</span>
            </Link>
          </div>
        </div>

        {/* Paper Card 2 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1.5 flex-1">
              <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Pre-print</span>
              <h3 className="font-bold text-slate-900 dark:text-slate-50 leading-snug group-hover:text-primary transition-colors text-lg">Lattice-based Cryptography in Distributed Ledger Systems</h3>
              <p className="text-xs text-slate-500 mt-1 italic font-medium">arXiv:2311.4502 • Nov 2023</p>
            </div>
            <button className="text-slate-400 hover:text-primary p-1">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex gap-6">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                <span className="text-xs font-semibold">890</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span className="text-xs font-semibold">120</span>
              </div>
            </div>
            <Link href="/papers/lattice-based-cryptography" className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
              View Paper <span className="material-symbols-outlined text-sm">open_in_new</span>
            </Link>
          </div>
        </div>

        {/* Paper Card 3 */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1.5 flex-1">
              <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Conference Paper</span>
              <h3 className="font-bold text-slate-900 dark:text-slate-50 leading-snug group-hover:text-primary transition-colors text-lg">Fault-Tolerant Quantum Gates: A Machine Learning Perspective</h3>
              <p className="text-xs text-slate-500 mt-1 italic font-medium">ICML 2023 Proceedings • July 2023</p>
            </div>
            <button className="text-slate-400 hover:text-primary p-1">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
            <div className="flex gap-6">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                <span className="text-xs font-semibold">3.4k</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span className="text-xs font-semibold">2.1k</span>
              </div>
            </div>
            <Link href="/papers/fault-tolerant-quantum-gates" className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
              View Paper <span className="material-symbols-outlined text-sm">open_in_new</span>
            </Link>
          </div>
        </div>

        {/* Load More */}
        <button className="w-full py-4 mt-2 text-sm text-slate-600 dark:text-slate-400 font-bold hover:text-primary hover:bg-white dark:hover:bg-slate-900 rounded-xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:shadow-sm">
          View All 124 Papers
        </button>
      </div>
    </main>
  );
}
