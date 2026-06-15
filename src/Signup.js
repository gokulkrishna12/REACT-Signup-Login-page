import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import "./Signup.scss"

export default function Signup() {
    
     const[firstname, setFirstname] = useState('')
     const [lastname ,setLastname] = useState('')
     const[email ,setEmail] = useState('')
     const [username,setUsername] = useState('')
     const [password , setPassword] = useState('')
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     useEffect(()=>{
      toast.warn("please fill the all details")
     },[])

     const handleSubmit =(e)=> {
       e.preventDefault()

       if (!emailRegex.test(email)) {
       toast.warn("Enter a valid email");
       return;
      }
      if(firstname===''|| lastname===''||email===''||username===''||password==='' ){
        toast.error("please fill the all details")
      } else{
        localStorage.setItem("signusername",username)
        localStorage.setItem("signpassword",password)
        toast.success("signup sucess")
       setTimeout(() => {
         window.location.href ='/l'
       },2000);

      }
     }
   
  return (
    <div className='signup'>
        <ToastContainer/>
        <h1>Signup</h1>

        <form onSubmit={handleSubmit}>
        <input type='text' 
        placeholder='Enter your firstname' 
        value={firstname} 
        onChange={(e)=>setFirstname (e.target.value)}/> <br/>

        <input type='text' 
        placeholder='Enter your lastname' 
        value={lastname}
        onChange={(e)=>setLastname(e.target.value)}/><br/>

        <input type='email' 
        placeholder='Enter your email'
        value={email}
        onChange={(e)=>setEmail(e.target.value)}/><br/>
        
        <input type='text' 
        placeholder='Enter your usernmae'
        value={username}
        onChange={(e)=> setUsername(e.target.value)}/><br/>

        <input type='password' 
        placeholder='Enter your password' 
        value={password}
        onChange={(e)=>setPassword(e.target.value)}/><br/>
        <button type='submit'>Submit</button>
        </form>

    </div>
  )
}
