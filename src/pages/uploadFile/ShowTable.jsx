import React from "react";

function ShowTable({ data }) {
  if (!data || data.length === 0) {
    return <p style={{ textAlign: "center" }}>No Data Found</p>;
  }

  const columns = Object.keys(data[0]);

  return (
    <div style={{ padding: "30px" }}>

      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        📋 Processed Data
      </h2>

      <div style={{
        overflowX: "auto",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse"
        }}>

          <thead style={{ background: "#4f46e5", color: "white" }}>
            <tr>
              {columns.map(col => (
                <th key={col} style={{ padding: "12px" }}>{col}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, i) => (
              <tr key={i} style={{
                textAlign: "center",
                borderBottom: "1px solid #ddd"
              }}>
                {columns.map(col => (
                  <td key={col} style={{ padding: "10px" }}>
                    {row[col] || ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default ShowTable;