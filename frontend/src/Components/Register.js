import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const  Register= () => {
    const [firstname,setFirstname]=useState("")
    const [lastname,setLastname]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [confirmpassword,setConfirmpassword]=useState("")
    const [registernumber,setRegisternumber]=useState("")
    const [phonenumber,setPhonenumber]=useState("")
    const [Message,setMessage]=useState("")
    const api=process.env.REACT_APP_URL
    console.log(api)
    const navigate=useNavigate();
 const handleSubmit=(e)=>{
 e.preventDefault();
  const data={
    firstname,lastname,email,password,confirmpassword,registernumber,phonenumber
  }
  console.log(data)
  axios.post(`${api}data/`,data)
  .then((response)=>{
    setMessage(response.data.Message)
  })
  .catch((error)=>{
    setMessage(error.message)
  })
 }
 const handleLogin=()=>{
  navigate('/log');
 }
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', flexDirection: 'column'}}>
      <div style={{textAlign: 'center', width: '100%', maxWidth: '500px', padding: '20px'}}></div>
      <center>
        <h1>Welcome to the Register Page</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='firstname' style={{marginBottom: '5px', fontWeight: 'bold'}}>First Name:</label>
            <input type="text" placeholder='Enter your Name' id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='lastname' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Last Name:</label>
            <input type="text" placeholder='Enter your Last Name' id='lastname' value={lastname} onChange={(e)=>setLastname(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='email' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Email:</label>
            <input type="text" placeholder='Enter your Email' id='email'value={email} onChange={(e)=>setEmail(e.target.value)}style={{padding:'8px',width:'100px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='password' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Password:</label>
            <input type="text" placeholder='Enter your Password' id='password' value={password} onChange={(e)=>setPassword(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='confirmpassword' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Confirm Password:</label>
            <input type="text" placeholder='Confirm your Password' id='confirmpassword'value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='registernumber' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Register Number:</label>
            <input type="text" placeholder='Enter your Register Number' id='registernumber'value={registernumber} onChange={(e)=>setRegisternumber(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='phonenumber' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Phone Number:</label>
            <input type="text" placeholder='Enter your Phone Number' id='phonenumber'value={phonenumber} onChange={(e)=>setPhonenumber(e.target.value)} style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <button style={{padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', fontSize: '16px'}}>Register</button>
            {Message && <p>{Message}</p>}
        </form>
        <button onClick={handleLogin} style={{borderColor:'transparent'}}>Already have an account? Login</button>
      </center>
    </div>
  )
}

export default Register