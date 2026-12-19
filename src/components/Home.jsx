import React from 'react'
import{useNavigate} from"react-router-dom"

export default function  Home() {
  const nav=useNavigate();
  return (
    <>
    <div>this is home page
      <button onClick={()=>nav("/sdm") }>About</button>
      <button onClick={()=>nav("/pd")}>Products</button>
      <button onClick={()=>nav("/st")}>State</button>
      <button onClick={()=>nav("/fr")}>From</button>
    </div>
    </>
  )
}
