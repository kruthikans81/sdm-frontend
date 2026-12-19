import React from 'react'
import { useState,useEffect } from 'react'

  export default function State() {
    //const[ state,setstate]=useState(initial value)
    const [ text, setText]=useState("MERN")
    const[number,setNumber]=useState(0)
    const[color,setColor]=useState(false)
    const add=()=>{
        setNumber(number+1)
    }
    //useEffect(function,[dependency array])
    useEffect(()=>{
console.log("hi this is useEffect")
    },[number,color])
  return (
    <div style={{backgroundColor:color?"black":"white"}}>
        <p>{text}</p>
        <button onClick={()=>setText("Naruto")}>change Text</button>
        <br />
        <button onClick={add}>+</button>
        <p>{number}</p>
        <button onClick={()=>setNumber(number-1)}>-</button>
        <br />
        <button onClick={()=>setColor(!color)}>toggle</button>
    </div>
  )
}
 