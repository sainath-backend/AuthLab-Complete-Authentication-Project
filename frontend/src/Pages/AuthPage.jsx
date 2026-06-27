import React from 'react'
import SocialButtons from '../Components/SocialButtons.jsx';
import LoginForm from '../Components/LoginForm.jsx';
import RegisterForm from '../Components/RegisterForm.jsx';

function AuthPage() {
  return (
    <div className='container'>
        <div className='card'>
            <h1>AuthLab</h1>
            <SocialButtons/>
            <hr />
            <LoginForm/>
            <hr />
            <RegisterForm/>
        </div>
    </div>
  );
}

export default AuthPage