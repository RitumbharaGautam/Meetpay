import React, { useContext, useEffect, useState } from 'react'
import { CompanionContext } from '../../context/CompanionContext'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const CompanionProfile = () => {

  const {cToken, profileData, setProfileData, getProfileData, backendUrl} = useContext(CompanionContext)
  const {currency} = useContext(AppContext)
  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async() => {
    try{

      const updateData = {
        city: profileData.city,
        charges: profileData.charges,
        available: profileData.available
      }

      const {data} = await axios.post(backendUrl +'/api/companion/update-profile', updateData, {headers: {cToken}})

      if(data.success){
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      } else{
        toast.error(data.message)
      }

    } catch(error){

      toast.error(error.message)
      console.log(error)

    }
  }

  useEffect(() => {
    if(cToken){
      getProfileData()
    }
  }, [cToken])

  return profileData &&(
    <div>

      <div className='flex flex-col gap-4 m-5'>
        <div>
          <img className='w-full sm:max-w-50 rounded-lg ' src={profileData.image} alt="" />
        </div>

        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white'>
          {/* companion info: name, catogory, age... */}

          <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>{profileData.name}</p>
          <div className='flex items-center gap-2 mt-1 text-gray-600'>
            <p>{profileData.age}, {isEdit? <input type="text" onChange={(e)=>setProfileData(prev=> ({...prev, city: e.target.value}))} value={profileData.city}/> : profileData.city}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{profileData.category}</button>
          </div>

          {/*---- companion about ----*/}
          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-natural-800 mt-3'>About:</p>
            <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{profileData.about}</p>
          </div>

          <p className='text-gray-600 font-medium mt-4'>
            Booking charges: <span className='text-gray-800'>{currency} {isEdit ? <input type="number" onChange={(e) => setProfileData(prev => ({...prev, charges: e.target.value}))} value={profileData.charges}/> : profileData.charges}</span>
          </p> 

          <div className='flex gap-1 pt-2'>
            <input className='w-3.5 accent-green-600 cursor-pointer' onChange={() => isEdit && setProfileData(prev => ({...prev, available: !prev.available}))} checked={profileData.available} type="checkbox" name="" id="" />
            <label htmlFor="">Available</label>
          </div>

          {
            isEdit ?
          <button onClick={updateProfile} className='px-4 py-1 border border-[#6270cd] text-sm rounded-full mt-5 cursor-pointer hover:bg-[#6270cd] transition-all duration-300 hover:text-white'>Save</button>
          : <button onClick={() => setIsEdit(true)} className='px-4 py-1 border border-[#6270cd] text-sm rounded-full mt-5 cursor-pointer hover:bg-[#6270cd] transition-all duration-300 hover:text-white'>Edit</button>
          }

        </div>
      </div>
      
    </div>
  )
}

export default CompanionProfile
