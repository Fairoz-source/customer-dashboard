export interface Customer {
  id: string;
  companyName: string;
  contactPerson: string;
  email?: string;
  businessType: "Manufacturer" | "Distributor" | "Retailer";
  creditLimit: number;
  status: "Active" | "Inactive" | "Pending";
  frappeId?: string;
  zohoId?: string;
  mongoId?: string;
  lastSyncTime: string;
  source: "frappe" | "zoho" | "mongodb";
}
