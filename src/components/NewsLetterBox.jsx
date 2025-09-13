import React from 'react'

const NewsLetterBox = () => {
    const onSubmitHandler = event => {
        event.preventDefault()
    }
  return (
    <div className='text-center mt-3'>
        <p className='text-2xl font-medium text-gray-500'>Subscribe and Get 20% OFF</p>
        <p className='text-gray-400 mt-4'>
            Subscribe to Us Now and Get Amazing Discounts on all the products.
        </p>
        <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={onSubmitHandler}>
            <input className='w-full sm:flex-1 outline-none border-none' type="email" placeholder='Enter Your Email' required />
            <button className='bg-black text-white text-xs border-none px-7 py-5'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsLetterBox