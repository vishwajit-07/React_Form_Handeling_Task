import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function FormPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (state?.editData) setForm(state.editData);
  }, [state]);

  useEffect(() => {
    if (toast) setTimeout(() => navigate("/data"), 1500);
  }, [toast, navigate]);

  const validate = (name, value) => {
    if (name === "name") return /^[A-Za-z ]{3,}$/.test(value) ? "" : "Min 3 letters";
    if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Invalid email";
    if (name === "mobile") return /^[6-9]\d{9}$/.test(value) ? "" : "Invalid mobile";
    return "";
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const isValid =
    form.name &&
    form.email &&
    form.mobile &&
    !errors.name &&
    !errors.email &&
    !errors.mobile;

  const handleSubmit = e => {
    e.preventDefault();
    if (!isValid) return;

    const data = JSON.parse(localStorage.getItem("records")) || [];
    state?.editIndex !== undefined ? (data[state.editIndex] = form) : data.push(form);
    localStorage.setItem("records", JSON.stringify(data));
    setToast(true);
  };

  return (
    <>
      <div className="position-fixed top-0 end-0 p-3">
        <div className={`toast text-bg-success ${toast ? "show" : ""}`}>
          <div className="toast-body">
            Successfully {state?.editIndex !== undefined ? "Updated" : "Submitted"}
          </div>
        </div>
      </div>

      <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="card p-4 shadow" style={{ maxWidth: 450, width: "100%" }}>
          <h4 className="text-center mb-4">
            {state?.editIndex !== undefined ? "Edit User" : "User Registration"}
          </h4>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-1"
              placeholder="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <small className="text-danger">{errors.name}</small>

            <input
              className="form-control mt-3 mb-1"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            <small className="text-danger">{errors.email}</small>

            <input
              className="form-control mt-3 mb-1"
              placeholder="Mobile"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
            />
            <small className="text-danger">{errors.mobile}</small>

            <button className="btn btn-primary w-100 mt-4" disabled={!isValid}>
              {state?.editIndex !== undefined ? "Update" : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
