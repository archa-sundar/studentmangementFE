
import React, { useState, useEffect } from 'react';

import {
  Box,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddStudent = () => {

  const [studentData, setStudentData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    course: '',
    address: '',
  });

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  
  const getStudents = async () => {
    try {
      const apiResponse = await axios.get(
        'https://rectcruddb-1.onrender.com/students'
      );

      setStudents(apiResponse.data);

    } catch (error) {
      console.log(error);
      toast.error('Unable to fetch students');
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  
  const updateStudent = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value
    });
  };

  
  const createStudent = async () => {
    try {
      const apiResponse = await axios.post(
        'https://rectcruddb-1.onrender.com/students',
        studentData
      );

      if (apiResponse.status === 201) {

        toast.success('Student added successfully');

        setStudentData({
          name: '',
          email: '',
          phone: '',
          age: '',
          course: '',
          address: '',
        });

        getStudents();
      }

    } catch (error) {
      console.log(error);
      toast.error('API calling failed');
    }
  };

  return (

    <Box sx={{
      minHeight: '100vh',
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1562774053-701939374585?w=1600")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      p: 4
    }}>

      <Typography
        variant="h4"
        textAlign="center"
        mb={3}
        sx={{
          color: 'white',
          fontWeight: 'bold'
        }}
      >
        Student Management System
      </Typography>

      
      <Box sx={{
        maxWidth: 600,
        mx: 'auto',
        mb: 3
      }}>

        <TextField
          fullWidth
          label="Search Student by Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            backgroundColor: 'white',
            borderRadius: 1
          }}
        />

      </Box>

      <Box sx={{
        maxWidth: 600,
        mx: 'auto',
        backgroundColor: 'white',
        p: 4,
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        mb: 4
      }}>

        <Typography
          variant="h6"
          fontWeight="bold"
          color="green"
        >
          Add New Student
        </Typography>

        <TextField
          fullWidth
          name="name"
          label="Student Name"
          value={studentData.name}
          onChange={updateStudent}
        />

        <TextField
          fullWidth
          name="email"
          label="Email"
          value={studentData.email}
          onChange={updateStudent}
        />

        <TextField
          fullWidth
          name="phone"
          label="Phone Number"
          value={studentData.phone}
          onChange={updateStudent}
        />

        <TextField
          fullWidth
          name="age"
          label="Age"
          type="number"
          value={studentData.age}
          onChange={updateStudent}
        />

        <TextField
          fullWidth
          name="course"
          label="Course"
          value={studentData.course}
          onChange={updateStudent}
        />

        <TextField
          fullWidth
          name="address"
          label="Address"
          value={studentData.address}
          onChange={updateStudent}
        />

        <Box sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2
        }}>

          <Button
            component={Link}
            to="/"
            variant="outlined"
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={createStudent}
            sx={{ backgroundColor: 'green' }}
          >
            Add Student
          </Button>

        </Box>

      </Box>

      {/* Student Table */}
      <Box sx={{
        maxWidth: 1200,
        mx: 'auto',
        backgroundColor: 'white',
        p: 3,
        borderRadius: 2
      }}>

        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
          color="green"
        >
          Student Details
        </Typography>

        <TableContainer component={Paper}>

          <Table>

            <TableHead>
              <TableRow sx={{
                backgroundColor: '#e8f5e9'
              }}>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Age</b></TableCell>
                <TableCell><b>Course</b></TableCell>
                <TableCell><b>Address</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              {filteredStudents.length > 0 ? (

                filteredStudents.map((student) => (

                  <TableRow key={student.id}>

                    <TableCell>{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell>{student.age}</TableCell>
                    <TableCell>{student.course}</TableCell>
                    <TableCell>{student.address}</TableCell>

                  </TableRow>

                ))

              ) : (

                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No students found
                  </TableCell>
                </TableRow>

              )}

            </TableBody>

          </Table>

        </TableContainer>

      </Box>

    </Box>
  );
};

export default AddStudent;
