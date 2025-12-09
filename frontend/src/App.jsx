import React, { useState, useEffect } from "react";
import CountryInput from "./components/CountryInput";
import ProvinceDropdown from "./components/ProvinceDropdown";
import UniversityCard from "./components/UniversityCard";
import { getProvinces, getUniversities } from "./api";

export default function App() {
  const [country, setCountry] = useState(null);
  const [message, setMessage] = useState("");
  const [provinces, setProvinces] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState("");
  const [unis, setUnis] = useState([]);

  useEffect(() => {
    if (!country) return;

    (async () => {
      const p = await getProvinces(country);
      if (p && p.provinces) setProvinces(p.provinces);

      const u = await getUniversities(country, "");
      setUnis(u.results || []);
    })();
  }, [country]);

  async function onProvinceChange(val) {
    setSelectedProvince(val);
    if (!country) return;

    const res = await getUniversities(country, val);
    setUnis(res.results || []);
  }

  async function onIngestDone(c) {
    setCountry(c);
    setSelectedProvince("");
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>University Search Dashboard</h1>
        <p>Search by Country → Filter by Province → Download Cards</p>
      </div>

      <div className="input-section">
        <CountryInput onIngestDone={onIngestDone} setMessage={setMessage} />
        <ProvinceDropdown
          provinces={provinces}
          value={selectedProvince}
          onChange={onProvinceChange}
        />
      </div>

      <div className="message-bar">{message}</div>

      <div className="cards-container">
        {unis.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            No universities found.
          </div>
        ) : (
          unis.map((u) => <UniversityCard key={u.name + u.domain} uni={u} />)
        )}
      </div>
    </div>
  );
}
