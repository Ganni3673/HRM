import Navbar from "../components/Navbar";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>HR Dashboard</h1>
        <p className="subtitle">Welcome to HR Management System</p>

        <div className="card-grid">
          <div className="card">
            <h3>Total Employees</h3>
            <p>42</p>
          </div>

          <div className="card">
            <h3>Departments</h3>
            <p>6</p>
          </div>

          <div className="card">
            <h3>Open Positions</h3>
            <p>3</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
