import React , {useRef} from 'react'
import { Card } from './Card'

export const FormRef = () => {

  const fullnameref = useRef();
  const emailref=useRef();
  const passwordref=useRef();
  const passwodconfirmref = useRef();

  const handleSubmit = (e) =>{
    e.preventDefault();

    const fullName = fullnameref.current.value;
    const email = emailref.current.value;
    const password = passwodconfirmref.current.value;
    const confirmPassword = passwodconfirmref.current.value;

    console.log({fullName,email,password,confirmPassword} );

    e.target.reset();
  }
  return (
    <Card>
      <div id='form-ref-link'>
        <form id='info-form'onSubmit={handleSubmit}>
          <div>
            <label>Full Name: </label>
            <input type='text' placeholder='Type your full name' id='full_name' ref={fullnameref}/>
          </div>

          <div>
            <label>Email: </label>
            <input type='email' placeholder='Type your Email' id='email' ref={emailref} />
          </div>

          <div>
            <label>Password: </label>
            <input type='password' placeholder='Type your password' id='password' ref={passwordref}/>
          </div>

          <div>
            <label>Confirm Password: </label>
            <input type='password' placeholder='Type Password again' id='password_confirmation' ref={passwodconfirmref}/>
          </div>

          <button type='submit'>Submit</button>
        </form>
      </div>
    </Card>
  )
}
