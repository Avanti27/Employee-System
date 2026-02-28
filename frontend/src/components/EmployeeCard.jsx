import React from "react";

const EmployeeCard = ({ employee }) => {
  return (
    <div className="card">
      <h3>{employee.name}</h3>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Designation:</strong> {employee.designation}</p>
      <p><strong>Joined:</strong> {employee.date_of_joining}</p>
    </div>
  );
};

export default EmployeeCard;