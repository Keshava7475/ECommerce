import React from 'react'
import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title Text1={'ABOUT'} Text2={'US'}/>
      </div>
      <div className='my-16 flex flex-col md:flex-row gap-16'>
        <img className='w-full sm:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 w-2/4 text-gray-700'>
          <p>Welcome to FOREVER – your ultimate destination for seamless online shopping!</p>
          <p>
            At FOREVER, we believe shopping should be simple, enjoyable, and tailored to your lifestyle. Founded with a passion for quality and convenience, our mission is to bring you a carefully curated selection of products from trusted brands across fashion, electronics, home essentials, beauty, and more — all in one place.
          </p>
          <p>
            What sets us apart is our commitment to customer satisfaction, fast shipping, and secure shopping experiences. Whether you're upgrading your wardrobe, looking for the latest tech gadgets, or finding the perfect gift, ShopNexus makes it easy to discover and shop what you love — anytime, anywhere.
          </p>
 
          <b className='text-gray-800'>Our Mission</b>
          <p>We strive to connect people with products they love by offering a seamless digital shopping experience built on trust, quality, and convenience. Whether it’s through carefully curated collections, reliable delivery, or responsive customer service, we’re here to make every interaction count.</p>
        </div>
      </div>
      <div className='mt-25'>
        <NewsLetterBox />
      </div>
      
    </div>
  )
}

export default About