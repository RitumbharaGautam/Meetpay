import { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import { CompanionContext } from '../context/CompanionContext'
const Navbar = () => {

    const {aToken, setAToken} = useContext(AdminContext)
    const {cToken, setCToken} = useContext(CompanionContext)

    const navigate = useNavigate()


    const logout = () => {
        navigate('/')
        aToken && setAToken('')
        aToken && localStorage.removeItem('aToken')
        cToken && setCToken('')
        cToken && localStorage.removeItem('cToken')
    }

  return (
    <div className='flex items-center justify-between text-sm py-4 px-4 border-b border-b-gray-400'>
      <div className='flex items-center gap-2 text-xs'>
        <img className='w-40 sm:w-44 cursor-pointer' src={assets.admin_logo} alt="" />
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600' >{aToken ? 'Admin Panel' : 'Companion'}</p>
      </div>
      <button onClick={logout} className='bg-[#6270cd] text-white px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all duration-300'>Logout</button>
    </div>
  )
}

export default Navbar
