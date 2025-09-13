import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";

const PlaceOrder = () => {
  const { navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, deliveryFee, products } = useContext(ShopContext);
  const [method, setMethod] = useState("cod");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onEventhandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      
      let orderItems = []

      for(const items in cartItems){
        for(const size in cartItems[items]){
          if (cartItems[items][size] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if (itemInfo) {
              itemInfo.size = size
              itemInfo.quantity = cartItems[items][size]
              orderItems.push(itemInfo)
            }
          }
        }
      }
      
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + deliveryFee 
      }

      switch (method) {
        case "cod":
          const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers:{token}})
          if (response.data.success) {
            navigate('/orders')
            setCartItems({})
          } else{
            toast.error(response.data.message)
          }    
          break;
      
        default:
          break;
      }
      

    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* **********CONTACT INFORMATION******** */}
      <div className="flex flex-col gap-3 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title Text1={"Delivery"} Text2={"Information"} />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={onEventhandler}
            name="firstName"
            value={formData.firstName}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="First Name"
          />
          <input
            required
            onChange={onEventhandler}
            name="lastName"
            value={formData.lastName}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="Last Name"
          />
        </div>
        <input
          required
          onChange={onEventhandler}
          name="email"
          value={formData.email}
          className="border border-gray-200 rounded py-1.5 px-2 w-full"
          type="email"
          placeholder="Enter Your Email"
        />
        <input
          required
          onChange={onEventhandler}
          name="street"
          value={formData.street}
          className="border border-gray-200 rounded py-1.5 px-2 w-full"
          type="text"
          placeholder="Street"
        />
        <div className="flex gap-3">
          <input
            required
            onChange={onEventhandler}
            name="city"
            value={formData.city}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="City"
          />
          <input
            required
            onChange={onEventhandler}
            name="state"
            value={formData.state}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="State"
          />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={onEventhandler}
            name="zipcode"
            value={formData.zipcode}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="ZipCode"
          />
          <input
            required
            onChange={onEventhandler}
            name="country"
            value={formData.country}
            className="border border-gray-200 rounded py-1.5 px-2 w-full"
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          required
          onChange={onEventhandler}
          name="phone"
          value={formData.phone}
          className="border border-gray-200 rounded py-1.5 px-2 w-full"
          type="text"
          placeholder="Phone Number"
        />
      </div>
      {/* ORDER PAYMENT DETAILS*/}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title Text1={"PAYMENT"} Text2={"OPTIONS"} />
          <div className="flex gap-3 flex-col lg:flex-row">
            <div
              onClick={()=>toast.error("Payment Option Unavailable")}
              className="flex items-center gap-3 p-2 border rounded cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "stripe" ? "bg-green-600" : ""
                }`}
              ></p>
              <img
                className="h-4 mx-4 cursor-pointer"
                src={assets.stripe_logo}
                alt=""
              />
            </div>
            <div
              onClick={()=>toast.error("Payment Option Unavailable")}
              className="flex items-center gap-3 py-2 px-1 border rounded  cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "razor" ? "bg-green-600" : ""
                }`}
              ></p>
              <img className="h-4 mx-4" src={assets.razorpay_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 py-2 px-3 border rounded  cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "cod" ? "bg-green-600" : ""
                }`}
              ></p>
              <p>Cash On Delivery</p>
            </div>
          </div>
        </div>
        <div className="w-full text-end mt-3">
          <button type="submit"
            className="bg-black text-white py-2 px-3 cursor-pointer"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
