import React from 'react'
import { useContext } from 'react'
import { CompanionContext } from '../../context/CompanionContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { FaRegCheckCircle } from "react-icons/fa";
import { ImCancelCircle } from "react-icons/im";

const CompanionBooking = () => {

  const {cToken, bookings, getBookings, completeBooking, cancelBooking} = useContext(CompanionContext)
  const {slotDateFormat, currency} = useContext(AppContext)

  useEffect(()=>{
    if(cToken){
      getBookings()
    }
  }, [cToken])

  return (
    <div className='w-full max-w-6xl m-5'>
     <p className='mb-3 text-lg font-medium'>All Bookings</p>

     <div className='bg-white border border-gray-400 rounded text-sm max-h-[80vh] overflow-y-scroll min-h-[50vh]'>

      <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b border-gray-400'>
        <p>#</p>
        <p>User</p>
        <p>Payment</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Fee</p>
        <p>Action</p>
      </div>
      {
        bookings.reverse().map((item, index)=>(
          <div className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-1 items-center text-gray-500 py-3 px-6 border-b border-gray-400 hover:bg-gray-50' key={index}>
            <p className='max:sm:hidden'>{index+1}</p>
            <div className='flex items-center gap-2'><img className='w-10 h-10 rounded-full object-cover' src={item.userData.image} alt="" /><p>{item.userData.name}</p></div>
            <div>
              <p className='text-xs inline border border-primary px-2 rounded-full'>{item.payment ? 'Online' : 'CASH'}</p>
            </div>
            <p className='max-sm:hidden '>{item.userData.age}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <p>{currency} {item.amount}</p>
            {
              item.cancelled?
              <p className='text-red-400 text-xs font-medium'>Cancelled</p>:
              item.isCompleted? <p className='text-green-600 text-xs font-medium'>Completed</p>:
              <div className='flex gap-2'>
              <ImCancelCircle className='cursor-pointer size-6 text-red-400' onClick={()=>cancelBooking(item._id)}/>
              <FaRegCheckCircle className='cursor-pointer size-6 text-green-600' onClick={()=>completeBooking(item._id)}/>
            </div>
            }
          </div>
        ))
      }
     </div>
    </div>
  ) 
}

export default CompanionBooking
