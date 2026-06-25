import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone?: "blue" | "gold" | "green" | "orange";
}

const toneClassMap = {
  blue: "from-sky-500/25 to-cyan-300/10 text-sky-200",
  gold: "from-amber-400/30 to-yellow-200/10 text-amber-200",
  green: "from-emerald-500/25 to-teal-200/10 text-emerald-200",
  orange: "from-orange-500/25 to-amber-200/10 text-orange-200",
};

export function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = "blue",
}: StatCardProps) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-slate-950/50 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.45)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
      <div className={`inline-flex rounded-2xl bg-gradient-to-br p-3 ${toneClassMap[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-4 text-sm text-slate-300">{title}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-400">{hint}</p>
    </div>
  );
}
