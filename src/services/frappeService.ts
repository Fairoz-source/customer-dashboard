import { Customer } from "../types";

export const fetchFrappeData = async (): Promise<Customer[]> => {
  await new Promise((r) => setTimeout(r, 300));

  if (Math.random() < 0.05) throw new Error("Frappe API failed");

  return [
    {
      id: "f1",
      companyName: "BrightSteel Industries",
      contactPerson: "Ananya Rao",
      email: "ananya@brightsteel.com",
      businessType: "Manufacturer",
      creditLimit: 800000,
      status: "Active",
      frappeId: "FRP-1001",
      zohoId: "ZOH-1010",
      mongoId: "MNG-2010",
      lastSyncTime: new Date().toISOString(),
      source: "frappe",
    },
    {
      id: "f2",
      companyName: "Urban Traders Pvt Ltd",
      contactPerson: "Rohit Verma",
      email: "rohit@urbantraders.in",
      businessType: "Distributor",
      creditLimit: 450000,
      status: "Pending",
      frappeId: "FRP-1002",
      zohoId: "ZOH-1011",
      mongoId: "MNG-2011",
      lastSyncTime: new Date().toISOString(),
      source: "frappe",
    },
    {
      id: "f3",
      companyName: "FreshGlow Cosmetics",
      contactPerson: "Neha Kapoor",
      email: "neha@freshglow.com",
      businessType: "Retailer",
      creditLimit: 200000,
      status: "Active",
      frappeId: "FRP-1003",
      zohoId: "ZOH-1012",
      mongoId: "MNG-2012",
      lastSyncTime: new Date().toISOString(),
      source: "frappe",
    },
  ];
};
