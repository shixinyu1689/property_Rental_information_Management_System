import { Building2, ChartColumn, FilePenLine, HandCoins, LayoutDashboard, LogOut } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAppStore } from "@/store/useAppStore";

const navItems = [
  { to: "/dashboard", label: "系统首页", icon: LayoutDashboard },
  { to: "/houses", label: "房源管理", icon: Building2 },
  { to: "/leases", label: "租赁签约", icon: FilePenLine },
  { to: "/subsidies", label: "补助核算", icon: HandCoins },
  { to: "/stats", label: "查询统计", icon: ChartColumn },
];

export function Layout() {
  const navigate = useNavigate();
  const currentUser = useAppStore((state) => state.currentUser);
  const setCurrentUser = useAppStore((state) => state.setCurrentUser);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(31,111,235,0.28),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(245,184,61,0.16),transparent_22%),#050b16] text-white">
      <div className="mx-auto grid min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel-surface flex flex-col gap-6 p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-300/80">Lanzhou Rental</p>
            <h1 className="mt-3 text-2xl font-semibold">房屋租赁信息管理系统</h1>
            <p className="mt-2 text-sm text-slate-400">面向兰州本地单位职工租赁与补助业务的可演示前端平台</p>
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">当前用户</p>
            <p className="mt-3 text-lg font-medium text-white">{currentUser?.realName ?? "未登录"}</p>
            <p className="mt-1 text-sm text-slate-400">{currentUser?.roleCode ?? "访客"}</p>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "bg-cyan-400/15 text-white shadow-[0_10px_30px_rgba(14,165,233,0.2)]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setCurrentUser(null);
              navigate("/");
            }}
            className="mt-auto flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-orange-300/40 hover:bg-orange-400/10"
          >
            <LogOut className="h-4 w-4" />
            退出系统
          </button>
        </aside>

        <main className="panel-surface overflow-hidden p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
