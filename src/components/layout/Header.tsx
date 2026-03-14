import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border dark:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-accent hover:text-accent-foreground rounded-lg">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg text-primary-foreground">
              <span className="material-symbols-outlined text-xl">auto_stories</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">ScholarHub</h1>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/papers">Browse</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/">Journals</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/">Conferences</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/">About</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-accent hover:text-accent-foreground rounded-lg md:hidden">
            <span className="material-symbols-outlined">search</span>
          </button>
          <ThemeToggle />
          <Link href="/upload" className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-sm">upload</span>
            Submit Paper
          </Link>
          <Link href="/profile" className="w-8 h-8 rounded-full bg-secondary overflow-hidden border border-slate-300">
            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyYO-tCEVyXfXmErgI87pBzvfUdPTqu5GINBsaEOOoM-LXk_blpg2_gA44rwazl3rMcz-YzY50yixFoJAAsdWs8KVzUEbWmXxBuJoVuKdcS95C9FemAJHK84awUJTac5t5DSwONfLC2lkoOYwEXml2HAzX9E62sTgrJALUlDs_46OuRGOdfRfe4rPTdb2OGtoDafWTIXuLjEso6UnmShCV2lAmR5m7sTvHgfGb2pVmAU3CiDmUIk1P0mGEdfbZYPpW80nqgKcrZAc"/>
          </Link>
        </div>
      </div>
    </header>
  );
}
