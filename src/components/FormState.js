import React ,{useState} from "react";
import {Card} from "./Card"

export const FormState = () => {

  const [name,setName] = useState("");
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState("");

  const handleSubmit =(e)=>{
    e.preventDefault();

    console.log({name,email,password,confirmPassword});

    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  }


  return (
    <Card>
      <div id="form-state-link">
        <form id="info-form" onSubmit={handleSubmit}>
          <div>
            <label>Full Name: </label>
            <input
              type="text"
              placeholder="Type your full name"
              id="full_name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>

          <div>
            <label>Email: </label>
            <input type="email" placeholder="Type your Email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          </div>

          <div>
            <label>Password: </label>
            <input
              type="password"
              placeholder="Type your password"
              id="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <div>
            <label>Confirm Password: </label>
            <input
              type="password"
              placeholder="Type Password again"
              id="password_confirmation"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </Card>
  );
};
