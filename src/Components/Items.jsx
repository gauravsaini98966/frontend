import React from 'react'

function Items(props) {
  return (
    <div> <li key={props.FoodItems}>{props.FoodItems}</li></div>
  )
}

export default Items