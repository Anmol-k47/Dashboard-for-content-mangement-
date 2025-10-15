import React, { useState } from "react";
import apiService from "../../services/apiService";
import { Box, Button, CircularProgress, Link, Paper, Stack, TextField, Typography } from "@mui/material";

export default function Login01Form({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiService.login({ userName: email, password });
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", response.user.userName);
      localStorage.setItem("userEmail", response.user.email);
      localStorage.setItem("userRole", response.user.role);
      if (onLoginSuccess) onLoginSuccess();
    } catch (error) {
      const errorMessage = error.message || "Login failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <Paper elevation={2} sx={{ p: 4, width: '100%', maxWidth: 420 }}>
      <Stack spacing={2} component="form" onSubmit={handleSubmit}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Login</Typography>
          <Typography variant="body2" color="text.secondary">Enter your email below to login to your account</Typography>
        </Box>
        <TextField
          id="email"
          type="email"
          label="Email"
          placeholder="m@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
        />
        <TextField
          id="password"
          type="password"
          label="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
        />
        {error && (
          <Typography color="error" variant="body2">{error}</Typography>
        )}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Link href="#" underline="hover" onClick={(e) => { e.preventDefault(); alert('Password reset coming soon!'); }}>
            Forgot your password?
          </Link>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} /> : 'Login'}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
