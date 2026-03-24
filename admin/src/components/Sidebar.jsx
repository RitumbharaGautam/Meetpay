import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { LuNotebookPen } from "react-icons/lu";
import { TbLayoutDashboard } from "react-icons/tb";
import { PiUserListBold } from "react-icons/pi";
import { PiNotebookBold } from "react-icons/pi";
import { CompanionContext } from '../context/CompanionContext';

const Sidebar = () => {

    const {aToken} = useContext(AdminContext)
    const {cToken} = useContext(CompanionContext)

  return (
    <div className='min-h-screen bg-white border-r border-r-gray-400'>
     {
        aToken && <ul className='mt-5 text-[#515151]'>
            <NavLink to={'/admin-dashboard'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <TbLayoutDashboard />
                <p className='hidden md:block'>Dashboard</p>
             </NavLink > 
             <NavLink to={'/all-bookings'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <PiNotebookBold />
                <p className='hidden md:block'>Bookings</p>
             </NavLink>
            <NavLink to={'/add-companion'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <LuNotebookPen />
                <p className='hidden md:block'>Add Companion</p>
            </NavLink>
            <NavLink to={'/companion-lists'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <PiUserListBold />
                <p className='hidden md:block'>Companions List</p>
            </NavLink> 
        </ul>
     }

     {
        cToken && <ul className='mt-5 text-[#515151]'>
            <NavLink to={'/companion-dashboard'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <TbLayoutDashboard />
                <p className='hidden md:block'>Dashboard</p>
             </NavLink > 
             <NavLink to={'/companion-profile'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <PiNotebookBold />
                <p className='hidden md:block'>Profile</p>
             </NavLink>
            <NavLink to={'/companion-booking'} className={({isActive}) =>`flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#6270cd]' : ''}`}>
                <PiUserListBold />
                <p className='hidden md:block'>Bookings</p>
            </NavLink> 
        </ul>
     }
    </div>
  )
}

export default Sidebar
