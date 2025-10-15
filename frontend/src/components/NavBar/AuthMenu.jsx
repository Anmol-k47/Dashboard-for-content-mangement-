import React from "react";
import { Menu, MenuItem, Button } from "@mui/material";

const AuthMenu = ({ isLoggedIn, username, onLogin, onLogout }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {isLoggedIn ? (
        <>
          <Button onClick={handleMenuClick} className="navbar-btn">
            {username}
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={onLogout}>Logout</MenuItem>
          </Menu>
        </>
      ) : (
        <Button onClick={onLogin} className="navbar-btn">
          Login
        </Button>
      )}
    </>
  );
};

export default AuthMenu;
