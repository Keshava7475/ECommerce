import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm sm:flex-row justify-around'>
            <div>
                <img src={assets.logo} className='mb-5 w-30' alt="" />
                <p className='w-full sm:w-2/3 text-gray-500'>
                    FOREVER is a brand which offers various collection of clothing, accescories for everyone.
                    Please do explore our full range of collection anytime and anywhere.
                    Don't Forget to subscribe to us so that you get amazing discounts everytime you shop.
                </p>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-500'>
                    <li>HOME</li>
                    <li>ABOUT US</li>
                    <li>DELIVERY</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>CONTACT US</p>
                <ul className='flex flex-col gap-1 text-gray-500'>
                    <li>9999888877</li>
                    <li>forever@cso.com</li>
                </ul>
            </div>
        </div>
        <div>
            <hr />
            <p className='text-center text-gray-400 mb-5 mt-3'>CopyRight@Forever.2024. All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer