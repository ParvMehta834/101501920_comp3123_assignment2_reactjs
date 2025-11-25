import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/emp/employees");
      setEmployees(res.data);
      setErrorMessage("");
    } catch (err) {
      setErrorMessage("❌ Cannot load employees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const params = {};

      if (department) params.department = department;
      if (position) params.position = position;

      const res = await axiosClient.get("/emp/employees/search", { params });
      setEmployees(res.data);
      setErrorMessage("");
    } catch (err) {
      setErrorMessage("❌ Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await axiosClient.delete(`/emp/employees/${id}`);
      loadEmployees(); // refresh list
    } catch {
      alert("Failed to delete employee.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="fw-bold text-primary">Employees</h2>
        <button
          className="btn btn-success"
          onClick={() => navigate("/employees/new")}
        >
          + Add Employee
        </button>
      </div>

      {/* Error message */}
      {errorMessage && (
        <div className="alert alert-danger mt-3">{errorMessage}</div>
      )}

      {/* Search filters */}
      <form className="row g-3 mt-3" onSubmit={handleSearch}>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <button className="btn btn-primary w-100">Search</button>
        </div>
      </form>

      {/* Loading state */}
      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading employees...</p>
        </div>
      )}

      {/* Employee Table */}
      {!loading && (
        <div className="table-responsive mt-4">
          <table className="table table-striped align-middle">
            <thead className="table-primary">
              <tr>
                <th>Profile</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th style={{ width: "160px" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length > 0 ? (
                employees.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      {emp.profile_picture ? (
                        <img
                          src={`http://localhost:8081${emp.profile_picture}`}
                          width={50}
                          height={50}
                          className="rounded-circle"
                          alt="profile"
                        />
                      ) : (
                        <div
                          className="bg-secondary text-white rounded-circle d-flex justify-content-center align-items-center"
                          style={{ width: "50px", height: "50px" }}
                        >
                          N/A
                        </div>
                      )}
                    </td>

                    <td>{emp.first_name} {emp.last_name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => navigate(`/employees/${emp._id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(emp._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
