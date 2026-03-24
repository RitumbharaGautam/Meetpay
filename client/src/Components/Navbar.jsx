import { useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { SlArrowDown } from "react-icons/sl";
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { useContext } from 'react';
import { AppContext } from '../Context/AppContext';

const Navbar = () => {

    const navigate = useNavigate();

    const {token, setToken, userData} = useContext(AppContext)

    const[showMenu, setShowMenu] = useState(false);

    const logout = () => {
      setToken(false)
      localStorage.removeItem('token')
    }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <img onClick={()=>navigate('/')} className='w-40 cursor-pointer' src={assets.MeetPay} alt="" srcset="" />
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to='/'>
            <li className='py-1'>HOME</li>
            <hr className='border-none outline-none h-0.5 bg-[#6270cd] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/provideruser'>
            <li className='py-1'>ALL COMPANIONS</li>
            <hr className='border-none outline-none h-0.5 bg-[#6270cd] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/about'>
            <li className='py-1'>ABOUT</li>
            <hr className='border-none outline-none h-0.5 bg-[#6270cd] w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/contact'>
            <li className='py-1'>CONTACT</li>
            <hr className='border-none outline-none h-0.5 bg-[#6270cd] w-3/5 m-auto hidden'/>
        </NavLink>
      </ul>
      <div className='flex item-center gap-4'>
        {
          token && userData ? 
          <div className='flex items-center gap-2 cursor-pointer group relative'>
            <img className='w-10 rounded-full h-10 object-cover' src={userData.image} alt="" />
            <SlArrowDown className='w-3'/>
            <div className='absolute top-0 right-0 pt-16 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
              <div className='min-w-35 bg-stone-100 rounded flex flex-col p-4 gap-4'>
                <p onClick={()=>navigate('myprofile')} className='hover:text-black cursor-pointer'>My Profile</p>
                <p onClick={()=>navigate('mybookings')} className='hover:text-black cursor-pointer'>My Bookings</p>
                <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
              </div>
            </div>
          </div>
          :<button onClick={()=>navigate('/login')} className='bg-[#6270cd] text-white px-6 py-2 rounded-full hidden md:block cursor-pointer  hover:scale-105 transition-all duration-300'>Create account</button>
        }
        <FiMenu onClick={()=>setShowMenu(true)} className='text-2xl md:hidden' />
          <div className={`${showMenu? 'fixed w-full': 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
            <div className='flex items-center justify-between px-5 py-6'>
              <img className='w-40 h-10' src={assets.MeetPay} alt="" />
              <RxCross2 onClick={()=>setShowMenu(false)} className='text-2xl'/> 
            </div>
            <ul className='flex flex-col gap-2 items-center mt-5 px-5 text-lg font-medium'>
              <NavLink onClick={()=>setShowMenu(false)} to='/'><p className='px-4 py-2 rounded inline-block'>Home</p></NavLink>
              <NavLink onClick={()=>setShowMenu(false)} to='/provideruser'><p className='px-4 py-2 rounded inline-block'>All Companions</p></NavLink>
              <NavLink onClick={()=>setShowMenu(false)} to='/about'><p className='px-4 py-2 rounded inline-block'>About</p></NavLink>
              <NavLink onClick={()=>setShowMenu(false)} to='/contact' ><p className='px-4 py-2 rounded inline-block'>Contact</p></NavLink>
            </ul>
          </div>     
      </div>
    </div>
  )
}

export default Navbar
