 import { createContext, useState, useEffect } from "react";

export const HostelContext = createContext();

function HostelProvider({ children }) {
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const [complaints, setComplaints] = useState(
    JSON.parse(localStorage.getItem("complaints")) || []
  );

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  return (
    <HostelContext.Provider
      value={{
        students,
        setStudents,
        complaints,
        setComplaints,
      }}
    >
      {children}
    </HostelContext.Provider>
  );
}

export default HostelProvider;