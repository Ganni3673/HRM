import Navbar from "../components/Navbar";
import AddEmployee from "./AddEmployee";
import EmployeeList from "./EmployeeList";
import "./Employees.css";

function Employees() {
  return (
    <>
      <Navbar />
      <div className="employee-page">
        <div className="employee-title">Employee Management</div>

        <div className="employee-grid">
          <AddEmployee />
          <EmployeeList />
        </div>
      </div>
    </>
  );
}

export default Employees;
