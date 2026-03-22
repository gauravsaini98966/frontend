import React from 'react'

function ErrorMessage(Items) {
  
  return (
    <>{Items.length===0 && <h3>i am still hungry </h3>}</>
  )
}

export default ErrorMessage