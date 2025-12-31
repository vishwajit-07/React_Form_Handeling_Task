import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function DataPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("records")) || [];
    setRecords(data);
  }, []);

  const deleteRecord = index => {
    const updated = records.filter((_, i) => i !== index);
    localStorage.setItem("records", JSON.stringify(updated));
    setRecords(updated);
  };

  const editRecord = (data, index) => {
    navigate("/form", { state: { editData: data, editIndex: index } });
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-start bg-light py-5">
      <div className="card shadow-lg p-4 w-100" style={{ maxWidth: "1000px" }}>
        <h4 className="text-center mb-4">Submitted Records</h4>

        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark text-center">
              <tr>
                <th>Sr No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {records.length === 0 ? (
                <tr>
                  <td colSpan="5">No Data Found</td>
                </tr>
              ) : (
                records.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.mobile}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editRecord(item, index)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteRecord(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-3">
          <button className="btn btn-secondary" onClick={() => navigate("/form")}>
            Back to Form
          </button>
        </div>
      </div>
    </div>
  );
}
