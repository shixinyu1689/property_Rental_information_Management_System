import { BellDot, Building2, FileText, HandCoins, MapPinned } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { StatCard } from "@/components/StatCard";
import { useAppStore } from "@/store/useAppStore";
import { districtMetrics, mockStats } from "@/utils/mockData";

export function DashboardPage() {
  const currentUser = useAppStore((state) => state.currentUser);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(31,111,235,0.18),rgba(15,23,42,0.25)),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))] p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">系统总览</p>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-white">
              欢迎，{currentUser?.realName ?? "演示用户"}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
              当前页面聚焦房源、合同、补助与区域分布四类课程设计核心指标，
              便于在答辩中快速展示系统的信息化管理能力。
            </p>
          </div>
          <div className="rounded-3xl border border-emerald-300/20 bg-emerald-400/10 px-5 py-4 text-sm text-emerald-100">
            <span className="inline-flex items-center gap-2">
              <BellDot className="h-4 w-4" />
              系统运行状态正常，支持前后端联调与本地演示双模式
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="可管理房源总数" value={`${mockStats.houseTotal} 套`} hint="覆盖城关区、七里河区、安宁区、西固区" icon={Building2} tone="blue" />
        <StatCard title="生效租赁合同" value={`${mockStats.leaseTotal} 份`} hint="当前在租合同持续纳入补助资格校验" icon={FileText} tone="gold" />
        <StatCard title="待审核补助申请" value={`${mockStats.subsidyPending} 条`} hint="财务审核员可在补助核算页集中处理" icon={HandCoins} tone="green" />
        <StatCard title="本月补助金额" value={`¥ ${mockStats.subsidyMonthly}`} hint="用于展示单位阶段性住房保障投入" icon={MapPinned} tone="orange" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <SectionTitle
            eyebrow="Regional Heat"
            title="兰州区域房源分布"
            description="通过区域房源数量与平均月租展示本地化业务场景，突出不同城区的租赁资源分布情况。"
          />
          <div className="mt-8 space-y-5">
            {districtMetrics.map((item) => (
              <div key={item.district}>
                <div className="mb-2 flex items-center justify-between text-sm text-slate-200">
                  <span>{item.district}</span>
                  <span>{item.total} 套 / 平均租金 ¥{item.rent}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-900/80">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${(item.total / 16) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <SectionTitle
            eyebrow="Work Board"
            title="近期待办"
            description="答辩时可重点说明系统如何支持管理员与财务人员分工协作。"
          />
          <div className="mt-8 space-y-4">
            {[
              "审核 3 条新发布房源，重点检查产权证明与租金合理性",
              "签约 2 份职工租赁合同，确认起租日期与押金信息",
              "处理 6 条待审核补助申请，复核人员级别与补助标准",
              "导出月度统计报表，用于财务汇总与课程设计展示",
            ].map((item, index) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">任务 {index + 1}</p>
                <p className="mt-2 text-sm leading-7 text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
