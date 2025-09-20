import React from "react";
import EmployeeRow from "./EmployeeRow";

const EmployeeTable = ({ employees, setEmployees }) => {
  return (
    <table class="table table-striped">
      <thead>
        <tr>
          <th>NAME</th>
          <th>POSITION</th>
          <th>SALARY</th>
          <th>ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <EmployeeRow key={emp.id} emp={emp} employees={employees} setEmployees={setEmployees} />
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
