import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./EmployeeList.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api
      .get("/employees")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="employee-list">
      <h3>Employees</h3>

      {employees.length === 0 ? (
        <p className="empty-text">No employees found</p>
      ) : (
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Role</th>
              <th>CTC</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <span className={`role-badge ${emp.role.toLowerCase()}`}>
                    {emp.role}
                  </span>
                </td>
                <td>{emp.ctc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;
