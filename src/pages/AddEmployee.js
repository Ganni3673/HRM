import React, { useState } from "react";
import api from "../services/api";
import "./AddEmployee.css";

function AddEmployee() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    designation: "",
    role: "EMPLOYEE",
    ctc: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/employees/add", form);
      alert("Employee added successfully");

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        designation: "",
        role: "EMPLOYEE",
        ctc: ""
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add employee");
    }
  };

  return (
    <form className="add-card" onSubmit={handleSubmit}>
      <h3>Add Employee</h3>

      <div className="form-row">
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="First Name"
        />
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Last Name"
        />
      </div>

      <div className="form-row">
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />
      </div>

      <div className="form-row">
        <input
          name="designation"
          value={form.designation}
          onChange={handleChange}
          placeholder="Designation"
        />
        <input
          name="ctc"
          value={form.ctc}
          onChange={handleChange}
          placeholder="CTC"
        />
      </div>

      <select name="role" value={form.role} onChange={handleChange}>
        <option value="EMPLOYEE">EMPLOYEE</option>
        <option value="MANAGER">MANAGER</option>
        <option value="HR">HR</option>
      </select>

      <button type="submit">Add Employee</button>
    </form>
  );
}

export default AddEmployee;
