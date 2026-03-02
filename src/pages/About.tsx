import { User, Mail, MapPin, Briefcase } from "lucide-react";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl font-black tracking-tight">
            About <span className="text-blue-500">Me</span>
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            I'm a Data Analyst with a passion for turning complex data into actionable insights. 
            With a background in computer science and statistics, I specialize in building automated ETL pipelines, 
            designing interactive dashboards, and performing deep-dive exploratory data analysis.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900">
                <MapPin className="h-5 w-5 text-blue-500" />
              </div>
              <span>Based in San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900">
                <Mail className="h-5 w-5 text-blue-500" />
              </div>
              <span>hello@dataportfolio.com</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900">
                <Briefcase className="h-5 w-5 text-blue-500" />
              </div>
              <span>Available for freelance & full-time</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
              alt="Professional Portrait"
              className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-2xl bg-blue-600/10 blur-3xl" />
          <div className="absolute -top-8 -right-8 h-48 w-48 rounded-2xl bg-blue-600/10 blur-3xl" />
        </div>
      </div>
    </div>
  );
}
