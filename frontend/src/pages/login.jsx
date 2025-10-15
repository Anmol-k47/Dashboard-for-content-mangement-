import React, { useState } from 'react';
import { Box, Container, Paper, Stack, Tab, Tabs } from '@mui/material';
import Login01Form from '../components/Forms/login.jsx';
import RegisterForm from '../components/Forms/register.jsx';

export default function Page() {
  const [tab, setTab] = useState(0);
  return (
    <Container sx={{ display: 'flex', minHeight: 'calc(100vh - 64px)', alignItems: 'center', justifyContent: 'center' }}>
      <Box>
        <Paper elevation={0} sx={{ mb: 2 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="auth tabs" variant="fullWidth">
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>
        </Paper>
        <Stack alignItems="center">
          {tab === 0 ? <Login01Form onLoginSuccess={() => (window.location.href = '/')} /> : <RegisterForm onRegisterSuccess={() => setTab(0)} />}
        </Stack>
      </Box>
    </Container>
  );
}
