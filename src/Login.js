import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import "./Login.scss"


function Login() {

     const [username,setUsername] =  useState('')
     const [password , setPassword] =  useState('')

     const[loginuser] = useState(localStorage.getItem('signusername'))
     const[loginpass] = useState(localStorage.getItem('signpassword'))

     const handleSubmit =(e)=>{
      e.preventDefault()
       if(username===''||password===''){
        toast.error('please fill the all details')
       } else if(username!==loginuser){
        toast.error("username invalid")
       } else if (password!==loginpass){
        toast.error("password invalid")
       } else{
        toast.success('login sucess')
       }
        

     }

  return (
    <div className='login'>
        
        <ToastContainer/>
        <h1>login</h1>

        <form onSubmit={handleSubmit}>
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

export default Login