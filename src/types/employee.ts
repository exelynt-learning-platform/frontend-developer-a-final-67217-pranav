export interface Employee {
  id: string;
  name: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  district: string;
  createdAt?: string;
  avatar?: string;
}

export interface Country {
  id: string;
  name: string;
  country?: string; // Some API responses return name under country
  code?: string;
}

export interface EmployeeFormData {
  name: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  district: string;
}
