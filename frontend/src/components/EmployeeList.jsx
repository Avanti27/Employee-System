import React from "react";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees }) => {
  if (employees.length === 0) {
    return <p>No employees found.</p>;
  }

  return (
    <div>
      {employees.map((emp) => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  );
};

export default EmployeeList;