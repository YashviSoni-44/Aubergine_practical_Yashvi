import React, { useState, useEffect } from "react";
import CountryInput from "./components/CountryInput";
import ProvinceDropdown from "./components/ProvinceDropdown";
import UniversityCard from "./components/UniversityCard";
import { getProvinces, getUniversities } from "./api";

export default function App(){
  const [country, setCountry] = useState(null);
  const [message, setMessage] = useState("");
  const [provinces, setProvinces] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState("");
  const [unis, setUnis] = useState([]);

  useEffect(()=> {
    if(!country) return;
    (async ()=>{
      const p = await getProvinces(country);
      if(p && p.provinces) setProvinces(p.provinces);
      const u = await getUniversities(country, "");
      setUnis(u.results || []);
    })();
  }, [country]);

  async function onProvinceChange(val){
    setSelectedProvince(val);
    if(!country) return;
    const res = await getUniversities(country, val);
    setUnis(res.results || []);
  }

  async function onIngestDone(c){
    setCountry(c);
    setSelectedProvince("");
    // the effect will fetch provinces & universities
  }

  return (
    <div className="container">
      <h2>University Search</h2>
      <CountryInput onIngestDone={onIngestDone} setMessage={setMessage} />
      <div style={{marginBottom:8}} className="controls">
        <ProvinceDropdown provinces={provinces} value={selectedProvince} onChange={onProvinceChange} />
        <div style={{marginLeft:12}} className="small">{message}</div>
      </div>

      <div>
        {unis.length === 0 ? <div>No universities found.</div> : unis.map(u => (
          <UniversityCard key={u.domain + u.name} uni={u} />
        ))}
      </div>
    </div>
  );
}
