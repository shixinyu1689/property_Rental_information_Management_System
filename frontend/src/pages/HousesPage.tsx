import { Filter, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionTitle } from "@/components/SectionTitle";
import { createHouse, fetchAvailableHouses } from "@/services/api";
import { useAppStore } from "@/store/useAppStore";
import type { HouseFormData, HouseItem } from "@/types";
import { mockHouses } from "@/utils/mockData";

const initialForm: HouseFormData = {
  ownerId: 1,
  district: "城关区",
  address: "",
  area: 60,
  houseType: "两室一厅",
  decorationLevel: "简装",
  monthlyRent: 1800,
  remark: "",
};

export function HousesPage() {
  const [district, setDistrict] = useState("");
  const [maxRent, setMaxRent] = useState(2500);
  const [houses, setHouses] = useState<HouseItem[]>([]);
  const [form, setForm] = useState(initialForm);
  const [statusText, setStatusText] = useState("正在同步后端房源数据...");
  const localHouses = useAppStore((state) => state.localHouses);
  const addLocalHouse = useAppStore((state) => state.addLocalHouse);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchAvailableHouses({ district, maxRent });
        setHouses(data);
        setStatusText("当前展示的是后端实时房源数据");
      } catch {
        const fallback = (localHouses.length ? localHouses : mockHouses).filter((house) => {
          const districtMatched = district ? house.district === district : true;
          return districtMatched && house.monthly_rent <= maxRent;
        });
        setHouses(fallback);
        setStatusText("后端暂不可用，当前展示的是本地演示房源数据");
      }
    }
    void loadData();
  }, [district, maxRent, localHouses]);

  const districtSummary = useMemo(() => {
    return ["城关区", "七里河区", "安宁区", "西固区"].map((item) => ({
      district: item,
      total: houses.filter((house) => house.district === item).length,
    }));
  }, [houses]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await createHouse(form);
      setStatusText("房源已提交到后端，状态为待审核");
    } catch {
      addLocalHouse(form);
      setStatusText("后端未响应，已将房源添加到本地演示列表");
    }
    setForm(initialForm);
  }

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="House Management"
        title="房源管理与区域筛选"
        description="用于演示房主信息审核后录入房源、管理员按区域查看房源与月租信息的完整前端操作流程。"
        action={
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
            {statusText}
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
              <Filter className="h-4 w-4 text-cyan-300" />
              筛选条件
            </div>
            <select className="field-input max-w-[180px]" value={district} onChange={(e) => setDistrict(e.target.value)}>
              <option value="">全部区域</option>
              <option value="城关区">城关区</option>
              <option value="七里河区">七里河区</option>
              <option value="安宁区">安宁区</option>
              <option value="西固区">西固区</option>
            </select>
            <input
              className="field-input max-w-[180px]"
              type="number"
              value={maxRent}
              onChange={(e) => setMaxRent(Number(e.target.value))}
              placeholder="租金上限"
            />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {houses.map((house) => (
              <article key={house.id} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/40 hover:bg-cyan-400/5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">{house.district}</p>
                    <h3 className="mt-2 text-lg font-medium text-white">{house.address}</h3>
                  </div>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                    {house.status}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-sm text-slate-300">
                  <div>
                    <p className="text-slate-500">面积</p>
                    <p className="mt-1 text-white">{house.area} ㎡</p>
                  </div>
                  <div>
                    <p className="text-slate-500">户型</p>
                    <p className="mt-1 text-white">{house.house_type}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">月租</p>
                    <p className="mt-1 text-white">¥ {house.monthly_rent}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <form className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6" onSubmit={handleSubmit}>
            <div className="flex items-center gap-2 text-sm text-cyan-200">
              <Plus className="h-4 w-4" />
              新增房源
            </div>
            <div className="mt-5 grid gap-4">
              <input className="field-input" value={form.ownerId} type="number" onChange={(e) => setForm({ ...form, ownerId: Number(e.target.value) })} placeholder="房主编号" />
              <select className="field-input" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>
                <option value="城关区">城关区</option>
                <option value="七里河区">七里河区</option>
                <option value="安宁区">安宁区</option>
                <option value="西固区">西固区</option>
              </select>
              <input className="field-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="详细地址" />
              <input className="field-input" value={form.area} type="number" onChange={(e) => setForm({ ...form, area: Number(e.target.value) })} placeholder="面积" />
              <input className="field-input" value={form.houseType} onChange={(e) => setForm({ ...form, houseType: e.target.value })} placeholder="户型" />
              <input className="field-input" value={form.monthlyRent} type="number" onChange={(e) => setForm({ ...form, monthlyRent: Number(e.target.value) })} placeholder="月租金" />
              <button className="primary-button" type="submit">提交房源</button>
            </div>
          </form>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">区域汇总</p>
            <div className="mt-5 space-y-4">
              {districtSummary.map((item) => (
                <div key={item.district} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                  <span className="text-slate-300">{item.district}</span>
                  <span className="text-white">{item.total} 套</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
