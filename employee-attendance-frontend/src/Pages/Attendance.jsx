import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";

const Attendance = () => {
  const today = new Date().toISOString().split("T")[0];
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const savedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(savedEmployees);
  }, []);

  const updateStorage = (updated) => {
    setEmployees(updated);
    localStorage.setItem("employees", JSON.stringify(updated));
  };

  const handleCheckIn = (idx) => {
    const updated = [...employees];
    if (!updated[idx].attendance) updated[idx].attendance = [];
    let todayRecord = updated[idx].attendance.find(a => a.date === today);
    if (!todayRecord) {
      todayRecord = { date: today, checkIn: new Date().toLocaleTimeString(), checkOut: null };
      updated[idx].attendance.push(todayRecord);
    }
    updateStorage(updated);
  };

  const handleCheckOut = (idx) => {
    const updated = [...employees];
    const todayRecord = updated[idx].attendance.find(a => a.date === today);
    if (todayRecord && !todayRecord.checkOut) todayRecord.checkOut = new Date().toLocaleTimeString();
    updateStorage(updated);
  };

  return (
    <div className="main-content">
      <Topbar title="Mark Attendance" />
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
              <th>Check-In</th>
              <th>Check-Out</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => {
              const todayRecord = emp.attendance?.find(a => a.date === today);
              const isPresent = todayRecord?.checkIn ? true : false;
              return (
                <tr key={idx}>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{isPresent ? <span className="badge badge-green">Present</span> : <span className="badge badge-red">Absent</span>}</td>
                  <td>{todayRecord?.checkIn || <button className="button" onClick={() => handleCheckIn(idx)}>Check In</button>}</td>
                  <td>{todayRecord?.checkOut || (todayRecord?.checkIn ? <button className="button" onClick={() => handleCheckOut(idx)}>Check Out</button> : "-")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
