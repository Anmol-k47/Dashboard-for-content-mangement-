import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Drawer, Toolbar, List, ListItemButton, ListItemIcon, ListItemText, IconButton } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Link as RouterLink } from 'react-router-dom';
import NavBar from '../NavBar/NavBar';

const drawerWidth = 240;

const AppLayout = () => {
  const [open, setOpen] = useState(true);
  const currentWidth = open ? drawerWidth : 72;
  return (
    <Box sx={{ display: 'flex' }}>
      <NavBar />
      <Drawer
        variant="permanent"
        sx={{
          width: currentWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: currentWidth, boxSizing: 'border-box', overflowX: 'hidden' }
        }}
      >
        <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: open ? 'space-between' : 'center' }}>
          <Box sx={{ fontWeight: 700 }}>{open ? 'Menu' : null}</Box>
          <IconButton onClick={() => setOpen(!open)} color="inherit" size="small">
            {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </Toolbar>
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItemButton component={RouterLink} to="/" sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
              <ListItemIcon><DashboardIcon /></ListItemIcon>
              {open && <ListItemText primary="Dashboard" />}
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/trending/manage" sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
              <ListItemIcon><WhatshotIcon /></ListItemIcon>
              {open && <ListItemText primary="Trending" />}
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/notifications" sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              {open && <ListItemText primary="Notifications" />}
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/content/upload" sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
              <ListItemIcon><CloudUploadIcon /></ListItemIcon>
              {open && <ListItemText primary="Upload Content" />}
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/list/add" sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
              <ListItemIcon><PlaylistAddIcon /></ListItemIcon>
              {open && <ListItemText primary="Add List Item" />}
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, ml: `${currentWidth}px`, transition: 'margin-left 200ms ease' }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default AppLayout;


