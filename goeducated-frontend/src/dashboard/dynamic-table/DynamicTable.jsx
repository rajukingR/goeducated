import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

import "./DynamicTable.css";

export const DynamicTable = ({ columns, data, nestedKey, onAdd }) => {
  const location = useLocation();
  const path = location.pathname === "/dashboard/admin-courses" || location.pathname === "/dashboard/students";

  const { user } = useSelector((state) => state.register);
  const loginRole = user?.roleName === "Admin";

  const [expandedRows, setExpandedRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 4; // ✅ Change this number to adjust rows per page

  const toggleExpand = (index) => {
    setExpandedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // ✅ Filter Data by Search
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;
    return data.filter((row) =>
      Object.values(row).some(
        (val) =>
          typeof val === "string" &&
          val.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, data]);

  // ✅ Pagination Logic
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, currentPage]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="dynamic-table-container" style={{ padding: "16px" }}>
      {/* Header Controls */}
      <div
        className="table-header-controls"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <div></div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // reset pagination on search
            }}
            style={{
              padding: "6px 10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
          {loginRole && path && (
            <button
              onClick={onAdd}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                padding: "8px 14px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <table
        className="main-table"
        border="1"
        cellPadding="8"
        cellSpacing="0"
        width="100%"
        style={{ borderCollapse: "collapse", backgroundColor: "#fff" }}
      >
        <thead style={{ background: "#f3f4f6" }}>
          <tr>
            <th style={{ width: "50px" }}>S.NO.</th>
            {columns.map((col, i) => (
              <th key={i}>{col.header}</th>
            ))}
            {nestedKey && <th>Details</th>}
          </tr>
        </thead>
        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((row, index) => (
              <React.Fragment key={index}>
                <tr>
                  <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                  {columns.map((col, i) => (
                    <td key={i}>
                      {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                    </td>
                  ))}
                  {nestedKey && (
                    <td>
                      <button
                        onClick={() => toggleExpand(index)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#2563eb",
                          cursor: "pointer",
                        }}
                      >
                        {expandedRows.includes(index) ? "Hide" : "View"}
                      </button>
                    </td>
                  )}
                </tr>

                {/* Nested Table */}
                {expandedRows.includes(index) && row[nestedKey] && (
                  <tr>
                    <td colSpan={columns.length + 2}>
                      <table
                        className="nested-table"
                        border="1"
                        cellPadding="6"
                        width="100%"
                        style={{
                          marginTop: "6px",
                          borderCollapse: "collapse",
                          backgroundColor: "#fafafa",
                        }}
                      >
                        <thead>
                          <tr>
                            {Object.keys(row[nestedKey][0] || {}).map((key, i) => (
                              <th key={i}>{key}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {row[nestedKey].map((item, i) => (
                            <tr key={i}>
                              {Object.values(item).map((val, j) => (
                                <td key={j}>{val}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 2} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ Pagination Component */}
      {totalPages > 1 && (
        <Stack
          spacing={2}
          alignItems="center"
          justifyContent="center"
          sx={{ marginTop: 2 }}
        >
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Stack>
      )}
    </div>
  );
};
