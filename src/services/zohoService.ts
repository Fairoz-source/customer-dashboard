import { Customer } from "../types";

export const fetchZohoData = async (): Promise<Customer[]> => {
  await new Promise((r) => setTimeout(r, 500)); 

  if (Math.random() < 0.05) throw new Error("Zoho API failed");

  return [
    {
      id: "z1",
      companyName: "Urban Traders Pvt Ltd",
      contactPerson: "Rohit Verma",
      email: "rohit@urbantraders.in",
      businessType: "Distributor",
      creditLimit: 500000, 
      status: "Active",
      frappeId: "FRP-1002",
      zohoId: "ZOH-1011",
      mongoId: "MNG-2011",
      lastSyncTime: new Date().toISOString(),
      source: "zoho",
    },
    {
      id: "z2",
      companyName: "TechNova Components",
      contactPerson: "Rahul Iyer",
      email: "rahul@technova.com",
      businessType: "Manufacturer",
      creditLimit: 1200000,
      status: "Active",
      frappeId: "FRP-1004",
      zohoId: "ZOH-1013",
      mongoId: "MNG-2013",
      lastSyncTime: new Date().toISOString(),
      source: "zoho",
    },
    {
      id: "z3",
      companyName: "EliteWholesales Ltd",
      contactPerson: "Priya Menon",
      email: "priya@elitewholesales.com",
      businessType: "Distributor",
      creditLimit: 600000,
      status: "Inactive",
      frappeId: "FRP-1005",
      zohoId: "ZOH-1014",
      mongoId: "MNG-2014",
      lastSyncTime: new Date().toISOString(),
      source: "zoho",
    },
  ];
};
