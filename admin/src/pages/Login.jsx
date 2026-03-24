import React, { useContext, useState } from 'react' 
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { CompanionContext } from '../context/CompanionContext'

const Login = () => {

    const [state, setState] = useState('Admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {setAToken, backendUrl} = useContext(AdminContext)
    const {setCToken} = useContext(CompanionContext)

    const onSubmitHandler = async (event) => {
      event.preventDefault()

      try {
        if(state==='Admin'){
          const {data} = await axios.post(backendUrl + '/api/admin/login', {email, password})
          if(data.success){
            localStorage.setItem('aToken', data.token)
            setAToken(data.token);            
          }
          else{
            toast.error(data.message)
          }
        } else{

          const {data} = await axios.post(backendUrl + '/api/companion/login', {email, password})
           if(data.success){
            localStorage.setItem('cToken', data.token)
            setCToken(data.token); 
            console.log(data.token);
                      
          }
          else{
            toast.error(data.message)
          }
        }
      } catch (error) {
        console.error("Login Error:", error)
        toast.error(error.response?.data?.message || "Server Error: Connection failed")
      }
    }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 rounded-xl text-[#5E5E5E] text-sm shadow-2xl'>
        <p className='text-2xl font-semibold m-auto'><span className='text-[#6270cd]'>{state}</span>Login</p>
        <div className='w-full'>
            <p>Email</p>
            <input onChange={(e)=>setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="email" required />
        </div>
        <div className='w-full'>
            <p>Password</p>
            <input onChange={(e)=>setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="password" required />
        </div>
        <button className='bg-[#6270cd] text-white w-full py-2 rounded-full text-base mt-2 cursor-pointer'>Login</button>
        {
            state === 'Admin'
            ? <p>Companion Login? <span onClick={() => setState('Companion')} className='text-[#6270cd] underline cursor-pointer'>Click here</span></p>
            : <p>Admin Login? <span onClick={() => setState('Admin')} className='text-[#6270cd] underline cursor-pointer'>Click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login
