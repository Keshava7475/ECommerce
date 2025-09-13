import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const RelatedProducts = (category, subCategory) => {
    const {products} = useContext(ShopContext)
    const [related, setRelated] = useState([])

    const fetchRelated = () => {
        if (products.length > 0) {
            let productsCopy = products.slice()
            
            productsCopy = productsCopy.filter((item) => category === item.category);
            productsCopy = productsCopy.filter((item) => subCategory === item.subCategory);
            
            setRelated(productsCopy.slice(0,5))
            console.log(productsCopy)   
        }
    }

    useEffect(()=>{
        fetchRelated()
    },[products])

  return (
    <div className='mt-20'>
        <div className='flex justify-center text-2xl items-center font-medium'>
            <Title Text1={'SIMILAR'} Text2={'PRODUCTS'}/>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-2'>
            {related.map((item, index) => (
                <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
            ))}
        </div>
    </div>
  )
}

export default RelatedProducts