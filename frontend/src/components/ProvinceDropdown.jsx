import React from "react";

export default function ProvinceDropdown({ provinces, value, onChange }){
  return (
    <select className="input" value={value || ""} onChange={e => onChange(e.target.value)}>
    <option value="">All Provinces</option>
    {provinces.map((p) => (
        <option key={p} value={p}>
        {p}
        </option>
    ))}
    </select>

  );
}
