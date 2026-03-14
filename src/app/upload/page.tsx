import Link from 'next/link';

export default function UploadPaper() {
  return (
    <main className="flex-1 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center p-6 border-b border-slate-100 dark:border-slate-800">
          <Link href="/" className="p-2 rounded-lg bg-primary/10 text-primary mr-4 hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Upload Research Paper</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Admin & Faculty Dashboard</p>
          </div>
        </div>
        <form className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Manuscript File</label>
            <div className="relative group border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800/50">
              <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <span className="material-symbols-outlined !text-3xl">cloud_upload</span>
              </div>
              <div className="text-center">
                <p className="text-base font-medium text-slate-900 dark:text-slate-100">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOCX up to 25MB</p>
              </div>
              <input className="absolute inset-0 opacity-0 cursor-pointer" type="file" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Paper Title</label>
            <input className="w-full h-12 px-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 outline-none" placeholder="e.g. Neural Networks in Quantum Computing" type="text" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Abstract</label>
            <textarea className="w-full min-h-[160px] p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 resize-none outline-none" placeholder="Provide a brief summary of the research methodology and key findings..."></textarea>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Classification Tags</label>
            <div className="flex flex-wrap gap-2 p-3 min-h-[48px] rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                Machine Learning
                <span className="material-symbols-outlined !text-sm cursor-pointer hover:text-red-500">close</span>
              </div>
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                Physics
                <span className="material-symbols-outlined !text-sm cursor-pointer hover:text-red-500">close</span>
              </div>
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                Data Science
                <span className="material-symbols-outlined !text-sm cursor-pointer hover:text-red-500">close</span>
              </div>
              <input className="flex-1 bg-transparent border-none focus:ring-0 text-sm p-0 min-w-[120px] outline-none text-slate-900 dark:text-slate-100" placeholder="Add a tag..." type="text" />
            </div>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
            <button className="w-full sm:flex-1 h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2" type="button">
              <span className="material-symbols-outlined">publish</span>
              Upload Paper
            </button>
            <button className="w-full sm:w-auto px-8 h-12 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all" type="button">
              Save Draft
            </button>
          </div>
        </form>
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="material-symbols-outlined !text-sm">info</span>
            Your submission will be reviewed by the board
          </div>
          <div className="flex items-center gap-4">
            <span className="block size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="text-xs font-medium text-slate-500">System Ready</span>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-slate-500 dark:text-slate-400 text-sm">
        <p>© 2024 University Research Repository • Faculty Portal</p>
      </div>
    </main>
  );
}
