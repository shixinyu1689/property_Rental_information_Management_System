import { useEffect, useMemo, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { SectionTitle } from "@/components/SectionTitle";
import { applySubsidy, fetchSubsidiesByUser } from "@/services/api";
import { useAppStore } from "@/store/useAppStore";
import type { SubsidyFormData, SubsidyItem } from "@/types";
import { mockSubsidies, subsidyRules } from "@/utils/mockData";

const rateMap: Record<string, { rate: number; upper: number }> = {
  普通职工: { rate: 0.4, upper: 1800 },
  骨干职工: { rate: 0.5, upper: 2200 },
  高层次人才: { rate: 0.6, upper: 3000 },
};

const initialForm: SubsidyFormData = {
  contractId: 1001,
  employeeLevel: "普通职工",
};

export function SubsidiesPage() {
  const [form, setForm] = useState(initialForm);
  const [subsidies, setSubsidies] = useState<SubsidyItem[]>([]);
  const [message, setMessage] = useState("等待补助记录加载");
  const currentUser = useAppStore((state) => state.currentUser);
  const localSubsidies = useAppStore((state) => state.localSubsidies);
  const addLocalSubsidy = useAppStore((state) => state.addLocalSubsidy);

  const preview = useMemo(() => {
    const config = rateMap[form.employeeLevel];
    const base = Math.min(1800, config.upper);
    return {
      base,
      amount: Number((base * config.rate).toFixed(2)),
      rate: `${config.rate * 100}%`,
    };
  }, [form.employeeLevel]);

  useEffect(() => {
    async function loadData() {
      const userId = currentUser?.userId ?? 2;
      try {
        const data = await fetchSubsidiesByUser(userId);
        setSubsidies(data);
        setMessage("当前展示的是后端补助记录");
      } catch {
        setSubsidies(localSubsidies.length ? localSubsidies : mockSubsidies);
        setMessage("后端未返回补助记录，当前使用本地演示数据");
      }
    }
    void loadData();
  }, [currentUser?.userId, localSubsidies]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await applySubsidy(form);
      setMessage("补助申请已提交到后端，等待财务审核");
    } catch {
      addLocalSubsidy({ ...form, amount: preview.amount, base: preview.base });
      setMessage("后端暂不可用，已在本地演示记录中生成补助申请");
    }
  }

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Subsidy Engine"
        title="房租补助核算与审核展示"
        description="该页面重点呼应课程设计中“房租补助核算管理”要求，展示制度规则、自动计算和申请记录。"
        action={<div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{message}</div>}
      />

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">补助规则</p>
            <div className="mt-5 space-y-4">
              {subsidyRules.map((rule) => (
                <div key={rule.level} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{rule.level}</p>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100">{rule.rate}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">租金上限：¥ {rule.upper}</p>
                  <p className="mt-1 text-sm text-slate-400">{rule.note}</p>
                </div>
              ))}
            </div>
          </div>

          <form className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6" onSubmit={handleSubmit}>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">补助申请</p>
            <div className="mt-5 grid gap-4">
              <input className="field-input" type="number" value={form.contractId} onChange={(e) => setForm({ ...form, contractId: Number(e.target.value) })} placeholder="合同编号" />
              <select className="field-input" value={form.employeeLevel} onChange={(e) => setForm({ ...form, employeeLevel: e.target.value })}>
                <option value="普通职工">普通职工</option>
                <option value="骨干职工">骨干职工</option>
                <option value="高层次人才">高层次人才</option>
              </select>
              <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">
                <p>预估补助比例：{preview.rate}</p>
                <p className="mt-2">核算基数：¥ {preview.base}</p>
                <p className="mt-2 text-lg font-medium">建议补助金额：¥ {preview.amount}</p>
              </div>
              <button className="primary-button" type="submit">提交补助申请</button>
            </div>
          </form>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-cyan-300/75">补助记录</p>
          <DataTable
            columns={[
              { key: "contract", title: "合同编号", render: (row) => row.contract_id },
              { key: "level", title: "职工级别", render: (row) => row.employee_level },
              { key: "base", title: "核算基数", render: (row) => `¥ ${row.subsidy_base}` },
              { key: "amount", title: "补助金额", render: (row) => `¥ ${row.subsidy_amount}` },
              {
                key: "status",
                title: "状态",
                render: (row) => <span className="rounded-full border border-amber-300/20 bg-amber-400/10 px-3 py-1 text-xs text-amber-100">{row.status}</span>,
              },
              { key: "created", title: "申请时间", render: (row) => row.created_at },
            ]}
            data={subsidies}
            emptyText="暂无补助记录"
          />
        </div>
      </section>
    </div>
  );
}
