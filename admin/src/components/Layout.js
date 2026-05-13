/**
 * Layout Component
 * Main layout wrapper for admin pages
 */

import React, { useState } from 'react';
import { AppBar, Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Typography, IconButton } from '@mui/material';
import { Menu as MenuIcon, Dashboard as DashboardIcon, People as PeopleIcon, Restaurant as ChefIcon, MenuBook as BookIcon, Payment as PaymentIcon, BarChart as AnalyticsIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { logout } from '../redux/slices/authSlice';

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('adminToken');
  };

  const drawerContent = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ p: 2, backgroundColor: '#FF6B6B', color: 'white' }}>
        <Typography variant="h6">Chef Booking Admin</Typography>
      </Box>
      <List>
        <ListItem button component={Link} to="/dashboard" onClick={handleDrawerToggle}>
          <ListItemIcon><DashboardIcon /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button component={Link} to="/users" onClick={handleDrawerToggle}>
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          <ListItemText primary="Users" />
        </ListItem>
        <ListItem button component={Link} to="/chefs" onClick={handleDrawerToggle}>
          <ListItemIcon><ChefIcon /></ListItemIcon>
          <ListItemText primary="Chefs" />
        </ListItem>
        <ListItem button component={Link} to="/bookings" onClick={handleDrawerToggle}>
          <ListItemIcon><BookIcon /></ListItemIcon>
          <ListItemText primary="Bookings" />
        </ListItem>
        <ListItem button component={Link} to="/payments" onClick={handleDrawerToggle}>
          <ListItemIcon><PaymentIcon /></ListItemIcon>
          <ListItemText primary="Payments" />
        </ListItem>
        <ListItem button component={Link} to="/analytics" onClick={handleDrawerToggle}>
          <ListItemIcon><AnalyticsIcon /></ListItemIcon>
          <ListItemText primary="Analytics" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Chef Booking Admin Panel
          </Typography>
          <IconButton color="inherit" onClick={handleLogout}>
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { xs: 'block', sm: 'block' } }}
      >
        {drawerContent}
      </Drawer>

      <Box component="nav" sx={{ width: { sm: 250 }, flexShrink: { sm: 0 }, display: { xs: 'none', sm: 'block' } }}>
        <Drawer
          variant="permanent"
          anchor="left"
          sx={{
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 250,
              marginTop: 8,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          marginTop: 8,
          width: { sm: `calc(100% - 250px)` },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
