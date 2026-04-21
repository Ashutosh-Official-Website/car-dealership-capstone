import React, { useState } from 'react';
import "./Register.css";

const Register = () => {
  return (
    <div className="register-container">
      <form className="register-form">
        <h2>Create an Account</h2>
        <input type="text" name="username" placeholder="Username" className="form-input" required />
        <input type="text" name="first_name" placeholder="First Name" className="form-input" required />
        <input type="text" name="last_name" placeholder="Last Name" className="form-input" required />
        <input type="email" name="email" placeholder="Email" className="form-input" required />
        <input type="password" name="password" placeholder="Password" className="form-input" required />
        <button type="submit" className="register-button">Register</button>
      </form>
    </div>
  );
};

export default Register;
