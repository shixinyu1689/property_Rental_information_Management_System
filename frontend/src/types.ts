export type RoleCode = "ADMIN" | "TENANT" | "FINANCE";

export interface LoginResponseData {
  userId: number;
  username: string;
  realName: string;
  roleCode: RoleCode;
  token: string;
}

export interface HouseItem {
  id: number;
  district: string;
  address: string;
  area: number;
  house_type: string;
  monthly_rent: number;
  status: string;
}

export interface LeaseItem {
  contract_no: string;
  district: string;
  address: string;
  start_date: string;
  end_date: string;
  monthly_rent: number;
  status: string;
}

export interface SubsidyItem {
  id: number;
  contract_id: number;
  employee_level: string;
  subsidy_base: number;
  subsidy_amount: number;
  status: string;
  created_at: string;
}

export interface DashboardStats {
  houseTotal: number;
  leaseTotal: number;
  subsidyPending: number;
  subsidyMonthly: number;
}

export interface HouseFormData {
  ownerId: number;
  district: string;
  address: string;
  area: number;
  houseType: string;
  decorationLevel: string;
  monthlyRent: number;
  remark: string;
}

export interface LeaseFormData {
  houseId: number;
  tenantUserId: number;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
}

export interface SubsidyFormData {
  contractId: number;
  employeeLevel: string;
}
