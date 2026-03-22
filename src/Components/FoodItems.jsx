import React from 'react'
import Items from './Items'

function FoodItems() {
    let FoodItems=["Dal","Roti","Sabji","gobi","alo"]
  return (
   <>
   
   <ul>{FoodItems.map((item)=>(
   <Items FoodItems={item} />
   ))}</ul></>
  )
}

export default FoodItems