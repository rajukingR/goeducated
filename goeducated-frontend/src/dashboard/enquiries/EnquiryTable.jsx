import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { DynamicTable } from "../dynamic-table/DynamicTable";

const baseURL = import.meta.env.VITE_B_END;

const EnquiryTable = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    { header: "Full Name", accessor: "fullName" },
    { header: "Email", accessor: "email" },
    { header: "Mobile No", accessor: "mobileNo" },
    { header: "Course of Interest", accessor: "courseOfInterest" },
    { header: "Message", accessor: "message" },
    // {
    //   header: "Created At",
    //   accessor: "createdAt",
    //   render: (value) => new Date(value).toLocaleString(),
    // },
  ];

  // ✅ Fetch Enquiry Data
  const fetchEnquiries = async () => {
    try {
      const token = localStorage.getItem("usertoken"); // Use your stored token if route requires it
      const response = await axios.get(`${baseURL}/communication`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEnquiries(response.data);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleAddEnquiry = () => {
    alert("Add new Enquiry feature coming soon!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Enquiries</h2>
      {loading ? (
        <p>Loading enquiries...</p>
      ) : (
        <DynamicTable
          columns={columns}
          data={enquiries.map((item) => ({
            ...item,
          }))}
          onAdd={handleAddEnquiry}
        />
      )}
    </div>
  );
};

export default EnquiryTable;
