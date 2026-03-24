import Login from './pages/Login'
import { ToastContainer } from 'react-toastify';
import { useContext } from 'react';
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import AllBookings from './pages/Admin/AllBookings';
import CompanionLists from './pages/Admin/CompanionLists';
import AddCompanion from './pages/Admin/AddCompanion';
import { CompanionContext } from './context/CompanionContext';
import CompanionDashboard from './pages/Companion/CompanionDashboard';
import CompanionProfile from './pages/Companion/CompanionProfile';
import CompanionBooking from './pages/Companion/CompanionBooking';

const App = () => {

  const {aToken} = useContext(AdminContext)
  const {cToken} = useContext(CompanionContext)

  return aToken || cToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer/>
      <Navbar/>
      <div className='flex items-start'>
        <Sidebar/>
        <Routes>
          {/* Admin Route */}
          <Route path='/' element={<></>}></Route>
          <Route path='/admin-dashboard' element={<Dashboard/>}></Route>
          <Route path='/all-bookings' element={<AllBookings/>}></Route>
          <Route path='/companion-lists' element={<CompanionLists/>}></Route>
          <Route path='/add-companion' element={<AddCompanion/>}></Route>

          {/* Companion Route */}
          <Route path='/companion-dashboard' element={<CompanionDashboard/>}></Route>
          <Route path='/companion-profile' element={<CompanionProfile/>}></Route>
          <Route path='/companion-booking' element={<CompanionBooking/>}></Route>
        </Routes>
      </div>
    </div>
  ) : (
    <>
     <Login/>
      <ToastContainer/>
    </>
  )
}

export default App
