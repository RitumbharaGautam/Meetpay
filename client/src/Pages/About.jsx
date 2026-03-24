import React from 'react'
import { assets } from '../assets/assets'


const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
         </div>  
        <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[450px]' src={assets.Aboutimage} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
            <p>Welcome, to Meetpay, Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas nemo quo itaque vero consequatur, reiciendis sunt ipsa incidunt quod repudiandae et ex doloribus. Suscipit, ipsa! Vitae iure obcaecati qui error!</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est tenetur fuga iure voluptas in saepe placeat ea eum, architecto ut suscipit. Nisi, voluptate in. Dolores quos, corporis id labore, nulla tempore ipsa nesciunt numquam suscipit ullam facilis provident aut! Numquam reprehenderit qui consectetur quidem dolor necessitatibus mollitia nam omnis voluptas.</p>
            <b className='text-gray-800'>Our Vision</b>
            <p>Our vision is to create a platform where people can meet and connect with like-minded individuals for shared experiences and activities.</p>
          </div>
      </div>
      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>
      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#6270cd] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Efficiency:</b>
          <p>Our platform is designed to be fast and efficient, allowing users to quickly find and connect with others.</p>
        </div >
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#6270cd] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Reliability:</b>
          <p>We ensure a stable and reliable experience for all users, with robust systems that support seamless interactions.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-[#6270cd] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Community:</b>
          <p>We foster a strong sense of community by connecting people with shared interests and values.</p>
        </div>
      </div>
    </div>
  )
}

export default About
