import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx' 
import ProviderUser from './Pages/ProviderUser.jsx'
import About from './Pages/About.jsx'
import MyProfile from './Pages/MyProfile.jsx'
import MyBookings from './Pages/MyBookings.jsx'
import Bookings from './Pages/Bookings.jsx'
import Contact from './Pages/Contact.jsx'
import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'
import { ToastContainer} from 'react-toastify';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/provideruser" element={<ProviderUser />} />
        <Route path="/provideruser/:category" element={<ProviderUser />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/myprofile" element={<MyProfile />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/booking/:providerId" element={<Bookings />} />
      </Routes>
      <Footer/>
    </div>
  )
}
export default App
