import { BarChart3 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800 bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 opacity-80">
          <BarChart3 className="h-6 w-6 text-blue-500" />
          <span className="font-bold text-zinc-200">Data Portfolio © 2024</span>
        </div>
        <div className="flex gap-8 text-sm font-medium text-zinc-500">
          <a href="#" className="hover:text-blue-500 transition-colors">GitHub</a>
          <a href="#" className="hover:text-blue-500 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
