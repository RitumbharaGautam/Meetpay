import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
import { useEffect, useState, useContext } from 'react'
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { GoInfo } from "react-icons/go";
import RelatedProviderUser from '../Components/RelatedProviderUser';
import { toast } from 'react-toastify';
import axios from 'axios';

const Bookings = () => {
  const { providerId } = useParams()
  const { companionData, currecnySymbol, backendUrl, token, getCompanionData } = useContext(AppContext)
  const daysOfweek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const navigate = useNavigate()
  const [companionInfo, setCompanionInfo] = useState(null)
  const [comSlot, setComSlot] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')


  const fetchCompanionData = async () =>{
    const companionInfo = companionData.find(companion => companion._id === providerId)
    setCompanionInfo(companionInfo)
  }

  const getAvailabeSlots = async() => {
   const slots = [];

  let today = new Date();

  for (let i = 0; i < 7; i++) {
    let currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);

    let endTime = new Date(today);
    endTime.setDate(today.getDate() + i);
    endTime.setHours(21, 0, 0, 0);

    if (today.toDateString() === currentDate.toDateString()) {
      currentDate.setHours(
        currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
      );
      currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
    } else {
      currentDate.setHours(10);
      currentDate.setMinutes(0);
    }

    const timeSlots = [];

    while (currentDate < endTime) {
      let formattedTime = currentDate.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      let day = currentDate.getDate()
      let month = currentDate.getMonth()+1
      let year = currentDate.getFullYear()

      const slotDate = day + "-" + month + "-" + year
      const slotTime = formattedTime

      const isSlotAvailable = companionInfo.slots_booked[slotDate] && companionInfo.slots_booked[slotDate].includes(slotTime) ? false : true

      if(isSlotAvailable){
        //add slot ot array
      timeSlots.push({
        datetime: new Date(currentDate),
        time: formattedTime,
      });
      }

      currentDate.setMinutes(currentDate.getMinutes() + 30);
    }

    slots.push(timeSlots);
  }

  setComSlot(slots);
};

const bookCompanion = async () => {

  if (!token) {
    toast.warn('Signup to book a Companion')
    return navigate('/login')
  }

  if (!slotTime) {
    toast.error("Please select a time slot")
    return
  }

  try {

    const date = comSlot[slotIndex][0].datetime

    let day = date.getDate()
    let month = date.getMonth() + 1
    let year = date.getFullYear()
    const slotDate = day + "-" + month + "-" + year

    const { data } = await axios.post(
      backendUrl + '/api/user/book-companion',
      { companionId: providerId, slotDate, slotTime },
      { headers: { token } }
    )

    if (data.success) {
      toast.success(data.message)
      getCompanionData()
      navigate('/mybookings')
    } else {
      toast.error(data.message)
    }

  } catch (error) {
    console.log(error)
    toast.error(error.message)
  }
}
  useEffect(() => {
    fetchCompanionData()
  },[companionData, providerId])

  useEffect(() => {
    getAvailabeSlots()
  },[companionInfo])

  useEffect(() => {
    console.log(comSlot);    
  }, [comSlot])

  if (!companionInfo) return <div className='p-4'>Provider not found...</div>

  return (
    <div>
      {/* Companion Details */}
      <div className='flex flex-col sm:flex-row gap-5'>
        <div>
          <img className='w-full sm:max-w-72 rounded-lg lg:max-w-50 h-55 object-cover' src={companionInfo.image} alt="" />
        </div>
        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[20px] sm:mt-0'>
          <p className='flex  items-center gap-2 text-2xl font-medium text-gray-900'>{companionInfo.name}<RiVerifiedBadgeFill className='text-blue-600 w-5' /></p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{companionInfo.age}, {companionInfo.city}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{companionInfo.category}</button>
          </div>
          {/* companion description */}
          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About <GoInfo /></p>
            <p className='text-sm text-gray-500max-w-[700px] mt-1'>{companionInfo.about}</p>
          </div>
          <p className='text-gray-500 font-medium mt-4'>Booking charges: <span className='text-gray-600'>{currecnySymbol}{companionInfo.charges}</span></p>
        </div>
      </div>
      {/* booking slots */}
      <div className='sm:ml-72 lg:ml-52 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 w-full overflow-x-scroll mt-4 items-center'>
          {
            comSlot.map((item, index) => (
              <div onClick={() => setSlotIndex(index)} key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index? 'bg-[#6270cd] text-white' : 'border border-gray-200'}`}>
                <p>{item[0] && daysOfweek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            )) 
          }
        </div>
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {comSlot.length && comSlot[slotIndex].map((item, index) => (
            <p onClick={() => setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-[#6270cd] text-white' : 'border border-gray-300'}`} key={index}>
              {item.time.toLowerCase()}
            </p>
          ))}
        </div>
        <button onClick={() => {bookCompanion(); window.scrollTo(0,0)}} className='mt-5 bg-[#6270cd] cursor-pointer text-white px-14 py-3 rounded-full text-sm my-6'>Book me!</button>
      </div>

      {/* related provider user */}
      <RelatedProviderUser comId={providerId} category={companionInfo.category}/>
    </div>
  )
}

export default Bookings
