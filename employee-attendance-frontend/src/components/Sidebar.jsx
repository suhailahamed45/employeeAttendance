import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>EmployeeApp</h2>
      <nav>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
        <NavLink to="/add-employee" className={({ isActive }) => isActive ? "active" : ""}>Add Employee</NavLink>
        <NavLink to="/attendance" className={({ isActive }) => isActive ? "active" : ""}>Attendance</NavLink>
        <NavLink to="/employees" className={({ isActive }) => isActive ? "active" : ""}>Employees</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
