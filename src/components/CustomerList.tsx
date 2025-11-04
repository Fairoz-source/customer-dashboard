import React, { useEffect, useState } from "react";
import { Customer } from "../types";
import { fetchFrappeData } from "../services/frappeService";
import { fetchZohoData } from "../services/zohoService";
import { fetchMongoData } from "../services/mongoService";
import { retry } from "../utils/retry";
import "./CustomerList.css";

interface LoadingState {
  frappe: boolean;
  zoho: boolean;
  mongo: boolean;
}

const PAGE_SIZE = 5;

const CustomerList: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<LoadingState>({
    frappe: false,
    zoho: false,
    mongo: false,
  });
  const [error, setError] = useState<string>("");
  const [lastSync, setLastSync] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<string>("All");
  const [page, setPage] = useState<number>(1);

  const syncData = async () => {
    setError("");
    setLoading({ frappe: true, zoho: true, mongo: true });

    try {
      const [frappe, zoho, mongo] = await Promise.all([
        retry(() => fetchFrappeData()),
        retry(() => fetchZohoData()),
        retry(() => fetchMongoData()),
      ]);
      const merged = [...frappe, ...zoho, ...mongo];
      setCustomers(merged);
      setLastSync(new Date().toLocaleTimeString());
    } catch {
      setError("Some data sources failed to sync.");
    } finally {
      setLoading({ frappe: false, zoho: false, mongo: false });
    }
  };

  useEffect(() => {
    syncData();
  }, []);

  const filtered = customers.filter((c) => {
    const matchesSearch = c.companyName.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || c.businessType === filter;
    return matchesSearch && matchesFilter;
  });

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div className="customer-container">
      <h2>B2B Customer Dashboard</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Types</option>
          <option value="Manufacturer">Manufacturer</option>
          <option value="Distributor">Distributor</option>
          <option value="Retailer">Retailer</option>
        </select>
        <button onClick={syncData} className="sync-btn">🔄 Sync</button>
      </div>

      {error && <p className="error">{error}</p>}
      <p className="time">Last Synced: {lastSync || "Not synced yet"}</p>

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Contact</th>
            <th>Business Type</th>
            <th>Credit Limit</th>
            <th>Status</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((c) => (
            <tr key={c.id}>
              <td>{c.companyName}</td>
              <td>{c.contactPerson}</td>
              <td>{c.businessType}</td>
              <td>{c.creditLimit}</td>
              <td>{c.status}</td>
              <td>{c.source}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
      </div>

      <div className="loading-status">
        <p>Frappe: {loading.frappe ? "⏳ Loading..." : "✅ Done"}</p>
        <p>Zoho: {loading.zoho ? "⏳ Loading..." : "✅ Done"}</p>
        <p>MongoDB: {loading.mongo ? "⏳ Loading..." : "✅ Done"}</p>
      </div>
    </div>
  );
};

export default CustomerList;
