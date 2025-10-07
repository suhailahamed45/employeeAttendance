import React, { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    empId: "",
    department: "",
    designation: "",
    email: "",
    phone: "",
    status: "Active"
  });

  useEffect(() => {
    const savedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(savedEmployees);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = [...employees, form];
    setEmployees(updated);
    localStorage.setItem("employees", JSON.stringify(updated));
    alert("Employee added successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="main-content">
      <Topbar title="Add Employee" />
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />

          <label>Employee ID</label>
          <input type="text" name="empId" value={form.empId} onChange={handleChange} required />

          <label>Department</label>
          <input type="text" name="department" value={form.department} onChange={handleChange} required />

          <label>Designation</label>
          <input type="text" name="designation" value={form.designation} onChange={handleChange} required />

          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />

          <label>Phone</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />

          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
          </select>

          <button className="button" type="submit">Add Employee</button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
