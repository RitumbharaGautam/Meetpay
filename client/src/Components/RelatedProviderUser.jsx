import React, { use, useEffect, useState, useContext} from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'

const RelatedProviderUser = ({comId, category}) => {

    const {companionData} = useContext(AppContext)
    const navigate = useNavigate()
    const [relCom, setRelComs] = useState([])   

    useEffect(()=>{
      if(companionData.length>0 && category){
        const comData = companionData.filter((com) => com.category === category && com._id !== comId)
        setRelComs(comData)
      }
    }, [companionData, category, comId])
  return (
   <div className='flex flex-col items-center gap-4 my-10 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'>Top Companion to Book</h1>
      <p className='sm:w-1/2 text-center text-sm'>Simply browse through our extensive list of verified profiles to book.</p>
      <div className='flex flex-wrap justify-center gap-6 pt-7 gap-y-6 px-1 sm:px-0'>
        {relCom.slice(0,5).map((item, index)=>(
            <div onClick={() => {navigate(`/booking/${item._id}`); scrollTo(0,0)}} key={index} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
                <img className='w-40 h-45 object-cover' src={item.image} alt="" />
                <div className='p-4'>
                    <div className={`flex items-center gap-2 text-sm text-center ${item.available? 'text-green-500' : 'text-gray-500'} `}>
                        <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500' } rounded-full`}></p><p>{item.available ? 'Available' : 'Not Availlable'}</p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                    <p className='text-gray-600 text-sm'>{item.category}</p>
                </div>
            </div>
        ))}
      </div>
      <button onClick={()=>{navigate('/provideruser'); scrollTo(0, 0)}} className='bg-[#6270cd] text-white px-6 py-2 rounded-full md:block cursor-pointer  hover:scale-105 transition-all duration-300 mt-10'>more</button>
    </div>
  )
}
 
export default RelatedProviderUser

