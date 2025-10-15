import React from 'react';
import { Grid, Paper, Typography, Box, Stack, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { AreaChart, Area, Legend } from 'recharts';

const sampleData = [
  { name: 'Mon', views: 1200, signups: 50 },
  { name: 'Tue', views: 2100, signups: 72 },
  { name: 'Wed', views: 1800, signups: 61 },
  { name: 'Thu', views: 2400, signups: 88 },
  { name: 'Fri', views: 3200, signups: 110 },
  { name: 'Sat', views: 2800, signups: 93 },
  { name: 'Sun', views: 4000, signups: 140 }
];

const StatCard = ({ title, value, Icon, sparkKey }) => (
  <Paper elevation={2} sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant="body2" color="text.secondary">{title}</Typography>
      <Icon fontSize="small" color="primary" />
    </Box>
    <Typography variant="h5" sx={{ fontWeight: 700 }}>{value}</Typography>
    <Box sx={{ height: 36 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={sampleData}>
          <Area type="monotone" dataKey={sparkKey} stroke="#7c4dff" fill="#7c4dff22" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);

const Dashboard = () => {
  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Overview</Typography>
        <Stack direction="row" spacing={2}>
          <FormControl size="small">
            <InputLabel id="range-label">Range</InputLabel>
            <Select labelId="range-label" label="Range" value={'7d'} onChange={() => {}} sx={{ minWidth: 120 }}>
              <MenuItem value={'7d'}>Last 7 days</MenuItem>
              <MenuItem value={'30d'}>Last 30 days</MenuItem>
              <MenuItem value={'90d'}>Last 90 days</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small">
            <InputLabel id="region-label">Region</InputLabel>
            <Select labelId="region-label" label="Region" value={'all'} onChange={() => {}} sx={{ minWidth: 120 }}>
              <MenuItem value={'all'}>All</MenuItem>
              <MenuItem value={'na'}>North America</MenuItem>
              <MenuItem value={'eu'}>Europe</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}><StatCard title="Active Users" value="1,248" Icon={PeopleIcon} sparkKey="views" /></Grid>
        <Grid item xs={12} md={3}><StatCard title="New Signups" value="140" Icon={TrendingUpIcon} sparkKey="signups" /></Grid>
        <Grid item xs={12} md={3}><StatCard title="Streams Today" value="3,921" Icon={QueryStatsIcon} sparkKey="views" /></Grid>
        <Grid item xs={12} md={3}><StatCard title="Avg. Watch Time" value="38m" Icon={AccessTimeIcon} sparkKey="signups" /></Grid>

        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 2, height: 360,width :650, '&:hover': { boxShadow: 6 } }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Weekly Activity</Typography>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="name" stroke="#8ea0b5" label={{ value: 'Day', position: 'insideBottom', offset: -5 }} />
                <YAxis stroke="#8ea0b5" label={{ value: 'Count', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="views" name="Views" stroke="#7c4dff" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="signups" name="Signups" stroke="#00e5ff" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;


