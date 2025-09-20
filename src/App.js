import React ,{ useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeTable from "./components/EmployeeTable";

function App() {
 
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice", position: "Manager", salary: "5000" },
    { id: 2, name: "Bob", position: "Developer", salary: "4000" },
    {id: 3, name: "Boba Tea", position: "Operator", salary: "45000"}
  ]);

  return (
    <div className="container mt-3">
      <h2>Employee crud with out Redux</h2>

      
      <AddEmployee employees={employees} setEmployees={setEmployees} />

      
      <EmployeeTable employees={employees} setEmployees={setEmployees} />
    </div>
  );
}

export default App;

