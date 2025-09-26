import React from "react";
import { Form } from "./Form.js";
import { FormRef } from "./FormRef";
import { FormState } from "./FormState";
import { Routes, Route, NavLink } from "react-router-dom";
import './App.css'

const App = () => {
  return (
    <div>
       <nav>
        <NavLink to="/form">Form</NavLink>
        <NavLink to="/formRef">FormRef</NavLink>
        <NavLink to="/formState">FormState</NavLink>
      </nav>


      <Routes>
        <Route path="/form" element={<Form />}></Route>
        <Route path="/formRef" element={<FormRef />}></Route>
        <Route path="/formState" element={<FormState />}></Route>
      </Routes>
     
    </div>
  );
};

export default App;
