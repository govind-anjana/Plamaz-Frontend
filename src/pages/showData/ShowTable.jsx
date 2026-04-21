import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";

const ShowTable = () => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    new: false,
    updated: false,
    conflict: false,
    unchanged: false,
  });
  const [selectedValue, setSelectedValue] = useState("mapping");

  // Redux Data
  const { processedData: reduxData } = useSelector((state) => state.upload);

  const mockData = [
    
  ];

  const displayData = reduxData && reduxData.length > 0 ? reduxData : mockData;

  const stats = {
    total: displayData.length,
    showing: filteredData?.length || 0,
    new: displayData.filter(d => String(d.type).toUpperCase() === "NEW").length,
    updated: displayData.filter(d => String(d.type).toUpperCase() === "UPDATED").length,
    conflict: displayData.filter(d => String(d.type).toUpperCase() === "CONFLICT").length,
    unchanged: displayData.filter(d => String(d.type).toUpperCase() === "UNCHANGED").length,
  };

  const headers = useMemo(() => {
    return displayData.length > 0 ? Object.keys(displayData[0]) : [];
  }, [displayData]);

  const filteredData = useMemo(() => {
    return displayData.filter((row) => {
      // 🔍 Search Logic
      if (search) {
        const matchSearch = Object.values(row)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());
        if (!matchSearch) return false;
      }

      // 🔥 Filter Logic (OR-based / Additive)
      const activeFilters = Object.keys(filters).filter((k) => filters[k]);
      if (activeFilters.length > 0) {
        const rowType = String(row.type || "").toUpperCase();
        const isMatch = (filters.new && rowType === "NEW") ||
                        (filters.updated && rowType === "UPDATED") ||
                        (filters.conflict && rowType === "CONFLICT") ||
                        (filters.unchanged && rowType === "UNCHANGED");
        
        if (!isMatch) return false;
      }

      return true;
    });
  }, [search, filters, displayData]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 flex flex-col lg:flex-row gap-2 p-3">

      {/* LEFT SIDEBAR */}
      <aside className="lg:w-64 w-full bg-slate-900 border border-gray-800 rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-4">Mapping Summary</h2>

        <div className="space-y-3">
          <StatCard title="Total" value={stats.total} />
          <StatCard title="Showing" value={stats.showing} color="text-indigo-400" />
          <StatCard title="New" value={`+${stats.new}`} color="text-green-400" />
          <StatCard title="Updated" value={`+${stats.updated}`} color="text-blue-400" />
          <StatCard title="Conflicts" value={stats.conflict} color="text-rose-400" />
        </div>

        <div className="mt-6">
          <h3 className="text-sm mb-2">Filter Changes</h3>
          {Object.keys(filters).map((key) => (
            <label key={key} className="flex items-center gap-2 text-sm mb-1">
              <input
                type="checkbox"
                checked={filters[key]}
                onChange={() =>
                  setFilters({ ...filters, [key]: !filters[key] })
                }
              />
              {key}
            </label>
          ))}
        </div>

        <input
          className="mt-4 w-full p-2 rounded bg-gray-800 text-sm outline-none"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </aside>

      {/* CENTER PANEL */}
      <main className="flex-1 bg-slate-900 border border-gray-800 rounded-2xl p-4 overflow-auto">
        <h1 className="text-xl font-semibold">
          Mapping Results – Updated Master List Preview
        </h1>
        <p className="text-sm text-gray-400 mb-4">
          Review all changes before finalizing
        </p>

        <div className="overflow-auto rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 p-2">
          <table className="w-full border-separate border-spacing-y-2 text-sm">

            <thead>
              <tr className="text-gray-400 text-[10px] uppercase tracking-widest font-black bg-white/5 shadow-inner">
                {headers.map((header) => (
                  <th key={header} className="px-4 py-4 text-left whitespace-nowrap first:rounded-l-xl last:rounded-r-xl">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredData.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  onClick={() => setSelectedRow(row)}
                  className={`
                    bg-white/[0.03]
                    hover:bg-white/[0.08]
                    transition-all duration-300
                    cursor-pointer
                    group
                    border-b border-white/[0.02]
                    ${selectedRow?.id === row.id && row.id ? "bg-indigo-500/10 ring-1 ring-indigo-500/50" : ""}
                  `}
                >
                  {headers.map((header, hIdx) => {
                    const value = row[header];
                    const lowerHeader = header.toLowerCase();

                    // Special styling for specific columns
                    if (lowerHeader === "email" || lowerHeader.includes("email")) {
                      return (
                        <td key={header} className="px-4 py-4 text-xs font-medium first:rounded-l-xl">
                          <span className="px-2.5 py-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                            {value}
                          </span>
                        </td>
                      );
                    }

                    if (lowerHeader === "type" || lowerHeader === "change" || lowerHeader.includes("status")) {
                      const typeVal = String(value).toUpperCase();
                      return (
                        <td key={header} className="px-4 py-4 last:rounded-r-xl">
                          <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-tight rounded-lg border shadow-sm ${
                              typeVal === "NEW" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5" :
                              typeVal === "UPDATED" ? "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-blue-500/5" :
                              typeVal === "CONFLICT" ? "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-rose-500/5" :
                              typeVal === "UNCHANGED" ? "bg-slate-500/10 text-slate-400 border-white/10" :
                              "bg-slate-500/10 text-slate-400 border-white/10"
                            }`}>
                            {value}
                          </span>
                        </td>
                      );
                    }

                    return (
                      <td key={header} className={`px-4 py-4 text-xs font-semibold text-slate-300 group-hover:text-white transition-colors ${hIdx === 0 ? "first:rounded-l-xl text-slate-400 font-mono" : ""} ${hIdx === headers.length - 1 ? "last:rounded-r-xl" : ""}`}>
                        {value === null || value === undefined ? <span className="text-slate-600 italic">null</span> : String(value)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="lg:w-[240px] w-full bg-slate-900 border border-gray-800 rounded-2xl p-4">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">
          Cell Details
        </h2>

        {selectedRow ? (
          <div className="space-y-5">

            {/* CARD - DYNAMIC DETAILS */}
            <div className="bg-gray-900/50 border border-white/5 backdrop-blur-sm rounded-xl p-4 space-y-4">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Selected Row Data</h4>
              <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                {Object.entries(selectedRow).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                    <p className="text-sm text-slate-200 font-medium break-all bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                      {value === null || value === undefined ? <span className="italic text-slate-600">N/A</span> : String(value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CONFLICT */}
            {String(selectedRow.type).toUpperCase() === "CONFLICT" && (
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 space-y-3">
                <p className="text-yellow-400 text-sm">⚠ Conflict Details</p>

                <p className="text-xs text-gray-400">
                  Different phone numbers found
                </p>

                <label className="block text-sm">
                  <input
                    type="radio"
                    checked={selectedValue === "master"}
                    onChange={() => setSelectedValue("master")}
                  />{" "}
                  {selectedRow.masterValue} (Master)
                </label>

                <label className="block text-sm">
                  <input
                    type="radio"
                    checked={selectedValue === "mapping"}
                    onChange={() => setSelectedValue("mapping")}
                  />{" "}
                  {selectedRow.mappingValue} (Mapping)
                </label>

                <button className="w-full bg-blue-600 p-2 rounded">
                  Confirm Selected
                </button>

                <button className="w-full border border-blue-500 p-2 rounded text-blue-400">
                  Edit Manually
                </button>
              </div>
            )}

            {/* VERSION */}
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-xs text-gray-400">
              Version: Customer DB v2.2 <br />
              Timestamp: 2024-01-15 09:06:43
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400">
            Select a row to view details
          </p>
        )}
      </aside>
    </div>
  );
};

function StatCard({ title, value, color = "text-white" }) {
  return (
    <div className="bg-gray-800 p-3 rounded-xl shadow">
      <p className="text-xs text-gray-400">{title}</p>
      <p className={`text-lg font-semibold ${color}`}>{value}</p>
    </div>
  );
}

export default ShowTable;