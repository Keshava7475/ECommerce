import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'

const BestSeller = () => {
    const [bestSeller, setBestSeller] = useState([])
    const {products} = useContext(ShopContext)

    useEffect(() => {
        const bestProducts = products.filter((item) => (!item.bestseller))
        setBestSeller(bestProducts.slice(0,5))
    }, [products])

  return (
    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title Text1={'BEST'} Text2={'SELLERS'}/>
            <p className='w-3/4 m-auto text-xs sm:text-md lg:text-base text-gray-600'>
                These are some of Our Best Sellers, But the other ones are not less than these...
            </p>
        </div>
        {/* RENDERING BEST SELLER PRODUCTS */}
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 gap-y-1'>
            {
                bestSeller.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
                ))
            }
        </div>
    </div>
  )
}

export default BestSeller