import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 dark:bg-background-dark dark:border-slate-800 mt-20 pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-xl">auto_stories</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight">ScholarHub</h1>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs text-sm">
              Advancing human knowledge through open and accessible academic research sharing. Join thousands of scholars today.
            </p>
          </div>
          <div>
            <h6 className="font-bold text-sm mb-4">Company</h6>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-primary" href="#">About Us</Link></li>
              <li><Link className="hover:text-primary" href="#">Careers</Link></li>
              <li><Link className="hover:text-primary" href="#">Press</Link></li>
              <li><Link className="hover:text-primary" href="#">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h6 className="font-bold text-sm mb-4">Resources</h6>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-primary" href="#">API Docs</Link></li>
              <li><Link className="hover:text-primary" href="#">Help Center</Link></li>
              <li><Link className="hover:text-primary" href="#">Guidelines</Link></li>
              <li><Link className="hover:text-primary" href="#">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">© 2023 ScholarHub Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="text-slate-400 hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">language</span></Link>
            <Link className="text-slate-400 hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">share</span></Link>
            <Link className="text-slate-400 hover:text-primary" href="#"><span className="material-symbols-outlined text-xl">mail</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
