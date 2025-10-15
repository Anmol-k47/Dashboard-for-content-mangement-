import React from "react";
import { Menu, MenuItem, Button } from "@mui/material";

const FeaturesMenu = ({ onSelectFeature }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        aria-controls="features-menu"
        aria-haspopup="true"
        onClick={handleClick}
        className="navbar-btn"
      >
        Features
      </Button>
      <Menu
        id="features-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            onSelectFeature("uploadContent");
          }}
        >
          Upload Content
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose();
            onSelectFeature("putTrending");
          }}
        >
          Upload Trending
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose();
            onSelectFeature("manageTrending");
          }}
        >
          Manage Trending
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose();
            onSelectFeature("addListItem");
          }}
        >
          Add List Item
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose();
            onSelectFeature("sendNotification");
          }}
        >
          Send Notification
        </MenuItem>
      </Menu>
    </>
  );
};

export default FeaturesMenu;
