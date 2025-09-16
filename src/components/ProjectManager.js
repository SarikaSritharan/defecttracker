import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { Button, TextField, Typography, Paper, Grid } from "@mui/material";

function ProjectManager() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ PName: "", PDescription: "", PDuration: "" });

  const loadProjects = async () => {
    const snapshot = await getDocs(collection(db, "projects"));
    setProjects(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const addProject = async () => {
    await addDoc(collection(db, "projects"), form);
    setForm({ PName: "", PDescription: "", PDuration: "" });
    loadProjects();
  };

  const editProject = async (id) => {
    const updatedName = prompt("Enter new project name:");
    if (updatedName) {
      await updateDoc(doc(db, "projects", id), { PName: updatedName });
      loadProjects();
    }
  };

  const deleteProject = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteDoc(doc(db, "projects", id));
      loadProjects();
    }
  };

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h6">Projects</Typography>
      <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
        <Grid item xs={3}><TextField label="Name" value={form.PName} onChange={e => setForm({...form, PName: e.target.value})} fullWidth/></Grid>
        <Grid item xs={5}><TextField label="Description" value={form.PDescription} onChange={e => setForm({...form, PDescription: e.target.value})} fullWidth/></Grid>
        <Grid item xs={2}><TextField label="Duration" value={form.PDuration} onChange={e => setForm({...form, PDuration: e.target.value})} fullWidth/></Grid>
        <Grid item xs={2}><Button variant="contained" color="primary" onClick={addProject}>Add Project</Button></Grid>
      </Grid>
      {projects.map(p => (
        <Paper key={p.id} sx={{ p: 1, mt: 1, display: "flex", justifyContent: "space-between" }}>
          <Typography>{p.PName} - {p.PDuration}</Typography>
          <div>
            <Button size="small" variant="outlined" onClick={() => editProject(p.id)} sx={{ mr: 1 }}>Edit</Button>
            <Button size="small" variant="outlined" color="error" onClick={() => deleteProject(p.id)}>Delete</Button>
          </div>
        </Paper>
      ))}
    </Paper>
  );
}

export default ProjectManager;
