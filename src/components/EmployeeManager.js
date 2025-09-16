import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { generateEmployeeCode } from "../utils/generateEmployeeCode";
import { Button, TextField, Typography, Paper, Grid } from "@mui/material";

function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    ename: "",
    eaddress: "",
    ephone: "",
    eemail: "",
    edob: ""
  });

  const loadEmployees = async () => {
    const snapshot = await getDocs(collection(db, "employees"));
    setEmployees(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const addEmployee = async () => {
    const code = generateEmployeeCode();
    await addDoc(collection(db, "employees"), { ...form, ecode: code });
    setForm({ ename: "", eaddress: "", ephone: "", eemail: "", edob: "" });
    loadEmployees();
  };
  
  

  const editEmployee = async (id) => {
    const newName = prompt("Enter new employee name:");
    if (newName) {
      await updateDoc(doc(db, "employees", id), { ename: newName });
      loadEmployees();
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteDoc(doc(db, "employees", id));
      loadEmployees();
    }
  };

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h6">Employees</Typography>
      <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
        <Grid item xs={2}><TextField label="Name" value={form.ename} onChange={e => setForm({...form, ename: e.target.value})} fullWidth/></Grid>
        <Grid item xs={2}><TextField label="Address" value={form.eaddress} onChange={e => setForm({...form, eaddress: e.target.value})} fullWidth/></Grid>
        <Grid item xs={2}><TextField label="Phone" value={form.ephone} onChange={e => setForm({...form, ephone: e.target.value})} fullWidth/></Grid>
        <Grid item xs={3}><TextField label="Email" value={form.eemail} onChange={e => setForm({...form, eemail: e.target.value})} fullWidth/></Grid>
        <Grid item xs={2}><TextField label="DOB" type="date" value={form.edob} onChange={e => setForm({...form, edob: e.target.value})} fullWidth/></Grid>
        <Grid item xs={1}><Button variant="contained" color="primary" onClick={addEmployee}>Add</Button></Grid>
      </Grid>

      {employees.map(emp => (
        <Paper key={emp.id} sx={{ p: 1, mt: 1, display: "flex", justifyContent: "space-between" }}>
          <Typography>{emp.ename} ({emp.eemail}) - Code: {emp.ecode}</Typography>
          <div>
            <Button size="small" variant="outlined" onClick={() => editEmployee(emp.id)} sx={{ mr: 1 }}>Edit</Button>
            <Button size="small" variant="outlined" color="error" onClick={() => deleteEmployee(emp.id)}>Delete</Button>
          </div>
        </Paper>
      ))}
    </Paper>
  );
}

export default EmployeeManager;
