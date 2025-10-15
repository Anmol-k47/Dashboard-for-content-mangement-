import React, { useState } from "react";
import apiService from "../../services/apiService";
import { Box, Button, CircularProgress, Paper, Stack, TextField, Typography } from "@mui/material";

export default function RegisterForm({ onRegisterSuccess }) {
  const [formData, setFormData] = useState({ userName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }
    try {
      const response = await apiService.register({ userName: formData.userName, email: formData.email, password: formData.password });
      if (onRegisterSuccess) onRegisterSuccess();
    } catch (error) {
      const errorMessage = error.message || "Registration failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 4, width: '100%', maxWidth: 480 }}>
      <Stack spacing={2} component="form" onSubmit={handleSubmit}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>Register</Typography>
          <Typography variant="body2" color="text.secondary">Create a new account to access the platform</Typography>
        </Box>
        <TextField id="userName" name="userName" label="Username" placeholder="Enter username" required value={formData.userName} onChange={handleChange} fullWidth />
        <TextField id="email" name="email" type="email" label="Email" placeholder="Enter email address" required value={formData.email} onChange={handleChange} fullWidth />
        <TextField id="password" name="password" type="password" label="Password" required value={formData.password} onChange={handleChange} fullWidth />
        <TextField id="confirmPassword" name="confirmPassword" type="password" label="Confirm Password" required value={formData.confirmPassword} onChange={handleChange} fullWidth />
        {error && (<Typography color="error" variant="body2">{error}</Typography>)}
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? <CircularProgress size={20} /> : 'Register'}
        </Button>
      </Stack>
    </Paper>
  );
}
