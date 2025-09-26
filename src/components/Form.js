import React from 'react';
import {Card} from './Card';

export const Form = () => {
  return (
    <Card>
      <div id='form-link'>
        <form id='info-form'>
          <div>
            <label>Full Name: </label>
            <input type='text' placeholder='Type your full name' id='full_name' />
          </div>

          <div>
            <label>Email: </label>
            <input type='email' placeholder='Type your Email' id='email' />
          </div>

          <div>
            <label>Password: </label>
            <input type='password' placeholder='Type your password' id='password' />
          </div>

          <div>
            <label>Confirm Password: </label>
            <input type='password' placeholder='Type Password again' id='password_confirmation' />
          </div>

          <button type='submit'>Submit</button>
        </form>
      </div>
    </Card>
  );
};