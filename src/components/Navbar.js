import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faProjectDiagram, faUsers, faTasks } from "@fortawesome/free-solid-svg-icons";

function Navbar({ onSelect, userEmail }) {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Admin Dashboard
        </Typography>
        <Button color="inherit" onClick={() => onSelect("projects")}>
          <FontAwesomeIcon icon={faProjectDiagram} /> Projects
        </Button>
        <Button color="inherit" onClick={() => onSelect("employees")}>
          <FontAwesomeIcon icon={faUsers} /> Employees
        </Button>
        <Button color="inherit" onClick={() => onSelect("assignments")}>
          <FontAwesomeIcon icon={faTasks} /> Assign Projects
        </Button>
        <Typography sx={{ ml: 2 }}>{userEmail}</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
