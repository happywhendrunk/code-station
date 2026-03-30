export default function Footer() {
  return (
    <footer className="w-full bg-white py-8 border-t border-slate-100 mt-20">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center gap-4">
        <div className="flex flex-col">
          <span className="font-bold text-lg text-foreground mb-1">Code Station</span>
          <span className="text-sm text-slate-500">Tinkune, Kathmandu</span>
        </div>
        <p className="text-sm text-slate-400">© 2026 Code Station. All rights reserved.</p>
      </div>
    </footer>
  );
}
