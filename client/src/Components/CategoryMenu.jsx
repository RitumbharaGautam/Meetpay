import {categoriesData} from '../assets/assets'
import {Link} from 'react-router-dom'

const CategoryMenu = () => {
  return (
    <div className='flex flex-col items-center gap-4 py-16 text-gray-800' id='category'>
      <h1 className='text-3xl font-medium'>Find by Category</h1>
      <p className='sm:w-1/2 text-center text-sm'>Browse verified profiles by activity and find the perfect match based on what you want to do today.</p>
      <div className='flex sm:justify-center gap-5 pt-5 w-full overflow-scroll'>
        {categoriesData.map((item, index) => (
          <Link onClick={()=>scrollTo(0,0)} className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500' key={index} to={`/provideruser/${item.category}`}>
            <img className='w-25 object-cover rounded-full sm:w-25 sm:h-25 mb-2' src={item.image} alt="" />
            <p className='text-sm font-semibold'>{item.category}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default CategoryMenu
