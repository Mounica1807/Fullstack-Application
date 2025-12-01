import React from 'react'
import {useLocation} from 'react-router-dom'

const Home = () => {
  const location = useLocation()
  const email=location.state.email
  return (
    <div>
        <h1>Welcome To Home Page</h1>
        <h1>{email}</h1>
    </div>
  )
}

export default Home