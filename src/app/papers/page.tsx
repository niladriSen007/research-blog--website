'use client';

import Link from 'next/link';

export default function PapersListing() {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:px-8">
      {/* Filter & Sort Bar */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Research Papers</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Sort by:</span>
            <button className="flex items-center gap-1 text-sm font-semibold text-primary">
              Most Recent
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 text-sm font-medium">
            All Fields
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-primary transition-colors">
            Computer Science
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-primary transition-colors">
            Artificial Intelligence
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-primary transition-colors">
            Quantum Physics
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-primary transition-colors">
            Biotechnology
          </button>
          <button className="flex h-9 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 px-3 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-lg">tune</span>
          </button>
        </div>
      </div>

      {/* Paper Listings Grid/List */}
      <div className="grid grid-cols-1 gap-6">
        {/* Paper Card 1 */}
        <Link href="/papers/attention-is-all-you-need" className="group flex flex-col md:flex-row gap-6 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
          <div className="w-full md:w-48 h-32 md:h-full bg-slate-100 dark:bg-slate-800 rounded-lg flex-shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-6xl">article</span>
            </div>
            <div className="absolute top-2 right-2">
              <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 rounded text-primary">PDF</span>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-2">
            <div className="flex flex-wrap gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-semibold">Deep Learning</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-semibold">NLP</span>
            </div>
            <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">Attention Is All You Need</h3>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex items-center gap-6 text-slate-500 text-xs">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">calendar_today</span>
                  <span>Jun 12, 2017</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">chat_bubble_outline</span>
                  <span>142 comments</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">format_quote</span>
                  <span>105k citations</span>
                </div>
              </div>
              <div className="flex items-center gap-3" onClick={(e) => e.preventDefault()}>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">bookmark</span>
                </button>
                <div className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm shadow-primary/20 text-center">
                  Read Paper
                </div>
              </div>
            </div>
          </div>
        </Link>
        
        {/* Paper Card 2 */}
        <Link href="/papers/gan" className="group flex flex-col md:flex-row gap-6 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
          <div className="w-full md:w-48 h-32 md:h-full bg-slate-100 dark:bg-slate-800 rounded-lg flex-shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-6xl">analytics</span>
            </div>
            <div className="absolute top-2 right-2">
              <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 rounded text-primary">PDF</span>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-2">
            <div className="flex flex-wrap gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-semibold">Generative AI</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-semibold">Computer Vision</span>
            </div>
            <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">Generative Adversarial Nets</h3>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              We propose a new framework for estimating generative models via an adversarial process, in which we simultaneously train two models: a generative model G that captures the data distribution, and a discriminative model D that estimates the probability that a sample came from the training data rather than G.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex items-center gap-6 text-slate-500 text-xs">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">calendar_today</span>
                  <span>Jun 10, 2014</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">chat_bubble_outline</span>
                  <span>89 comments</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">format_quote</span>
                  <span>65k citations</span>
                </div>
              </div>
              <div className="flex items-center gap-3" onClick={(e) => e.preventDefault()}>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">bookmark</span>
                </button>
                <div className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm shadow-primary/20 text-center">
                  Read Paper
                </div>
              </div>
            </div>
          </div>
        </Link>
        
        {/* Paper Card 3 */}
        <Link href="/papers/llm-few-shot" className="group flex flex-col md:flex-row gap-6 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
          <div className="w-full md:w-48 h-32 md:h-full bg-slate-100 dark:bg-slate-800 rounded-lg flex-shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-6xl">language</span>
            </div>
            <div className="absolute top-2 right-2">
              <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 rounded text-primary">PDF</span>
            </div>
          </div>
          <div className="flex flex-col flex-1 gap-2">
            <div className="flex flex-wrap gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-semibold">LLMs</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-semibold">Scaling Laws</span>
            </div>
            <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">Language Models are Few-Shot Learners</h3>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Tom B. Brown, Benjamin Mann, Nick Ryder, et al.</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              Recent work has demonstrated substantial gains on many NLP tasks and benchmarks by pre-training on a large corpus of text followed by fine-tuning on a specific task. While typically task-agnostic in architecture, this method still requires task-specific fine-tuning datasets of thousands or tens of thousands of examples.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex items-center gap-6 text-slate-500 text-xs">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">calendar_today</span>
                  <span>May 28, 2020</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">chat_bubble_outline</span>
                  <span>215 comments</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="material-symbols-outlined text-base">format_quote</span>
                  <span>24k citations</span>
                </div>
              </div>
              <div className="flex items-center gap-3" onClick={(e) => e.preventDefault()}>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">bookmark</span>
                </button>
                <div className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm shadow-primary/20 text-center">
                  Read Paper
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>
      
      {/* Pagination */}
      <div className="mt-12 mb-8 flex items-center justify-center gap-2">
        <button className="flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <button className="h-10 w-10 rounded-lg bg-primary text-white font-bold text-sm">1</button>
        <button className="h-10 w-10 rounded-lg border border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition-colors">2</button>
        <button className="h-10 w-10 rounded-lg border border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition-colors">3</button>
        <span className="text-slate-400 px-2">...</span>
        <button className="h-10 w-10 rounded-lg border border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition-colors">12</button>
        <button className="flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </main>
  );
}
