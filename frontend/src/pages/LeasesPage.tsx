import { useEffect, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { SectionTitle } from "@/components/SectionTitle";
import { fetchLeasesByTenant, signLease } from "@/services/api";
import { useAppStore } from "@/store/useAppStore";
import type { LeaseFormData, LeaseItem } from "@/types";
import { mockLeases } from "@/utils/mockData";

const initialForm: LeaseFormData = {
  houseId: 1,
  tenantUserId: 2,
  startDate: "2026-07-01",
  endDate: "2027-06-30",
  monthlyRent: 1800,
  deposit: 1800,
};

export function LeasesPage() {
  const [form, setForm] = useState(initialForm);
  const [leases, setLeases] = useState<LeaseItem[]>([]);
  const [message, setMessage] = useState("合同数据加载中...");
  const currentUser = useAppStore((state) => state.currentUser);
  const localLeases = useAppStore((state) => state.localLeases);
  const addLocalLease = useAppStore((state) => state.addLocalLease);

  useEffect(() => {
    async function loadData() {
      const tenantId = currentUser?.userId ?? 2;
      try {
        const data = await fetchLeasesByTenant(tenantId);
        setLeases(data);
        setMessage("当前展示的是后端合同数据");
      } catch {
        setLeases(localLeases.length ? localLeases : mockLeases);
        setMessage("后端未返回合同数据，已切换到本地演示模式");
      }
    }
    void loadData();
  }, [currentUser?.userId, localLeases]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const contractNo = await signLease(form);
      setMessage(`后端签约成功，合同编号 ${contractNo}`);
    } catch {
      addLocalLease(form);
      setMessage("后端暂不可用，已在本地演示数据中生成合同");
    }
    setForm(initialForm);
  }

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Lease Workflow"
        title="租赁签约与合同管理"
        description="该页面对应课程设计中的租赁业务模块，覆盖合同生成、租金录入、押金维护和合同列表查看。"
        action={<div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{message}</div>}
      />

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <form className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6" onSubmit={handleSubmit}>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">合同签约表单</p>
          <div className="mt-5 grid gap-4">
            <input className="field-input" type="number" value={form.houseId} onChange={(e) => setForm({ ...form, houseId: Number(e.target.value) })} placeholder="房源编号" />
            <input className="field-input" type="number" value={form.tenantUserId} onChange={(e) => setForm({ ...form, tenantUserId: Number(e.target.value) })} placeholder="承租人编号" />
            <input className="field-input" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            <input className="field-input" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            <input className="field-input" type="number" value={form.monthlyRent} onChange={(e) => setForm({ ...form, monthlyRent: Number(e.target.value) })} placeholder="月租金" />
            <input className="field-input" type="number" value={form.deposit} onChange={(e) => setForm({ ...form, deposit: Number(e.target.value) })} placeholder="押金" />
            <button className="primary-button" type="submit">生成合同</button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-cyan-300/75">合同列表</p>
            <DataTable
              columns={[
                { key: "contract", title: "合同编号", render: (row) => row.contract_no },
                { key: "district", title: "区域", render: (row) => row.district },
                { key: "rent", title: "月租金", render: (row) => `¥ ${row.monthly_rent}` },
                { key: "period", title: "租期", render: (row) => `${row.start_date} 至 ${row.end_date}` },
                {
                  key: "status",
                  title: "状态",
                  render: (row) => <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">{row.status}</span>,
                },
              ]}
              data={leases}
              emptyText="暂无合同数据"
            />
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">业务提示</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>1. 签约前需确认房源状态为待租或可用。</li>
              <li>2. 合同生效后，房源状态应同步变更为“已出租”。</li>
              <li>3. 合同是补助申请的前置条件，答辩时可串联后续补助流程演示。</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
