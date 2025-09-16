import React, { useState } from "react";
import Auth from "./components/Auth";
import Navbar from "./components/Navbar";
import ProjectManager from "./components/ProjectManager";
import EmployeeManager from "./components/EmployeeManager";
import AssignProject from "./components/AssignProject";
import { auth } from "./firebase";

function App() {
  const [user, setUser] = useState(auth.currentUser);
  const [section, setSection] = useState("projects");

  return (
    <div>
      <Auth onLogin={setUser} />
      {user && (
        <>
          <Navbar onSelect={setSection} userEmail={user.email}/>
          {section === "projects" && <ProjectManager />}
          {section === "employees" && <EmployeeManager />}
          {section === "assignments" && <AssignProject />}
        </>
      )}
    </div>
  );
}

export default App;
