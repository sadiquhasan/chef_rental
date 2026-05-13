/**
 * Login Page
 * Admin authentication
 */

import React, { useState } from 'react';
import { Box, Card, CardContent, TextField, Button, Typography, Container, Alert } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    alert("hello");

    try {
      // const response = await axios.post(
      //   `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/login`,
      //   { email, password }
      // );

      // const { accessToken, refreshToken, data: user } = response.data.data;

      // if (user.role !== 'admin') {
      //   setError('Only admins can access this panel');
      //   return;
      // }

      // localStorage.setItem('adminToken', accessToken);
      // localStorage.setItem('refreshToken', refreshToken);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <Card sx={{ width: '100%' }}>
          <CardContent>
            <Typography variant="h4" sx={{ mb: 3, textAlign: 'center', color: '#FF6B6B', fontWeight: 'bold' }}>
              Admin Login
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                disabled={loading}
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                disabled={loading}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, backgroundColor: '#FF6B6B' }}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default Login;
