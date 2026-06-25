import { Building2, CircleDashed, Landmark, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/services/api";
import { useAppStore } from "@/store/useAppStore";
import { demoAccounts } from "@/utils/mockData";

export function LoginPage() {
  const navigate = useNavigate();
  const setCurrentUser = useAppStore((state) => state.setCurrentUser);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await login(username, password);
      setCurrentUser(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "登录失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(31,111,235,0.45),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(245,184,61,0.18),transparent_20%),linear-gradient(135deg,#040816,#0a1630_48%,#06101f)] px-4 py-8 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">
            <CircleDashed className="h-3.5 w-3.5" />
            兰州单位职工租赁业务驾驶舱
          </div>
          <h1 className="mt-6 font-display text-5xl leading-tight text-white">
            房屋租赁信息管理系统
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            聚焦城关区、七里河区、安宁区与西固区房源管理、租赁签约和房租补助核算，
            为课程设计答辩提供完整、真实、可交互的业务展示界面。
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="feature-card">
              <Building2 className="h-5 w-5 text-cyan-200" />
              <p className="mt-3 text-sm font-medium">房源动态管理</p>
              <p className="mt-2 text-sm text-slate-400">支持新增房源、区域筛选、状态标记与租金展示</p>
            </div>
            <div className="feature-card">
              <Landmark className="h-5 w-5 text-amber-200" />
              <p className="mt-3 text-sm font-medium">补助规则落地</p>
              <p className="mt-2 text-sm text-slate-400">围绕职工级别、租金上限与财务审核进行核算</p>
            </div>
            <div className="feature-card">
              <ShieldCheck className="h-5 w-5 text-emerald-200" />
              <p className="mt-3 text-sm font-medium">政务化风格演示</p>
              <p className="mt-2 text-sm text-slate-400">深色驾驶舱视觉适配课程设计答辩与系统截图展示</p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-8 shadow-[0_30px_100px_rgba(2,6,23,0.6)] backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">用户登录</p>
          <h2 className="mt-3 text-3xl font-semibold">进入业务控制台</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            该页面已接入现有后端登录接口；若后端暂未启动，系统会自动切换为本地演示模式。
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">账号</span>
              <input
                className="field-input"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="请输入账号"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">密码</span>
              <input
                className="field-input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="请输入密码"
              />
            </label>
            {error ? <div className="rounded-2xl border border-orange-300/20 bg-orange-400/10 px-4 py-3 text-sm text-orange-100">{error}</div> : null}
            <button className="primary-button w-full" type="submit" disabled={loading}>
              {loading ? "登录中..." : "进入系统"}
            </button>
          </form>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-medium text-white">演示账号</p>
            <div className="mt-4 space-y-3">
              {demoAccounts.map((account) => (
                <button
                  key={account.username}
                  type="button"
                  onClick={() => {
                    setUsername(account.username);
                    setPassword(account.password);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
                >
                  <span>{account.label}</span>
                  <span className="text-slate-400">{account.username} / {account.password}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
