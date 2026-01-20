import { Box, Button, Container, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { addDataApi } from "../services/Allapi";
import Swal from 'sweetalert2'
import { useNavigate } from "react-router-dom";


const Home = () => {
   const navigate = useNavigate();
  const [studDetails, setStudDetails] = useState({
    fullName: "",
    class: "",
    age: "",
    rollNo: "",
  });
// console.log(studDetails)

  const onAddStudDetails = async () => {
    try {
      if (
        studDetails.fullName == "" ||
        studDetails.class == "" ||
        studDetails.age == "" ||
        studDetails.rollNo == ""
      ) {
        Swal.fire({
  title: "Fill",
  text: "Please fill the form",
  icon: "question"
});
  
      } else {
        let apiRes = await addDataApi(studDetails);
        if (apiRes.status == 201) {
        
         Swal.fire({
  title: "Success!",
  text: "Sucessfully Added",
  icon: "success"
});

navigate('/history')
        } else {
          Swal.fire({
  title: "Failed",
  text: "Something went wromg while on adding data",
  icon: "error"
});
         
        }
      }
    } catch (error) {
      Swal.fire({
  title: "Failed",
  text: "Something went wromg while on adding data",
  icon: "error"
});
      // console.log(error);
      
    }
  };

  return (
    <Container>
      <Box className="row text-center">
        <Typography variant="h5" className="fw-bold">
          Student Details Form
        </Typography>

        <TextField
          onChange={(e) =>
            setStudDetails({ ...studDetails, fullName: e.target.value })
          }
          value={studDetails.fullName}
          className="w-100"
          id="standard-basic"
          label="Full Name"
          variant="standard"
        />
        <TextField
        onChange={(e) =>
            setStudDetails({ ...studDetails, class: e.target.value })
          }
            value={studDetails.class}
          className="w-100"
          id="standard-basic"
          label="Class"
          variant="standard"
        />
        <TextField
        onChange={(e) =>
            setStudDetails({ ...studDetails, age: e.target.value })
          }
          value={studDetails.age}
          className="w-100"
          id="standard-basic"
          label="Age"
          variant="standard"
        />
        <TextField
        onChange={(e) =>
            setStudDetails({ ...studDetails, rollNo: e.target.value })
          }
           value={studDetails.rollNo}
          className="w-100"
          id="standard-basic"
          label="Roll No."
          variant="standard"
        />

        <Button onClick={onAddStudDetails} variant="contained" className="mt-5">Add</Button>
      </Box>
    </Container>
  );
};

export default Home;
