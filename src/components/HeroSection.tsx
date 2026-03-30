import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center justify-center min-h-[85vh]"
    >
      {/* Background Decorators */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/40 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/30 text-secondary-dark font-medium text-sm mb-6 border border-secondary/50 shadow-sm backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Based in Tinkune, Kathmandu
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight mb-6 leading-tight max-w-4xl mx-auto drop-shadow-sm">
          Code Station:
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500">
            Creating ideas
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Led by experts, we build modern, scalable, and intelligent software
          solutions for a connected world.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            Start a Project
          </Link>
          <Link
            href="#team"
            className="px-8 py-4 rounded-full bg-white text-slate-900 border border-slate-200 font-medium hover:border-slate-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            Meet the Team
          </Link>
        </div>
      </div>
    </section>
  );
}
