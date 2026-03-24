import { useContext, useState } from 'react'
import {assets} from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'
const AddCompanion = () => {

  const [compImg, setCompImg] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [category, setCategory] = useState('shopping')
  const [charges, setCharges] = useState('')
  const [age, setAge] = useState('')
  const [city, setCity] = useState('')
  const [about, setAbout] = useState('')

  const {backendUrl, aToken} = useContext(AdminContext)

  const onSubmitHandler = async(event) =>{
    event.preventDefault()
    try{
      if(!compImg){
        return toast.error('Image not selected')
      }

      const formData = new FormData()

      formData.append('image',compImg)
      formData.append('name',name)
      formData.append('email',email)
      formData.append('password',password)
      formData.append('category',category)
      formData.append('charges',Number(charges))
      formData.append('age',Number(age))
      formData.append('city',city)
      formData.append('about',about)

      //console log
      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`);       
      })

      const {data} = await axios.post(backendUrl + '/api/admin/add-companion', formData, {headers: {aToken}})
      
      
      if(data.success) {
        toast.success(data.message)
        setCompImg(false)
        setName('')
        setEmail('')
        setPassword('')
        setAbout('')
        setAge('')
        setCity('')
        setCharges('')
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error);
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>

      <p className='mb-3 text-lg font-medium'>Add Companion</p>

      <div className='bg-white px-8 py-8 border border-gray-400 rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
        <div className='flex items-center gap-4 mb-8 text-gray-500'>
          <label htmlFor="com-img">
            <img src={compImg ? URL.createObjectURL(compImg) : assets.upload_area} alt="" className='w-25 bg-gray-200 rounded-full cursor-pointer h-25 object-cover'/>
          </label>
          <input onChange={(e) => setCompImg(e.target.files[0])} type="file" id="com-img" hidden/>
          <p>Upload Companion <br />picture</p>
        </div>
        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Name</p>
              <input onChange={(e) =>setName(e.target.value)} value={name} className='border rounded border-gray-400 px-3 py-2' type="text" placeholder='Name' required/>
            </div>
             <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Email</p>
              <input onChange={(e) =>setEmail(e.target.value)} value={email} className='border rounded border-gray-400 px-3 py-2' type="email" placeholder='Email' required/>
            </div>
             <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Password</p>
              <input onChange={(e) =>setPassword(e.target.value)} value={password} className='border rounded border-gray-400 px-3 py-2' type="password" placeholder='Password' required/>
            </div>
            <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Category</p>
              <select onChange={(e) =>setCategory(e.target.value)} value={category} className='border rounded border-gray-400 px-3 py-2' name="" id="" required>
                <option value="shopping">Shopping</option>
                <option value="travel">Travel</option>
                <option value="cafehopping">Cafe Hopping</option>
                <option value="gaming">Gaming</option>
                <option value="movie">Movie</option>
                <option value="clubbing">Clubbing</option>
              </select>
            </div>
            <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Charges</p>
              <input onChange={(e) =>setCharges(e.target.value)} value={charges} className='border rounded border-gray-400 px-3 py-2' type="number" placeholder='Charges' required/>
            </div>
          </div>
          
          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            <div className='flex-1 flex-col flex gap-1'>
              <p>Companion Age</p>
              <input onChange={(e) =>setAge(e.target.value)} value={age} className='border rounded border-gray-400 px-3 py-2' type="number" placeholder='Age' required/>
            </div>
            <div className='flex-1 flex-col flex gap-1'>
              <p>Companion City</p>
              <input onChange={(e) =>setCity(e.target.value)} value={city} className='border rounded border-gray-400 px-3 py-2' type="text" placeholder='City' required/>
            </div>
          </div>
          
        </div>
        <div className='flex-1 flex-col flex gap-1 text-gray-600'>
              <p className='mt-4 mb-2'>Companion Description</p>
              <textarea onChange={(e) =>setAbout(e.target.value)} value={about} className='border rounded border-gray-400 px-4 pt-2 rounded w-full' placeholder='write about companion' required rows={5}/>
            </div>
        <button type='submit' className='bg-[#6270cd] px-10 py-3 mt-4 text-white rounded-full cursor-pointer  hover:scale-105 transition-all duration-300'>Add companion</button>
      </div>
    </form>
  )
}

export default AddCompanion
