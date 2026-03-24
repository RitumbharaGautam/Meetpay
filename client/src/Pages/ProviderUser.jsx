import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import { useEffect, useState, useContext } from "react";

const ProviderUser = () => {

const {category} = useParams();
const [filtercompanionData, setFiltercompanionData] = useState([]);
const [showFilter, setShowFilter] = useState(false)
const navigate = useNavigate();

const {companionData} = useContext(AppContext);

  const applyFilter = () =>{
    if(category){
      setFiltercompanionData(companionData.filter(item=>item.category === category))
    } else {
      setFiltercompanionData(companionData)
    }
  }

  useEffect(() => {
    applyFilter();
  }, [category, companionData])
  return (
    <div>
        <p className="text-gray-600">Browse through the category.</p>
      <div className="flex flex-col sm:flex-row items-start gap-x-10 mt-5">
        <button className={`py-1 px-3 mb-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-[#6270cd] text-white': ''}`} onClick={()=>setShowFilter(prev=> !prev)}>Filters</button>
        <div className={`flex-col text-sm text-gray-600 ${showFilter ? 'flex mb-3': 'hidden sm:flex'}`}>
          <p onClick={()=> category === 'Shopping'? navigate('/provideruser'): navigate('/provideruser/Shopping')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Shopping' ? 'bg-indigo-100 text-black' : ''}`}>Shopping</p>
          <p onClick={()=> category === 'Travel'? navigate('/provideruser'): navigate('/provideruser/Travel')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Travel' ? 'bg-indigo-100 text-black' : ''}`}>Travel</p>
          <p onClick={()=> category === 'Cafe Hopping'? navigate('/provideruser'): navigate('/provideruser/Cafe Hopping')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Cafe Hopping' ? 'bg-indigo-100 text-black' : ''}`}>Cafe Hopping</p>
          <p onClick={()=> category === 'Gaming'? navigate('/provideruser'): navigate('/provideruser/Gaming')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Gaming' ? 'bg-indigo-100 text-black' : ''}`}>Gaming</p>
          <p onClick={()=> category === 'Movie'? navigate('/provideruser'): navigate('/provideruser/Movie')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Movie' ? 'bg-indigo-100 text-black' : ''}`}>Movie</p>
          <p onClick={()=> category === 'Clubbing'? navigate('/provideruser'): navigate('/provideruser/Clubbing')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer my-1 ${category === 'Clubbing' ? 'bg-indigo-100 text-black' : ''}`}>Clubbing</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-6">
          {
            filtercompanionData.map((item, index)=>(
              <div onClick={() => navigate(`/booking/${item._id}`)} key={index} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
                <img className='w-40 h-45 object-cover' src={item.image} alt="" />
                <div className='p-4'>
                    <div className={`flex items-center gap-2 text-sm text-center ${item.available? 'text-green-500' : 'text-gray-500'} `}>
                        <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500' } rounded-full`}></p><p>{item.available ? 'Available' : 'Not Availlable'}</p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                    <p className='text-gray-600 text-sm'>{item.category}</p>
                </div>
            </div>
        ))
          }
        </div>
    </div>
    </div>
  )
}

export default ProviderUser
