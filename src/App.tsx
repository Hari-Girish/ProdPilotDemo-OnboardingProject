import { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Users,
  BookOpen,
  BarChart3,
  ArrowRight,
  Clock,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Dashboard from "./Dashboard";

const FEATURES = [
  {
    icon: ClipboardList,
    title: "Guided Onboarding Checklist",
    description:
      "New hires see a personalized task list on day one — sign documents, meet their team, set up tools, and complete compliance training. No more guessing what comes next.",
  },
  {
    icon: Users,
    title: "Team Introductions",
    description:
      "An interactive team directory with photos, roles, and Slack handles. Automated day-one intros and buddy assignments so new hires feel connected before their first meeting.",
  },
  {
    icon: BookOpen,
    title: "Training & Compliance",
    description:
      "Role-specific training tracks with built-in acknowledgment checkpoints. Security, culture, tools — all in one place with automatic reminders for anything overdue.",
  },
  {
    icon: BarChart3,
    title: "Manager & HR Dashboard",
    description:
      "Real-time visibility into every active onboarding process. Spot bottlenecks, send bulk reminders, and see completion rates — without touching a spreadsheet.",
  },
];

const STATS = [
  { value: "5 days", label: "avg. onboarding time", sub: "down from 10" },
  { value: "100%", label: "compliance doc rate", sub: "within 48 hours" },
  { value: "0", label: "manual follow-up emails", sub: "per new hire" },
  { value: "4.8 / 5", label: "new hire satisfaction", sub: "onboarding survey" },
];

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  if (showDashboard) {
    return <Dashboard onBack={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Nav */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-sm z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <CheckCircle2 className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="font-semibold text-gray-900 text-lg">OnboardIQ</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-500">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#stats" className="hover:text-gray-900 transition-colors">Results</a>
            <a href="#cta" className="hover:text-gray-900 transition-colors">Get started</a>
            <button
              onClick={() => setShowDashboard(true)}
              className="hover:text-gray-900 transition-colors"
            >
              Dashboard
            </button>
          </nav>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Request access
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1.5 mb-6">
          <Zap className="h-3.5 w-3.5" />
          Built for fast-growing teams
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
          Onboarding that actually{" "}
          <span className="text-indigo-600">works</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          A self-service portal that turns chaotic onboarding emails into a guided,
          trackable experience — for new hires, managers, and HR alike.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors flex items-center gap-2 text-base">
            Get early access
            <ArrowRight className="h-4 w-4" />
          </button>
          <button className="text-gray-600 hover:text-gray-900 font-medium px-6 py-3.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors text-base">
            See how it works
          </button>
        </div>

        {/* Hero visual */}
        <div className="mt-16 rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden shadow-xl shadow-gray-100">
          <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-gray-400 font-mono">onboardiq.app/dashboard</span>
          </div>
          <div className="p-8">
            <div className="max-w-xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Welcome back</p>
                  <p className="font-semibold text-gray-900 text-lg">Jordan Park — Day 3</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Onboarding progress</p>
                  <p className="font-bold text-indigo-600 text-2xl">68%</p>
                </div>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full mb-8">
                <div className="h-2 rounded-full bg-indigo-500" style={{ width: "68%" }} />
              </div>
              <div className="space-y-3">
                {[
                  { label: "Sign offer letter & NDA", done: true },
                  { label: "Complete security training", done: true },
                  { label: "Set up dev environment", done: true },
                  { label: "Schedule 1-on-1 with manager", done: false },
                  { label: "Benefits enrollment", done: false },
                ].map((task) => (
                  <div
                    key={task.label}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${
                      task.done
                        ? "bg-white border-gray-100 opacity-60"
                        : "bg-white border-indigo-100"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                        task.done ? "bg-green-100" : "border-2 border-indigo-300"
                      }`}
                    >
                      {task.done && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                    </div>
                    <span
                      className={`text-sm ${
                        task.done ? "line-through text-gray-400" : "text-gray-700 font-medium"
                      }`}
                    >
                      {task.label}
                    </span>
                    {!task.done && (
                      <span className="ml-auto text-xs text-indigo-500 font-medium">Due today</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="bg-indigo-600 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center text-white">
              <p className="text-3xl md:text-4xl font-bold mb-1">{s.value}</p>
              <p className="text-indigo-200 text-sm font-medium capitalize">{s.label}</p>
              <p className="text-indigo-300 text-xs mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything your team needs
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            From the new hire's first login to the manager's progress report — one tool handles it all.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="p-7 rounded-2xl border border-gray-200 hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why it matters */}
      <section className="bg-gray-50 border-y border-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Clock,
              title: "Cut onboarding time in half",
              body: "Structured workflows eliminate the guesswork. New hires know exactly what to do and when — from day one to day ten.",
            },
            {
              icon: ShieldCheck,
              title: "Never miss a compliance deadline",
              body: "Automatic reminders at 24h and 48h keep compliance documents on track. HR stops chasing signatures manually.",
            },
            {
              icon: BarChart3,
              title: "Full visibility for managers",
              body: "A live dashboard shows where every new hire stands. Spot bottlenecks and intervene before they become problems.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col gap-3">
                <div className="h-10 w-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                  <Icon className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Ready to fix onboarding?
        </h2>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10">
          Join the teams that have eliminated manual follow-ups and cut onboarding time in half. Early access is free.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="you@company.com"
            className="flex-1 w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap text-sm">
            Request access
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-4">No credit card required. Free for up to 5 hires/month.</p>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <CheckCircle2 className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-medium text-gray-600">OnboardIQ</span>
          </div>
          <p>© 2025 OnboardIQ. Built for teams that move fast.</p>
        </div>
      </footer>
    </div>
  );
}
