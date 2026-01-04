import React, { useState } from 'react'

const Child = () => {

  const fruits = [
    { fruit: "Apple", price: 200 },
  { fruit: "Orange", price: 500 },
  { fruit: "Grapes", price: 280 },
  { fruit: "Banana", price: 60 },
  { fruit: "Mango", price: 150 },
  { fruit: "Pineapple", price: 90 },
  { fruit: "Papaya", price: 70 },
  { fruit: "Watermelon", price: 40 },
  { fruit: "Strawberry", price: 600 },
  { fruit: "Kiwi", price: 450 }
  ]
  const [search,setSearch]= useState("")
  const [store,setStore]=useState("")

  const filteredFruits= fruits.filter((f)=>{
    const query = store.toLowerCase();
    if(!isNaN(query)&&query!==""){
      return f.price.toString().includes(query)
    }
    return f.fruit.toLowerCase().includes(query)
  })


  const handleButton = (e)=>{
    e.preventDefault();
    
    if(search.trim()==="") return;
    
    setStore(search)
    
  }
  return (
    <div>
      <form>
        <label htmlFor="box"> Search fruit</label>
        <input type="text" onChange={(e)=>setSearch(e.target.value)} placeholder='Search' name='box' />
        <button onClick={handleButton}>search</button>
      </form>
      {store&&filteredFruits.length===0? (
      <p>fruits not found</p>):
      <ul>
        {filteredFruits.map((fru,i)=>(
          <li key={i}>{fru.fruit}-{fru.price}</li>
          
        ))}
       
      </ul>
}
      
    </div>
  )
}

export default Child
