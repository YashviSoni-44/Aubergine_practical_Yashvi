import React, { useState } from "react";
import { ingestCountry } from "../api";

export default function CountryInput({ onIngestDone, setMessage }) {
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleIngest(){
    if(!country) { setMessage("Enter a country"); return; }
    setLoading(true);
    setMessage("Ingesting...");
    try {
      const res = await ingestCountry(country);
      setMessage(`Ingested ${res.fetched} rows (upserted: ${res.upserted_rows})`);
      onIngestDone(country);
    } catch (e) {
      setMessage("Ingest failed: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
        <input
        className="input"
        placeholder="Enter country (e.g., India)"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        />
        <button className="button" onClick={handleIngest} disabled={loading}>
        {loading ? "Loading..." : "Fetch"}
        </button>
    </>
    );

}
