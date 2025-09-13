import React, { useContext, useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts'

const Product = () => {

  const {productId} = useParams()
  const {products, currency, addToCart} = useContext(ShopContext)
  const [productData, setProductData] = useState(false)
  const [size, setSize] = useState('')
  const [image, setImage] = useState('')

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null;
      }
    })
  }

  useEffect(()=>{
    fetchProductData()
  },[productId, products])

  return productData ? (
    <div className='border-t padding-t transition-opacity ease-in transition-500 opacity-100'>
      {/* Product Data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product Images*/}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row mt-2'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18%] w-full'>
            {
              productData.image.map((item, index) => (
                <img onClick={()=> setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto' alt="" />
          </div>
        </div>
        {/* ***********PRODUCT INFO *********/}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-3'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-3'>
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_dull_icon} alt="" />
            <p className='pl-2'>(190)</p>
          </div>
          <p className='text-3xl mt-5'>{currency}{productData.price}</p>
          <p className='text-gray-500 mt-5 w-full md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button onClick={()=>setSize(item)} className={`cursor-pointer border-0 px-4 py-2 bg-gray-300 ${size === item ? 'border-blue-500 border-2':''}`} key={index}>{item}</button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id, size)} className='bg-black text-white cursor-pointer py-2 px-4'>ADD TO CART</button>
          <hr className='mt-8 w-4/5'/>
          <div className='text-sm flex flex-col gap-1 mt-5 text-gray-400'>
            <p>100% Original Product</p>
            <p>Cash on Delivery</p>
            <p>Hassle free exchange or returns</p>
          </div>
        </div>
      </div>
      {/* ***********REVIEWS SECTION************* */}
      <div className='mt-20'>
        <div className='flex gap-1'>
            <b className='border text-sm py-2 px-5'>DESCRIPTION</b>
            <p className='border text-sm py-2 px-5'>REVIEWS (190)</p>
        </div>
        <div className='text-gray-400 border py-3 px-4 border-gray-300'>
          <p>
              An e-commerce website is an online platform that serves as a digital storefront for businesses to sell physical goods, 
              services, or digital products directly to customers over the internet, facilitating online browsing, ordering, 
              payment, and shipping processes in place of a traditional brick-and-mortar store. 
          </p>
        </div>
      </div>
      {/* DISPLAY SIMILAR PRODUCTS*/}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product