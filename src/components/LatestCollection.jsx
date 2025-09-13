import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const LatestCollection = () => {
    const [latestProducts, setLatestProducts] = useState([])
    const {products} = useContext(ShopContext)

    useEffect(() => {
        setLatestProducts(products.slice(0,10))
    }, [products])
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title Text1={'LATEST'} Text2={'COLLECTION'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                Check Out Our latest collection before they are gone. Hurry Shop Now
            </p>
        </div>
        {/* RENDERING PRODUCTS */}
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 gap-y-1'>
            {
                latestProducts.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
                ))
            }
        </div>
    </div>
  )
}

export default LatestCollection