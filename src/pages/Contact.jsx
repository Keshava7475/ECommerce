import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title Text1={'CONTACT'} Text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
              <img className='w-full sm:max-w-[450px]' src={assets.contact_img} alt="" />
              <div className='flex flex-col justify-center items-start gap-6'>
                <p className='font-semibold text-xl'>Our Store</p>
                <p className='text-gray-600'>SomeWhere on Earth</p>
                <p className='text-gray-600'>Phone: 999999999 <br /> admin@forever.com</p>
               
              </div>
            </div>
            <NewsLetterBox />
    </div>
  )
}

export default Contact