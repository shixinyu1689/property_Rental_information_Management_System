import type {
  DashboardStats,
  HouseItem,
  LeaseItem,
  LoginResponseData,
  SubsidyItem,
} from "@/types";

export const demoAccounts = [
  { label: "管理员", username: "admin", password: "123456", roleCode: "ADMIN" },
  { label: "租房职工", username: "tenant01", password: "123456", roleCode: "TENANT" },
  { label: "财务审核员", username: "finance01", password: "123456", roleCode: "FINANCE" },
];

export const mockUsers: Record<string, LoginResponseData> = {
  admin: {
    userId: 1,
    username: "admin",
    realName: "系统管理员",
    roleCode: "ADMIN",
    token: "LOCAL-ADMIN",
  },
  tenant01: {
    userId: 2,
    username: "tenant01",
    realName: "王晓丽",
    roleCode: "TENANT",
    token: "LOCAL-TENANT",
  },
  finance01: {
    userId: 3,
    username: "finance01",
    realName: "刘会计",
    roleCode: "FINANCE",
    token: "LOCAL-FINANCE",
  },
};

export const mockHouses: HouseItem[] = [
  {
    id: 1,
    district: "城关区",
    address: "雁滩路某小区2-1-502",
    area: 68,
    house_type: "两室一厅",
    monthly_rent: 1800,
    status: "AVAILABLE",
  },
  {
    id: 2,
    district: "七里河区",
    address: "西站十字附近某家属院3-2-401",
    area: 82,
    house_type: "两室两厅",
    monthly_rent: 2200,
    status: "AVAILABLE",
  },
  {
    id: 3,
    district: "安宁区",
    address: "大学城周边某公寓1-1-1203",
    area: 55,
    house_type: "一室一厅",
    monthly_rent: 1600,
    status: "AVAILABLE",
  },
  {
    id: 4,
    district: "西固区",
    address: "福利路某社区5-3-602",
    area: 60,
    house_type: "两室一厅",
    monthly_rent: 1500,
    status: "AVAILABLE",
  },
];

export const mockLeases: LeaseItem[] = [
  {
    contract_no: "LZHT-20260622001",
    district: "城关区",
    address: "雁滩路某小区2-1-502",
    start_date: "2026-06-01",
    end_date: "2027-05-31",
    monthly_rent: 1800,
    status: "ACTIVE",
  },
  {
    contract_no: "LZHT-20260622002",
    district: "安宁区",
    address: "大学城周边某公寓1-1-1203",
    start_date: "2026-06-15",
    end_date: "2027-06-14",
    monthly_rent: 1600,
    status: "ACTIVE",
  },
];

export const mockSubsidies: SubsidyItem[] = [
  {
    id: 1,
    contract_id: 1001,
    employee_level: "普通职工",
    subsidy_base: 1800,
    subsidy_amount: 720,
    status: "PENDING",
    created_at: "2026-06-20 10:00:00",
  },
  {
    id: 2,
    contract_id: 1002,
    employee_level: "骨干职工",
    subsidy_base: 1600,
    subsidy_amount: 800,
    status: "APPROVED",
    created_at: "2026-06-21 09:20:00",
  },
];

export const mockStats: DashboardStats = {
  houseTotal: 48,
  leaseTotal: 26,
  subsidyPending: 6,
  subsidyMonthly: 18600,
};

export const districtMetrics = [
  { district: "城关区", total: 16, rent: 1980 },
  { district: "七里河区", total: 11, rent: 1860 },
  { district: "安宁区", total: 13, rent: 1710 },
  { district: "西固区", total: 8, rent: 1540 },
];

export const subsidyRules = [
  { level: "普通职工", rate: "40%", upper: 1800, note: "适用基础保障型住房补助" },
  { level: "骨干职工", rate: "50%", upper: 2200, note: "适用业务骨干与重点岗位职工" },
  { level: "高层次人才", rate: "60%", upper: 3000, note: "适用高层次人才引进与留用" },
];
