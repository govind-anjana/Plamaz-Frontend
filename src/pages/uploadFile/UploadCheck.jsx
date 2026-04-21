import React, { useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";

function UploadCheck({ setData }) {
  const [master, setMaster] = useState(null);
  const [mapping, setMapping] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔥 New states
  const [type, setType] = useState("overwrite");
  const [delimiter, setDelimiter] = useState("//");

  const handleUpload = async () => {
    if (!master || !mapping) {
      alert("Please upload both files");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("master", master);
    formData.append("mapping", mapping);
    formData.append("type", type);
    formData.append("delimiter", delimiter);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        responseType: "arraybuffer",
      });

      const data = new Uint8Array(res.data);
      const wb = XLSX.read(data, { type: "array" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);

      if (setData) {
        setData(json);
      }

    } catch (err) {
      console.error(err);
      alert("Error processing files");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        📊 Excel Mapping Tool
      </h2>

      <div style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>

        {/* Master File */}
        <label>📗 Master File</label>
        <input
          type="file"
          onChange={(e) => setMaster(e.target.files[0])}
          style={{ width: "100%", margin: "10px 0" }}
        />

        {/* Mapping File */}
        <label>📘 Mapping File</label>
        <input
          type="file"
          onChange={(e) => setMapping(e.target.files[0])}
          style={{ width: "100%", margin: "10px 0" }}
        />

        {/* 🔥 Mode Selection */}
        <label>⚙️ Select Mode</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "8px",
            borderRadius: "8px"
          }}
        >
          <option value="overwrite">Overwrite (Replace Data)</option>
          <option value="merge">Merge (Combine Data)</option>
        </select>

        {/* 🔥 Delimiter (only for merge) */}
        {type === "merge" && (
          <>
            <label style={{ marginTop: "10px" }}>Delimiter</label>
            <input
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
              placeholder="//"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "8px"
              }}
            />
          </>
        )}

        {/* Button */}
        <button
          onClick={handleUpload}
          style={{
            width: "100%",
            padding: "12px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            marginTop: "15px",
            cursor: "pointer"
          }}
        >
          {loading ? "Processing..." : "Upload & Process"}
        </button>
      </div>
    </div>
  );
}

export default UploadCheck;