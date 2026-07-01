import { createContext, useState } from "react";
import employeesData from "../data/employees";
import leavesData from "../data/leaves";


export const AppContext = createContext();

export function AppProvider({ children }) {
  const [employees, setEmployees] = useState(employeesData);
  const [leaves, setLeaves] = useState(leavesData);

  return (
    <AppContext.Provider value={{ employees, setEmployees, leaves, setLeaves }}>
      {children}
    </AppContext.Provider>
  );
}