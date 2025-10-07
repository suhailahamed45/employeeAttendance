import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, present: 0, absent: 0, leave: 0 });
  const [departments, setDepartments] = useState({});
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    // Calculate Dashboard Stats
    const total = employees.length;
    const present = employees.filter(emp => emp.attendance?.some(a => a.date === today && a.checkIn)).length;
    const absent = employees.filter(emp => !emp.attendance?.some(a => a.date === today && a.checkIn)).length;
    const leave = employees.filter(emp => emp.status === "On Leave").length;

    setStats({ total, present, absent, leave });

    // Department-wise mapping
    const deptMap = {};
    employees.forEach(emp => {
      if (!deptMap[emp.department]) deptMap[emp.department] = [];
      deptMap[emp.department].push(emp.name);
    });
    setDepartments(deptMap);
  }, []);

  const departmentNames = Object.keys(departments);
  const maxRows = Math.max(...Object.values(departments).map(d => d.length), 0);

  return (
    <div className="main-content">
      {/* Topbar */}
      <Topbar title="Dashboard" />

      {/* Dashboard Cards */}
      <div className="card-container">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{stats.total}</p>
        </div>
        <div className="card">
          <h3>Present Today</h3>
          <p>{stats.present}</p>
        </div>
        <div className="card">
          <h3>Absent Today</h3>
          <p>{stats.absent}</p>
        </div>
        <div className="card">
          <h3>On Leave</h3>
          <p>{stats.leave}</p>
        </div>
      </div>

      {/* Department Table */}
      <div className="table-container">
        <h3>Department-wise Staff</h3>
        <table className="employee-table">
          <thead>
            <tr>
              {departmentNames.map((dept, idx) => (
                <th key={idx}>{dept}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: maxRows }).map((_, rowIdx) => (
              <tr key={rowIdx}>
                {departmentNames.map((dept, colIdx) => (
                  <td key={colIdx}>{departments[dept][rowIdx] || "-"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Action Buttons */}
      <div className="action-buttons">
        <button className="button" onClick={() => navigate("/add-employee")}>Add Employee</button>
        <button className="button" onClick={() => navigate("/attendance")}>Mark Attendance</button>
        <button className="button" onClick={() => navigate("/employees")}>View Employees</button>
      </div>
    </div>
  );
};

export default Dashboard;
