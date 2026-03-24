import { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

const CompanionLists = () => {
  const {companions, aToken, getAllCompanions, changeAvailability} = useContext(AdminContext)

  useEffect(()=> {
    if(aToken){
      getAllCompanions()
    }
  }, [aToken])

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-lg font-medium'>All Companions</h1>
      <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
        {
          companions.map((item, index)=>(
            <div key={index} className='border border-indigo-200 rounded-xl max-w-45 overflow-hidden cursor-pointer hover:border-indigo-500'>
              <div className='w-full aspect-[4/5] overflow-hidden'><img src={item.image} alt="" className='w-full h-full object-cover'/></div>
              <div className='p-4'>
                <p className='text-neutral-800 text-lg font-medium'>{item.name}</p>
                <p className='text-zinc-600 text-sm'>{item.category}</p>
                <div className='mt-2 flex items-center gap-1 text-sm'>
                  <input className='w-4 h-4 accent-green-600 cursor-pointer' onChange={()=>changeAvailability(item._id)} type="checkbox" checked={item.available} />
                  <p>Available</p>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default CompanionLists
