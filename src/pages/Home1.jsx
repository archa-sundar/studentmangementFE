

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundImage: 'linear-gradient(rgba(20,10,40,0.35), rgba(20,10,40,0.35)), url("https://images.unsplash.com/photo-1562774053-701939374585?w=1600")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
    
      <Box
        sx={{
          width: 240,
          backgroundColor: 'green',
          color: 'white',
          p: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" mb={5}>
          Student Management
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button component={Link} to="/" variant="contained">
            Dashboard
          </Button>

          <Button component={Link} to="/add-student" variant="contained">
            Add Student
          </Button>

          <Button component={Link} to="/view-students" variant="contained">
            View Students
          </Button>
        </Box>
      </Box>

      
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          p: 3,
        }}
      >
        <Box>
          <Typography variant="h2" fontWeight="bold" sx={{ color: 'white', mb: 2 }}>
            Welcome to Student Management System
          </Typography>

          <Typography variant="h6" sx={{ color: 'white' }}>
            Manage Students and Their Details Easily
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;
