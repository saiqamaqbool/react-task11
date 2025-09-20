import React, { useState } from "react";

const AddEmployee = ({ employees, setEmployees }) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");

  const handleAdd = () => {
    if (!name || !position || !salary) return;
    const newEmp = {
      id: Date.now(),
      name,
      position,
      salary
    };
    setEmployees([...employees, newEmp]);
    setName(""); setPosition(""); setSalary("");
    setShowForm(false);
  };

  return (
    <div style={{ marginBottom: "15px", textAlign: "right" }}>
      <button class="btn btn-success btn-sm" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Add Employee"}
      </button>

      {showForm && (
        <div className="mt-2">
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input type="text" placeholder="Position" value={position} onChange={e => setPosition(e.target.value)} />
          <input type="text" placeholder="Salary" value={salary} onChange={e => setSalary(e.target.value)} />
          <button class="btn btn-primary btn-sm ml-2" onClick={handleAdd}>Save</button>
        </div>
      )}
    </div>
  );
};

export default AddEmployee;
