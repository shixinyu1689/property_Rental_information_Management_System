import { SectionTitle } from "@/components/SectionTitle";
import { districtMetrics, mockStats } from "@/utils/mockData";

export function StatsPage() {
  const maxTotal = Math.max(...districtMetrics.map((item) => item.total));

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Analytics"
        title="查询统计与答辩展示"
        description="该页面用于集中展示课程设计所需的区域统计、合同分布、补助金额汇总等结果，可直接用于系统截图与答辩讲解。"
      />

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">区域房源柱状图</p>
          <div className="mt-8 space-y-6">
            {districtMetrics.map((item) => (
              <div key={item.district} className="grid gap-2 md:grid-cols-[120px_minmax(0,1fr)_100px] md:items-center">
                <span className="text-sm text-slate-200">{item.district}</span>
                <div className="h-4 rounded-full bg-slate-900/80">
                  <div
                    className="h-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
                    style={{ width: `${(item.total / maxTotal) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-slate-400">{item.total} 套</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">关键摘要</p>
          <div className="mt-6 grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">本月补助总额</p>
              <p className="mt-2 text-3xl font-semibold text-white">¥ {mockStats.subsidyMonthly}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">合同生效率</p>
              <p className="mt-2 text-3xl font-semibold text-white">92%</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">待审核房源占比</p>
              <p className="mt-2 text-3xl font-semibold text-white">18%</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { title: "房源分布说明", text: "城关区房源数量最多，适合突出市区核心区域房租较高、补助压力更大的业务背景。" },
          { title: "合同状态说明", text: "在租合同占主导，续租与退租可作为后续系统优化方向在答辩中补充说明。" },
          { title: "补助审核说明", text: "补助申请须与合同、人员级别及财务审核环节联动，体现系统的规则化与可追溯性。" },
        ].map((item) => (
          <article key={item.title} className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
            <p className="text-lg font-medium text-white">{item.title}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
