import { Terminal, Database, Code, Network, BarChart2, Cloud, ChevronDown } from "lucide-react";

const PROJECTS = [
  {
    title: "Automated E-commerce Reporting",
    description: "End-to-end automation of sales metrics, calculating ROI across multiple channels and visualizing data in a dynamic Looker Studio dashboard.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    tags: ["n8n", "Google Sheets", "Looker Studio"],
  },
  {
    title: "Customer Segmentation Pipeline",
    description: "Developed a custom ETL pipeline to categorize customers based on RFM analysis using complex SQL queries and syncing results to Hubspot via Zapier.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tags: ["SQL", "Zapier", "CRM"],
  },
  {
    title: "Real-time Inventory Monitoring",
    description: "Python-based script integrated with n8n to monitor stock levels every hour, triggering Slack alerts for low inventory and updating a live dashboard.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    tags: ["n8n", "Python", "Dashboard"],
  },
];

const SKILLS = [
  { name: "SQL", icon: Database },
  { name: "Python", icon: Code },
  { name: "n8n", icon: Network },
  { name: "Tableau", icon: BarChart2 },
  { name: "Zapier", icon: Terminal },
  { name: "AWS", icon: Cloud },
];

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="mb-16 space-y-4">
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
          Data Analysis <span className="text-blue-500">Projects</span>
        </h1>
        <p className="max-w-2xl text-lg text-zinc-400">
          Showcasing expertise in automated reporting, ETL pipelines, and real-time business intelligence dashboards using modern data stacks.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-12 flex flex-wrap gap-3">
        <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/20">
          All Projects
        </button>
        {["n8n", "Python", "SQL", "Visualization"].map((filter) => (
          <button
            key={filter}
            className="flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800"
          >
            {filter}
            <ChevronDown className="h-4 w-4" />
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <div
            key={idx}
            className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-blue-500/50"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <section className="mt-32">
        <h2 className="mb-12 flex items-center gap-3 text-2xl font-bold">
          <Terminal className="text-blue-500" />
          Skills & Tools
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 transition-colors hover:bg-zinc-900/50"
            >
              <skill.icon className="mb-4 h-8 w-8 text-blue-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
