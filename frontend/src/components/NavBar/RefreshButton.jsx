import React from 'react';
import RefreshIcon from '@mui/icons-material/Refresh';
import { IconButton } from '@mui/material';

const RefreshButton = ({ onRefresh }) => {
    return (
        <IconButton color="inherit" onClick={onRefresh}>
            <RefreshIcon />
        </IconButton>
    );
};

export default RefreshButton;