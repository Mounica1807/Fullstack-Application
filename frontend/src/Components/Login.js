import React,{useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Login = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [Message,setMessage]=useState("")
    const navigate=useNavigate();
    const api=process.env.REACT_APP_URL
    console.log(api)
  const handleSubmit=(e)=>{
  e.preventDefault();
    const data={
      email,password
    }
    console.log(data)
    axios.post(`${api}login/`,data)
    .then((response)=>{
      const msg=response.data.Message
      if (msg==="Login successful"){
        navigate('/home',{state:{email}});
      }else{
      setMessage(response.data.Message)
      }
    })
    .catch((error)=>{
      setMessage(error.message)
    })
  }
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', flexDirection: 'column'}}>
      <div style={{textAlign: 'center', width: '100%', maxWidth: '500px', padding: '20px'}}></div>
      <center>
        <h1><center>Login Page</center></h1>
        <form onSubmit={handleSubmit}>
           <label htmlFor='email' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Email:</label>
            <input type="text" placeholder='Enter your Email' id='email'value={email} onChange={(e)=>setEmail(e.target.value)}style={{padding:'8px',width:'100px', marginBottom: '10px'}}required/><br></br>
            <label htmlFor='password' style={{ marginBottom: '5px', fontWeight: 'bold'}}>Password:</label>
            <input type="text" placeholder='Enter your Password' id='password' value={password} onChange={(e)=>setPassword(e.target.value)}style={{padding:'8px', marginBottom: '10px'}}required/><br></br>
            <button style={{padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px'}}>Login</button>
            {Message && <p>{Message}</p>}
        </form>
      </center>
    </div>
  )
}

export default Login