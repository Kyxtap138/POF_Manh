import { Download, FileText, Calendar, Award } from "lucide-react";

export default function Resume() {
  const experiences = [
    {
      role: "Senior Data Analyst",
      company: "TechFlow Systems",
      period: "2022 - Present",
      description: "Leading the data automation team, reduced manual reporting time by 85% using n8n and Python.",
    },
    {
      role: "Data Analyst",
      company: "Insight Metrics",
      period: "2020 - 2022",
      description: "Developed customer segmentation models that increased marketing ROI by 24%.",
    },
    {
      role: "Junior BI Developer",
      company: "DataCore Solutions",
      period: "2018 - 2020",
      description: "Built and maintained SQL databases and Tableau dashboards for executive reporting.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
        <div className="space-y-4">
          <h1 className="text-5xl font-black tracking-tight">
            My <span className="text-blue-500">Resume</span>
          </h1>
          <p className="text-lg text-zinc-400">
            A summary of my professional journey and technical expertise.
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition-transform hover:scale-105 active:scale-95">
          <Download className="h-5 w-5" />
          Download PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold">
              <FileText className="text-blue-500" />
              Experience
            </h2>
            <div className="space-y-8 border-l border-zinc-800 pl-8">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-500 bg-zinc-950" />
                  <div className="space-y-2">
                    <span className="text-sm font-bold text-blue-500 uppercase tracking-widest">{exp.period}</span>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-zinc-300 font-medium">{exp.company}</p>
                    <p className="text-zinc-400 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold">
              <Award className="text-blue-500" />
              Education
            </h2>
            <div className="space-y-6">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
                <h3 className="font-bold text-white">M.S. in Data Science</h3>
                <p className="text-zinc-400 text-sm">Stanford University, 2018</p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
                <h3 className="font-bold text-white">B.S. in Statistics</h3>
                <p className="text-zinc-400 text-sm">UC Berkeley, 2016</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold">
              <Calendar className="text-blue-500" />
              Certifications
            </h2>
            <div className="space-y-4">
              {["Google Data Analytics Professional", "AWS Certified Data Engineer", "Tableau Desktop Specialist"].map((cert) => (
                <div key={cert} className="flex items-center gap-3 text-zinc-400 text-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  {cert}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
