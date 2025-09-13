import React from 'react'
import {assets} from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-2'>
        <div>
            <img src={assets.exchange_icon} className='m-auto w-12 mb-5' alt="" />
            <p className='font-semibold'>Exchange</p>
            <p className='text-gray-400'>We Offer Hassle Free Exchange Policy</p>
        </div>
        <div>
            <img src={assets.quality_icon} className='m-auto w-12 mb-5' alt="" />
            <p className='font-semibold'>7 Days Free Returns</p>
            <p className='text-gray-400'>We Offer Hassle Free 7 Days return Policy</p>
        </div>
        <div>
            <img src={assets.support_img} className='m-auto w-12 mb-5' alt="" />
            <p className='font-semibold'>Best Customer Service</p>
            <p className='text-gray-400'>We provide 24/7 Customer Support</p>
        </div>
    </div>
  )
}

export default OurPolicy