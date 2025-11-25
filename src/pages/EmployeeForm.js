import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EmployeeForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [employee, setEmployee] = useState({
    first_name: "",
    last_name: "",
    email: "",
    position: "",
    salary: "",
    date_of_joining: "",
    department: "",
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    const fetchEmp = async () => {
      try {
        const res = await axiosClient.get(`/emp/employees/${id}`);
        const emp = res.data;

        setEmployee({
          first_name: emp.first_name,
          last_name: emp.last_name,
          email: emp.email,
          position: emp.position,
          salary: emp.salary,
          date_of_joining: emp.date_of_joining?.substring(0, 10),
          department: emp.department,
        });
      } catch {
        setError("Unable to load employee.");
      }
    };
    fetchEmp();
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(employee).forEach(([key, value]) => formData.append(key, value));
      if (profilePicture) formData.append("profile_picture", profilePicture);

      if (isEdit)
        await axiosClient.put(`/emp/employees/${id}`, formData);
      else
        await axiosClient.post("/emp/employees", formData);

      navigate("/employees");
    } catch {
      setError("Save failed.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <div className="card shadow p-4" style={{ borderRadius: "12px" }}>
        <h2 className="text-primary fw-bold mb-3">
          {isEdit ? "Edit Employee" : "Add New Employee"}
        </h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">First Name</label>
              <input className="form-control" required name="first_name"
                value={employee.first_name}
                onChange={(e) => setEmployee({ ...employee, first_name: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Last Name</label>
              <input className="form-control" required name="last_name"
                value={employee.last_name}
                onChange={(e) => setEmployee({ ...employee, last_name: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <input type="email" className="form-control" required name="email"
                value={employee.email}
                onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Position</label>
              <input className="form-control" required 
                value={employee.position}
                onChange={(e) => setEmployee({ ...employee, position: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Salary</label>
              <input type="number" className="form-control" required
                value={employee.salary}
                onChange={(e) => setEmployee({ ...employee, salary: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Date of Joining</label>
              <input type="date" className="form-control" required
                value={employee.date_of_joining}
                onChange={(e) => setEmployee({ ...employee, date_of_joining: e.target.value })}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Department</label>
              <input className="form-control" required
                value={employee.department}
                onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Profile Picture</label>
              <input type="file" className="form-control"
                accept="image/*"
                onChange={(e) => setProfilePicture(e.target.files[0])}
              />
            </div>
          </div>

          <button className="btn btn-primary w-100 mt-4 py-2 fw-bold">
            {isEdit ? "Update Employee" : "Create Employee"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
