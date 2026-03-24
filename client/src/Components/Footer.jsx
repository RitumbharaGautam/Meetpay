import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-10 text-sm'>
        <div>
            <img className='mb-3 w-40' src={assets.MeetPay} alt="" />
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et itaque, saepe earum ratione nulla iste delectus tempore.</p>
        </div>
        <div>
            <p className='text-lg font-medium md-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div>
            <p className='text-lg font-medium md-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91-9876543210</li>
                <li>ritumbhara2001@gmail.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-6 text-sm text-center'>Copyright © 2026 MeetPay. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
