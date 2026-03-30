import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm border-b border-primary/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-primary/20 shadow-sm group-hover:scale-105 transition-transform duration-300">
            {/* The typo in "comapny_logo.jpg" is from the PRD and retained if file is named so. If it's broken, it might need fallback */}
            <Image
              src="/images/company_logo.jpeg"
              alt="Code Station Logo"
              fill
              className="object-cover"
              sizes="40px"
              priority
            />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground group-hover:text-primary-dark transition-colors">
            Code Station
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="#home"
            className="text-sm font-medium text-slate-600 hover:text-primary-dark transition-colors"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-slate-600 hover:text-primary-dark transition-colors"
          >
            About
          </Link>
          <Link
            href="#services"
            className="text-sm font-medium text-slate-600 hover:text-primary-dark transition-colors"
          >
            Services
          </Link>
          <Link
            href="#team"
            className="text-sm font-medium text-slate-600 hover:text-primary-dark transition-colors"
          >
            Team
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-full bg-secondary hover:bg-secondary-dark text-slate-800 transition-all shadow-sm"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
