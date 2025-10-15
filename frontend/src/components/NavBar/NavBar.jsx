import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Badge, Box, IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { Link as RouterLink } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  const [dark, setDark] = useState(true);
  const [unread, setUnread] = useState(3);
  return (
    <AppBar position="fixed" color="default" sx={{
      backgroundColor: 'rgba(18,24,38,0.9)',
      backdropFilter: 'saturate(180%) blur(6px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)'
    }}>
      <Toolbar className="navbar">
        <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
          2Movies Admin
        </Typography>
        <TextField size="small" placeholder="Search…" sx={{ mr: 2, width: 280 }}
          InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }} />
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Typography component={RouterLink} to="/trending/manage" className="nav-link">Trending</Typography>
          <Typography component={RouterLink} to="/notifications" className="nav-link">Notifications</Typography>
          <Typography component={RouterLink} to="/content/upload" className="nav-link">Upload</Typography>
          <Tooltip title="Notifications">
            <IconButton color="inherit">
              <Badge badgeContent={unread} color="secondary">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title={dark ? 'Light mode' : 'Dark mode'}>
            <IconButton color="inherit" onClick={() => setDark(!dark)}>
              {dark ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
