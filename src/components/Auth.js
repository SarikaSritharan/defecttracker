import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { Button, TextField, Typography, Container, Paper } from "@mui/material";

function Auth({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      onLogin(userCred.user);
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    onLogin(null);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      {!auth.currentUser ? (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom>Admin Login</Typography>
          {error && <Typography color="error">{error}</Typography>}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required/>
            <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required/>
            <Button variant="contained" type="submit">Login</Button>
          </form>
        </Paper>
      ) : (
        <Button variant="contained" color="secondary" onClick={handleLogout}>Logout</Button>
      )}
    </Container>
  );
}

export default Auth;
