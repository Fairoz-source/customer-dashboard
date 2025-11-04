import { Customer } from "../types";

export const fetchMongoData = async (): Promise<Customer[]> => {
  await new Promise((r) => setTimeout(r, 100)); 

  if (Math.random() < 0.05) throw new Error("Mongo API failed");

  return [
    {
      id: "m1",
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
      source: "mongodb",
    },
    {
      id: "m2",
      companyName: "QuickServe Retail",
      contactPerson: "Vivek Shetty",
      email: "vivek@quickserve.in",
      businessType: "Retailer",
      creditLimit: 300000,
      status: "Pending",
      frappeId: "FRP-1006",
      zohoId: "ZOH-1015",
      mongoId: "MNG-2015",
      lastSyncTime: new Date().toISOString(),
      source: "mongodb",
    },
    {
      id: "m3",
      companyName: "BlueSky Exports",
      contactPerson: "Deepak Reddy",
      email: "deepak@blueskyexports.com",
      businessType: "Distributor",
      creditLimit: 900000,
      status: "Active",
      frappeId: "FRP-1007",
      zohoId: "ZOH-1016",
      mongoId: "MNG-2016",
      lastSyncTime: new Date().toISOString(),
      source: "mongodb",
    },
  ];
};
