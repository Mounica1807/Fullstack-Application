import React from 'react'
import {BrowserRouter, browserRouter, Link, Route, Routes} from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Home from './Home'

const Main = () => {
  return (
    <div>
        <BrowserRouter>
        <Link to="/home" style={{marginRight:'20px',color:'#1c54afff',fontWeight:'bold'}}>Home</Link>
        <Link to="/reg" style={{marginRight:'20px',color:'#1c54afff',fontWeight:'bold'}}>Register</Link>
        <Link to="/log"style={{marginRight:'20px',color:'#1c54afff',fontWeight:'bold'}}>Login</Link>
        <Routes>
            <Route path='/reg' element={<Register/>}/>
            <Route path='/log' element={<Login/>}/>
            <Route path='/home' element={<Home/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Main