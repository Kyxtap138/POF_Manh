import { Send, Mail, MessageSquare, User } from "lucide-react";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-black tracking-tight">
            Get in <span className="text-blue-500">Touch</span>
          </h1>
          <p className="text-lg text-zinc-400">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </div>

        <form className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900/30 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <User className="h-4 w-4 text-blue-500" />
                Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-xl border-zinc-800 bg-zinc-950 p-4 text-zinc-200 placeholder:text-zinc-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500" />
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-xl border-zinc-800 bg-zinc-950 p-4 text-zinc-200 placeholder:text-zinc-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-blue-500" />
              Message
            </label>
            <textarea
              rows={6}
              placeholder="Tell me about your project..."
              className="w-full rounded-xl border-zinc-800 bg-zinc-950 p-4 text-zinc-200 placeholder:text-zinc-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500"
          >
            <Send className="h-5 w-5" />
            Send Message
          </button>
        </form>

        <div className="text-center text-zinc-500 text-sm">
          Typically responds within 24 hours.
        </div>
      </div>
    </div>
  );
}
