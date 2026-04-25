import { useState, useEffect, useRef } from "react";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  TrendingUp,
  Bell,
  Search,
  ChevronRight,
  Cpu,
} from "lucide-react";

interface Hire {
  id: number;
  name: string;
  role: string;
  team: string;
  day: number;
  progress: number;
  status: "on-track" | "at-risk" | "completed";
  pendingTask: string;
  buddy: string;
  avatar: string;
}

const HIRES: Hire[] = [
  {
    id: 1,
    name: "Jordan Park",
    role: "Frontend Developer",
    team: "Engineering",
    day: 3,
    progress: 68,
    status: "on-track",
    pendingTask: "Benefits enrollment",
    buddy: "Alex Chen",
    avatar: "JP",
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "Product Manager",
    team: "Product",
    day: 7,
    progress: 91,
    status: "on-track",
    pendingTask: "Role-specific training",
    buddy: "Sarah Mitchell",
    avatar: "PN",
  },
  {
    id: 3,
    name: "Marcus Webb",
    role: "UX Designer",
    team: "Design",
    day: 2,
    progress: 34,
    status: "at-risk",
    pendingTask: "Sign NDA",
    buddy: "Maya Torres",
    avatar: "MW",
  },
  {
    id: 4,
    name: "Chloe Huang",
    role: "Backend Engineer",
    team: "Engineering",
    day: 10,
    progress: 100,
    status: "completed",
    pendingTask: "—",
    buddy: "Alex Chen",
    avatar: "CH",
  },
  {
    id: 5,
    name: "Devin Ross",
    role: "People Ops",
    team: "HR",
    day: 5,
    progress: 52,
    status: "at-risk",
    pendingTask: "Security training",
    buddy: "Sarah Mitchell",
    avatar: "DR",
  },
];

const EVENTS = [
  { time: "2m ago", text: "Priya Nair completed Compliance Training", type: "success" },
  { time: "14m ago", text: "Marcus Webb has not signed NDA — 36h overdue", type: "warning" },
  { time: "1h ago", text: "Jordan Park scheduled 1-on-1 with manager", type: "success" },
  { time: "3h ago", text: "Devin Ross missed Security Training deadline", type: "warning" },
  { time: "5h ago", text: "Chloe Huang completed all onboarding tasks", type: "success" },
  { time: "8h ago", text: "Reminder sent to Marcus Webb (NDA)", type: "info" },
];

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef<number | null>(null);

  useEffect(() => {
    const duration = 1200;
    function frame(ts: number) {
      if (!start.current) start.current = ts;
      const t = Math.min((ts - start.current) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(ease * target));
      if (t < 1) raf.current = requestAnimationFrame(frame);
    }
    raf.current = requestAnimationFrame(frame);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target]);

  return <>{val}{suffix}</>;
}

function ProgressBar({ value, color = "bg-indigo-500" }: { value: number; color?: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 80);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

const STATUS_CONFIG = {
  "on-track": { label: "On Track", color: "bg-green-50 text-green-700 border-green-100" },
  "at-risk": { label: "At Risk", color: "bg-amber-50 text-amber-700 border-amber-100" },
  "completed": { label: "Completed", color: "bg-indigo-50 text-indigo-700 border-indigo-100" },
};

export default function Dashboard({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "on-track" | "at-risk" | "completed">("all");
  const [liveTime, setLiveTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setLiveTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const filtered = HIRES.filter((h) => {
    const matchSearch =
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.role.toLowerCase().includes(search.toLowerCase()) ||
      h.team.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || h.status === filter;
    return matchSearch && matchFilter;
  });

  const avgProgress = Math.round(HIRES.reduce((s, h) => s + h.progress, 0) / HIRES.length);
  const atRisk = HIRES.filter((h) => h.status === "at-risk").length;
  const completed = HIRES.filter((h) => h.status === "completed").length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top nav */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              <div className="h-7 w-7 rounded-md bg-indigo-600 flex items-center justify-center">
                <Cpu className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-semibold text-gray-900">OnboardIQ</span>
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-medium text-gray-700">HR Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 tabular-nums">
              Live · {liveTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
            <div className="relative">
              <Bell className="h-4.5 w-4.5 text-gray-400" />
              <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">2</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Onboarding Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Q3 cohort · {HIRES.length} active new hires</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-indigo-500" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Active Hires</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              <AnimatedNumber target={HIRES.length} />
            </p>
            <p className="text-xs text-gray-400 mt-1">Q3 cohort</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Avg. Progress</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              <AnimatedNumber target={avgProgress} suffix="%" />
            </p>
            <ProgressBar value={avgProgress} color="bg-green-400" />
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">At Risk</span>
            </div>
            <p className="text-3xl font-bold text-amber-600">
              <AnimatedNumber target={atRisk} />
            </p>
            <p className="text-xs text-gray-400 mt-1">Need attention</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-4 w-4 text-indigo-500" />
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Completed</span>
            </div>
            <p className="text-3xl font-bold text-indigo-600">
              <AnimatedNumber target={completed} />
            </p>
            <p className="text-xs text-gray-400 mt-1">Fully onboarded</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Hire table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
              <h2 className="font-semibold text-gray-900 text-sm">New Hires</h2>
              <div className="flex items-center gap-2 flex-1 max-w-xs">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search…"
                    className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as typeof filter)}
                  className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white"
                >
                  <option value="all">All</option>
                  <option value="on-track">On Track</option>
                  <option value="at-risk">At Risk</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-gray-50">
              {filtered.map((hire) => {
                const cfg = STATUS_CONFIG[hire.status];
                return (
                  <div key={hire.id} className="px-5 py-4 hover:bg-gray-50/60 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {hire.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-semibold text-gray-900">{hire.name}</p>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${cfg.color}`}>
                            {cfg.label}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{hire.role} · {hire.team} · Day {hire.day}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="flex-1">
                            <ProgressBar
                              value={hire.progress}
                              color={
                                hire.status === "completed"
                                  ? "bg-indigo-500"
                                  : hire.status === "at-risk"
                                  ? "bg-amber-400"
                                  : "bg-green-400"
                              }
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-600 tabular-nums w-8 text-right">
                            {hire.progress}%
                          </span>
                        </div>
                        {hire.status !== "completed" && (
                          <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Next: {hire.pendingTask}
                          </p>
                        )}
                      </div>

                      <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-400 transition-colors shrink-0" />
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-10">No results.</p>
              )}
            </div>
          </div>

          {/* Activity feed */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 text-sm">Live Activity</h2>
              <span className="flex items-center gap-1.5 text-[10px] text-green-600 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                Real-time
              </span>
            </div>
            <div className="divide-y divide-gray-50">
              {EVENTS.map((ev, i) => (
                <div key={i} className="px-5 py-3.5">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${
                      ev.type === "success" ? "bg-green-400" :
                      ev.type === "warning" ? "bg-amber-400" : "bg-blue-400"
                    }`} />
                    <div>
                      <p className="text-xs text-gray-700 leading-snug">{ev.text}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{ev.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
