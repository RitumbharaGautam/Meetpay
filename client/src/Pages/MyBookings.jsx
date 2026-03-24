import {AppContext} from '../Context/AppContext'
import { useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyBookings = () => {

  const {backendUrl, token, getCompanionData} = useContext(AppContext) 

  const [bookings, setBookings] = useState([])
  const months = [" ", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('-')
    return dateArray[0]+" "+months[Number(dateArray[1])]+" "+dateArray[2]  
  }

  const getUserBookings = async() => {    
    try{

      const {data} = await axios.get(backendUrl+'/api/user/bookings', {headers:{token}})

      if(data.success){
        setBookings(data.bookings.reverse())
        console.log(data.bookings)
      }

    } catch(error){
      console.log(error);
      toast.error(error.message)
    }
  }

  const cancelBooking = async(bookingId)=> {
    try{

      const {data} = await axios.post(backendUrl + '/api/user/cancel-booking', {bookingId}, {headers:{token}})
      if(data.success){
        toast.success(data.message)
        getUserBookings()
        getCompanionData()
      } else{
        toast.error(data.message)
      }

    } catch(error){
      console.log(error);
      toast.error(error.message)
    }
  }

  const initPay = (order) => {

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Booking Payment',
      description: 'Booking payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        console.log(response);
        try {

          const {data} = await axios.post(backendUrl + '/api/user/verifyRazorpay', response, {headers: {token}})
          if(data.success){
           await getUserBookings()
          }
        } catch(error){
          console.log(error);
          toast.error(error.message)
        }
      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const bookingRazorpay = async(bookingId) =>{

    try{

      const {data} = await axios.post(backendUrl + '/api/user/payment-razorpay', {bookingId}, {headers:{token}})
      
      if(data.success){
        initPay(data.order)
      }

    } catch(error){

    }

  }

  useEffect(()=>{
    if(token){
      getUserBookings()
    }
  }, [token])

  return (
    <div>
     <p className='pb-3 mt-12 font-medium text-zinc-700 border-b border-gray-300 text-xl'>My Bookings</p>
     <div>
      {bookings.map((item, index)=>(
          <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-gray-300 border-b' key={index}>
            <div>
              <img className='w-35 h-35 object-cover' src={item.companionData.image} alt="" />
            </div>
            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold'>{item.companionData.name}</p>
              <p>{item.companionData.category}</p>
              <p className='mt-1 text-xs'>Age: <span>{item.companionData.age}</span></p>
              <p className='text-xs mt-1'>{item.companionData.city}</p>
              <p className='text-xs mt-1'><span className='text-sm text-neutral-700 font-medium'>Date & Time: </span>{slotDateFormat(item.slotDate)} | {item.slotTime}</p>
            </div>
            <div></div>
            <div className='flex flex-col justify-end gap-2'>
              {!item.cancelled && item.payment && !item.isCompleted &&<button className='sm:min-w-48 py-2 border rounded text-stone-500 bg-indigo-50'>Paid</button>}
              {!item.cancelled && !item.payment && !item.isCompleted &&<button onClick={()=>bookingRazorpay(item._id)} className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-[#6270cd] hover:text-white transition-all duration-300 cursor-pointer'>Pay Online</button>}
              {!item.cancelled && !item.isCompleted &&<button onClick={()=>cancelBooking(item._id)} className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-red-600 hover:text-white transition-all cursor-pointer duration-300'>Cancel Booking</button>}
              {item.cancelled && !item.isCompleted &&<button className='sm:min-w-48 py-2 border border-red-500 text-sm text-red-500'>Booking Cancelled!</button>}
              {item.isCompleted && <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Completed</button>}
            </div>
          </div>
        ))
      }
     </div>
    </div>
  )
}

export default MyBookings
