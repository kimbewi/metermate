export type Household = {
  id: string;
  name: string;
  created_at: string;
};

export type Profile = {
  id: string;
  household_id: string | null;
  role: 'Admin' | 'Member';
  full_name: string | null;
  created_at: string;
};

export type Utility = {
  id: string;
  household_id: string;
  name: string;
  type: 'Metered_Variable' | 'Fixed_Split';
  unit_of_measurement: string | null;
  created_at: string;
};

export type Enrollment = {
  id: string;
  user_id: string;
  utility_id: string;
  submeter_id: string | null;
  is_active: boolean;
};

export type MainBill = {
  id: string;
  utility_id: string;
  billing_period_start: string;
  billing_period_end: string;
  total_amount_due: number;
  total_consumption: number | null;
  status: 'Draft' | 'Finalized';
  created_at: string;
};

export type MeterReading = {
  id: string;
  enrollment_id: string;
  main_bill_id: string;
  previous_reading: number;
  present_reading: number;
};

export type TenantInvoice = {
  id: string;
  main_bill_id: string;
  user_id: string;
  computed_amount: number;
  status: 'Unpaid' | 'Paid';
  pdf_url: string | null;
  created_at: string;
};