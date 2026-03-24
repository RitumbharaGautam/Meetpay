import { AdminContext } from '../../context/AdminContext'
import { useContext, useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { ImCancelCircle } from "react-icons/im";

const AllBookings = () => {

  const {aToken, bookings, getAllBookings, cancelBooking} = useContext(AdminContext)
  const {slotDateFormat, currency} = useContext(AppContext)

  useEffect(() => {
    if(aToken){
      getAllBookings()
    }
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Bookings</p>
      <div className='bg-white border border-gray-400 rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>

        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b border-gray-400'>
          <p>#</p>
          <p>User</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Companion</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {bookings.map((item, index) => (
          <div key={index} className='flex flex-wrap justify-between max-sm:gap-2 sm:grid border-gray-400 sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'>
            <p className='max-sm:hidden'>{index+1}</p>
            <div className='flex items-center gap-2'>
              <img className='w-10 rounded-full h-10 object-cover' src={item.userData.image} alt="" /><p>{item.userData.name}</p>
            </div>
            <p className='max-sm:hidden'>{item.userData.age}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <div className='flex items-center gap-2'>
              <img className='w-10 rounded-full h-10 object-cover' src={item.companionData.image} alt="" /><p>{item.companionData.name}</p>
            </div>
            <p>{currency}{item.amount}</p>
            {item.cancelled?
            <p className='text-red-400 text-xs font-medium'>Cancelled</p>
            : item.isCompleted
            ?<p className='text-green-500 text-xs font-medium'>Completed</p> 
            : <ImCancelCircle className='w-10 size-5 text-red-400 cursor-pointer' onClick={() => cancelBooking(item._id)} />
            }
          </div>
        ))}

      </div>
    </div>
  )
}

export default AllBookings
