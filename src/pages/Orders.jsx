import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { useEffect } from 'react'
import axios from 'axios'


const Orders = () => {
  const {backendUrl, token ,currency} = useContext(ShopContext)
  const [orderData, setOrderData] = useState([])

  const getOrderData = async () => {
    try {
      
      if (!token) {
        return null
      }

      const response = await axios.post(backendUrl + '/api/order/userorders', {}, {headers:{token}})
      console.log(response);
      
      if (response.data.success) {
        let allOrders = []
        response.data.orders.map((order)=>{
          order.items.map(item => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date 
            allOrders.push(item)
          })
        })
        setOrderData(allOrders.reverse())
      }
      
      

    } catch (error) {
      
    }
  }

  useEffect(()=>{getOrderData()},[token])

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title Text1={'MY'} Text2={'ORDERS'}/>
      </div>
      <div>
        {
          orderData.map((item, index)=>(
            <div key={index} className='py-4 border-b text-gray-700 flex flex-col sm:flex-row justify-between gap-3'>
              <div className='flex items-start gap-6 text-sm'>
                <img src={item.image[0]} className='w-16 sm:w-20' alt="" />
                <div>
                  <p className='text-base font-medium'>{item.name}</p>
                  <div className='flex items-center gap-3 text-base mt-1'>
                    <p className='text-lg'>{currency} {item.price}</p>
                    <p>SIZE: {item.size}</p>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <p className='mt-1'>Date: <span className='text-gray-400'>{new Date(item.date).toDateString()}</span></p>
                  <p className='mt-1'>Payment: <span className='text-gray-400'>{item.paymentMethod}</span></p>
                </div>
              </div>
              <div className='md:w-1/2 flex justify-between'>
                  <div className='flex items-center gap-2'>
                    <p className='rounded-full bg-green-600 min-w-2 h-2'></p>
                    <p>{item.status}</p>
                  </div>
                  <button onClick={getOrderData} className='h-9 mt-6 border px-4 py-2 text-sm cursor-pointer rounded-sm'>Track Order</button>
              </div>
              
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders