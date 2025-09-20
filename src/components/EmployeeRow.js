import React, { useState } from "react";

const EmployeeRow = ({ emp, employees, setEmployees }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(emp.name);
  const [editPosition, setEditPosition] = useState(emp.position);
  const [editSalary, setEditSalary] = useState(emp.salary);

  const handleDelete = () => {
    setEmployees(employees.filter(e => e.id !== emp.id));
  };

 
  const handleSave = () => {
    setEmployees(employees.map(e =>
      e.id === emp.id ? { ...e, name: editName, position: editPosition, salary: editSalary } : e
    ));
    setIsEditing(false);
  };

  return (
    <tr>
      <td>
        {isEditing ? <input value={editName} onChange={e => setEditName(e.target.value)} /> : emp.name}
      </td>
      <td>
        {isEditing ? <input value={editPosition} onChange={e => setEditPosition(e.target.value)} /> : emp.position}
      </td>
      <td>
        {isEditing ? <input value={editSalary} onChange={e => setEditSalary(e.target.value)} /> : emp.salary}
      </td>
      <td>
        {isEditing ? (
          <button class="btn btn-primary btn-sm" onClick={handleSave}>Save</button>
        ) : (
          <button class="btn btn-success btn-sm" onClick={() => setIsEditing(true)}>Edit</button>
        )}
        <button class="btn btn-danger btn-sm ml-2" onClick={handleDelete}>Delete</button>
      </td>
    </tr>
  );
};

export default EmployeeRow;
