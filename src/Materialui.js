import React from 'react'
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

function Materialui() {
  const [data, setData] = React.useState({})
   const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })

  }

  console.log(data)
  return (
<div >
<Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Student Registration Form
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
    <center>
<div style={{textAlign:'center',marginTop:'1%' ,border:'1px solid black',width:'60%'}}>
    <FormControl>
<div style={{textAlign:'left'}}>
      <TextField
        id="outlined-size-small"
        defaultValue="Roll No."
        size="small" type="text" name='date' onChange={(e) => {
          handlechange(e)
        }} />


      <Box
        component="form"
        sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
        noValidate
        autoComplete="off"
      >
        <hr />
<label>Student's Name:</label>
        <TextField
          id="outlined-size-small"
          defaultValue="First Name"
          size="small" type="text" name='FN' onChange={(e) => {
            handlechange(e)
          }} />
        <TextField
          id="outlined-size-small"
          defaultValue="Last Name"
          size="small" type="text" name='LN' onChange={(e) => {
            handlechange(e)
          }} />
      </Box>
      <Box
        component="form"
        sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
        noValidate
        autoComplete="off"
      >
        <div>
          <TextField
            id="outlined-multiline-flexible"
            label="Address"
            multiline
            maxRows={4} name='Add' onChange={(e) => {
              handlechange(e)
            }}
          />
        </div>
      </Box>
<div><label>Date of Birth:</label>
        <input type="date" name='DoA' onChange={(e) => {
          handlechange(e)
        }} /></div>

     <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Gender</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
          style={{width:"30%"}}
        >
          <MenuItem value={10}>Male</MenuItem>
          <MenuItem value={20}>Female</MenuItem>
          <MenuItem value={30}>Other</MenuItem>
        </Select>
      </FormControl>
    </Box>


      <div>
        <FormLabel id="demo-radio-buttons-group-label">
          Please tick the Applicable:
        </FormLabel>
        <RadioGroup
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue="female"
          name="radio-buttons-group"
        >
          <FormControlLabel onChange={(e) => {
            handlechange(e)
          }}
            value="Swimming"
            control={<Radio />}
            label="Swimming"
          />
          <FormControlLabel onChange={(e) => {
            handlechange(e)
          }}
            value="Football"
            control={<Radio />}
            label="Football"
          />
          <FormControlLabel onChange={(e) => {
            handlechange(e)
          }} value="Skating" control={<Radio />} label="Skating" />
        </RadioGroup>
      </div>

      <label ><b>Timing:</b> </label>


      <FormControlLabel name='timing' onChange={(e) => {
        handlechange(e)
      }} control={<Checkbox defaultChecked />} label="1 to 3" />
      <FormControlLabel name='timing' onChange={(e) => {
        handlechange(e)
      }} required control={<Checkbox />} label="2 to 4" />
      <FormControlLabel name='timing' onChange={(e) => {
        handlechange(e)
      }} control={<Checkbox />} label="3-5" />

     
      <hr />
      </div>
    </FormControl>
    
</div>
</center>
</div>
  )
}
export default Materialui

