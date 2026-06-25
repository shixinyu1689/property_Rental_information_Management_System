import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  HouseFormData,
  HouseItem,
  LeaseFormData,
  LeaseItem,
  LoginResponseData,
  SubsidyFormData,
  SubsidyItem,
} from "@/types";
import { mockHouses, mockLeases, mockSubsidies } from "@/utils/mockData";

interface AppState {
  currentUser: LoginResponseData | null;
  localHouses: HouseItem[];
  localLeases: LeaseItem[];
  localSubsidies: SubsidyItem[];
  setCurrentUser: (user: LoginResponseData | null) => void;
  addLocalHouse: (payload: HouseFormData) => void;
  addLocalLease: (payload: LeaseFormData) => void;
  addLocalSubsidy: (payload: SubsidyFormData & { amount: number; base: number }) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      localHouses: mockHouses,
      localLeases: mockLeases,
      localSubsidies: mockSubsidies,
      setCurrentUser: (user) => set({ currentUser: user }),
      addLocalHouse: (payload) =>
        set((state) => ({
          localHouses: [
            {
              id: state.localHouses.length + 1,
              district: payload.district,
              address: payload.address,
              area: payload.area,
              house_type: payload.houseType,
              monthly_rent: payload.monthlyRent,
              status: "PENDING",
            },
            ...state.localHouses,
          ],
        })),
      addLocalLease: (payload) =>
        set((state) => ({
          localLeases: [
            {
              contract_no: `LZHT-LOCAL-${Date.now()}`,
              district: "兰州本地",
              address: `房源编号 ${payload.houseId}`,
              start_date: payload.startDate,
              end_date: payload.endDate,
              monthly_rent: payload.monthlyRent,
              status: "ACTIVE",
            },
            ...state.localLeases,
          ],
        })),
      addLocalSubsidy: (payload) =>
        set((state) => ({
          localSubsidies: [
            {
              id: Date.now(),
              contract_id: payload.contractId,
              employee_level: payload.employeeLevel,
              subsidy_base: payload.base,
              subsidy_amount: payload.amount,
              status: "PENDING",
              created_at: new Date().toLocaleString("zh-CN", { hour12: false }),
            },
            ...state.localSubsidies,
          ],
        })),
    }),
    {
      name: "lz-house-rental-frontend-store",
    },
  ),
);
