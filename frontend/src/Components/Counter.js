import React,{ useState } from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    const handleIncrement=()=>{setData(data+1);}
    const handleDecrement=()=>{setData(data-1);}
  return (
    <div>
        <h1>count:{data}</h1>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter