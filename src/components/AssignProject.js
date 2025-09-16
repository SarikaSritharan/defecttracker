import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { Button, Paper, Typography, Grid, MenuItem, Select, FormControl, InputLabel } from "@mui/material";

function AssignProject() {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [role, setRole] = useState("");

  const roles = ["FrontendDeveloper", "BackendDeveloper", "DatabaseDesigner"];

  useEffect(() => {
    async function loadData() {
      const projSnap = await getDocs(collection(db, "projects"));
      setProjects(projSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const empSnap = await getDocs(collection(db, "employees"));
      setEmployees(empSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    loadData();
  }, []);

  const assignProject = async () => {
    if (!selectedProject || !selectedEmployee || !role) {
      alert("Select project, employee, and role");
      return;
    }
    await addDoc(collection(db, "assignments"), {
      pid: selectedProject,
      eid: selectedEmployee,
      role
    });
    alert("Project assigned successfully!");
  };

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h6">Assign Project</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Project</InputLabel>
            <Select value={selectedProject} onChange={e => setSelectedProject(e.target.value)}>
              {projects.map(p => <MenuItem key={p.id} value={p.id}>{p.PName}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Employee</InputLabel>
            <Select value={selectedEmployee} onChange={e => setSelectedEmployee(e.target.value)}>
              {employees.map(e => <MenuItem key={e.id} value={e.id}>{e.ename}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Role</InputLabel>
            <Select value={role} onChange={e => setRole(e.target.value)}>
              {roles.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
      <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={assignProject}>Assign</Button>
    </Paper>
  );
}

export default AssignProject;
