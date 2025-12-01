import React from 'react'

const Javascript = () => {
    // const data=<h1>Hello World</h1>
    let name="Mounica";
    let login=true
  return (
    <div>
        {name}
        {login && <p>Hello World</p>}
    </div>
  )
}

export default Javascript