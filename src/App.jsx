  import React from "react";
  import Card from "./components/Card";
  import {BrowserRouter,Routes,Route} from"react-router-dom"
  import Home from "./components/Home";
  import About from "./components/About";
import Products from "./components/Products";
import State from "./components/State";
import From from "./components/From";
  function app(){

    return(
      <>
      <BrowserRouter>
      <Routes>
        <Route path="" element={<Home/>}/>
        <Route path="/sdm"element={<About/>}/>
        <Route path="/pd"element={<Products/>}/>
        <Route path="/st"element={<State/>}/>
        <Route path="/fr"element={<From/>}/>
      </Routes>
      </BrowserRouter>
      </>
      
    ) 
  }
  export default  app;
