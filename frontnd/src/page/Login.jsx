import React, { useState } from 'react'
import '../css/login.css'

import { useNavigate } from 'react-router-dom';

 const Login = () => {

    const navigate = useNavigate()

    const [userName , setUserName] = useState("")
    const [pwd, setPwd] = useState("")


  const handeLogin = (e)=>{
    e.preventDefault()
    let uName = localStorage.getItem ("userName")
    let password = localStorage.getItem ("password")
        if (uName===userName){
            if (password===pwd){
                console.log ("can Login")
                navigate ('/dashboard')
                


            }else{
                console.log ("password is not correct")
            }

        }else{
            console.log("username or password incorrect")
        }

  }

  return (

     <div className="loginContainer">
            
            <h1 className='h1'>Login </h1>
        
            <div className="loginContent">
                <div className="input">
                     <label htmlFor="userName">UserName</label>
                     <input value={userName} type="userName" name="userName"  onChange={(e)=>setUserName(e.target.value)} />

                </div>
                <div className="input">
                    <label htmlFor="password">Password</label>
                    <input value={pwd} type="password" name="password"  onChange={(e)=>setPwd(e.target.value)}/>
                </div>

                <button onClick={handeLogin} >Login</button>
            </div>
         </div>     
 
  )
}

export default Login;
