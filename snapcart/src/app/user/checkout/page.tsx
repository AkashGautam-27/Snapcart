'use client'
import React, { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, Building, CreditCard, CreditCardIcon, Home, Loader2, LocateFixed, MapPin, Navigation2, Phone, Search, ShieldCheck, TruckIcon, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/src/redux/store'
import axios from 'axios'
import dynamic from 'next/dynamic'

const CheckoutMap = dynamic(() => import("@/src/components/CheckoutMap"), { ssr: false })

function CheckOut() {
  const router = useRouter()
  const { userData } = useSelector((state: RootState) => state.user)
  const { subTotal, deliveryFee, finalTotal, cartData } = useSelector((state: RootState) => state.cart)
  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    city: "",
    state: "",
    pincode: "",
    fullAddress: ""
  })

  useEffect(() => {
    if (userData) {
      setAddress({
        fullName: userData?.name || "",
        mobile: userData?.mobile || "",
        city: "",
        state: "",
        pincode: "",
        fullAddress: ""
      })
    }
  }, [userData])

  const [searchLoading, setSearchLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod")
  const [position, setPosition] = useState<[number, number] | null>(null)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords
        setPosition([latitude, longitude])
      }, (err) => { console.log('location error', err) }, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
    }
  }, [])

  const handleSearchQuery = async () => {
    setSearchLoading(true)
    const { OpenStreetMapProvider } = await import("leaflet-geosearch")
    const provider = new OpenStreetMapProvider()
    const results = await provider.search({ query: searchQuery })
    if (results && results.length > 0) {
      setSearchLoading(false)
      setPosition([results[0].y, results[0].x])
    } else {
      setSearchLoading(false)
    }
  }

  useEffect(() => {
    const fetchAddress = async () => {
      if (!position) return
      try {
        const result = await axios.get(
          `https://nominatim.openstreetmap.org/reverse?lat=${position[0]}&lon=${position[1]}&format=json`
        )
        const addr = result.data.address
        setAddress(prev => ({
          ...prev,
          city: addr.city || addr.town || addr.village || addr.city_district || addr.residential || "",
          fullAddress: result.data.display_name || "",
          state: addr.state || "",
          pincode: addr.postcode || "",
          latitude: position[0],
          longitude: position[1],
        }))
      } catch (error) {
        console.log(error)
      }
    }
    fetchAddress()
  }, [position])

  const handleCod = async () => {
    if (!position) return null
    try {
      await axios.post("/api/user/order", {
        userId: userData?._id,
        items: cartData.map(item => ({
          grocery: item._id,
          name: item.name,
          price: item.price,
          unit: item.unit,
          image: item.image,
          quantity: item.quantity
        })),
        totalAmount: finalTotal,
        address: {
          fullName: address.fullName,
          mobile: address.mobile,
          city: address.city,
          state: address.state,
          fullAddress: address.fullAddress,
          pincode: address.pincode,
          latitude: position[0],
          longitude: position[1]
        },
        paymentMethod: "cod"
      })
      router.push("/user/order-success")
    } catch (error: any) {
      console.error(error.response?.data)
    }
  }

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords
        setPosition([latitude, longitude])
      }, (err) => { console.log('location error', err) }, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
    }
  }

  const inputClass = 'pl-10 w-full border border-gray-200 rounded-xl p-3 text-sm bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition'

  return (
    <div className='min-h-screen bg-[#f8fafc] pb-16'>
      <div className='bg-white border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center gap-3'>
          <button
            type='button'
            onClick={() => router.push("/user/cart")}
            className='w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition cursor-pointer'
            aria-label='Back to cart'
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className='text-base sm:text-lg font-extrabold text-gray-900 leading-tight'>Checkout</h1>
            <p className='text-xs text-gray-500'>Confirm delivery address & payment method</p>
          </div>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 md:px-6 mt-8 grid lg:grid-cols-5 gap-6'>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className='lg:col-span-3 bg-white rounded-2xl shadow-xs p-5 sm:p-6 border border-gray-100'
        >
          <h2 className='text-base font-extrabold text-gray-900 mb-4 flex items-center gap-2'>
            <MapPin className='w-5 h-5 text-green-600' /> Delivery Address
          </h2>
          <div className='space-y-3.5'>
            <div className='grid sm:grid-cols-2 gap-3.5'>
              <div className='relative'>
                <User className='absolute left-3 top-3.5 text-green-600' size={17} />
                <input
                  type="text"
                  placeholder='Full Name'
                  value={address.fullName || userData?.name || ""}
                  onChange={(e) => setAddress(prev => ({ ...prev, fullName: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div className='relative'>
                <Phone className='absolute left-3 top-3.5 text-green-600' size={17} />
                <input
                  type="tel"
                  placeholder='Mobile number'
                  value={address.mobile || userData?.mobile || ""}
                  onChange={(e) => setAddress(prev => ({ ...prev, mobile: e.target.value }))}
                  className={inputClass}
                  maxLength={10}
                />
              </div>
            </div>

            <div className='relative'>
              <Home className='absolute left-3 top-3.5 text-green-600' size={17} />
              <input
                type="text"
                placeholder='Full Address'
                value={address.fullAddress}
                onChange={(e) => setAddress(prev => ({ ...prev, fullAddress: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3.5'>
              <div className='relative'>
                <Building className='absolute left-3 top-3.5 text-green-600' size={17} />
                <input
                  type="text"
                  placeholder='City'
                  value={address.city}
                  onChange={(e) => setAddress(prev => ({ ...prev, city: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div className='relative'>
                <Navigation2 className='absolute left-3 top-3.5 text-green-600' size={17} />
                <input
                  type="text"
                  placeholder='State'
                  value={address.state}
                  onChange={(e) => setAddress(prev => ({ ...prev, state: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div className='relative'>
                <Search className='absolute left-3 top-3.5 text-green-600' size={17} />
                <input
                  type="tel"
                  placeholder='Pin Code'
                  value={address.pincode}
                  onChange={(e) => setAddress(prev => ({ ...prev, pincode: e.target.value }))}
                  className={inputClass}
                  maxLength={6}
                />
              </div>
            </div>

            <div className='flex gap-2 pt-1'>
              <input
                type="text"
                placeholder='Search city or area on map...'
                className='flex-1 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type='button'
                className='bg-green-600 text-white px-5 rounded-xl hover:bg-green-700 transition font-semibold text-sm cursor-pointer'
                onClick={handleSearchQuery}
              >
                {searchLoading ? <Loader2 size={16} className='animate-spin' /> : "Search"}
              </button>
            </div>

            <div className='relative mt-4 h-72 sm:h-80 rounded-2xl overflow-hidden border border-gray-200 shadow-inner'>
              {position && <CheckoutMap position={position} setPosition={setPosition} />}
              <motion.button
                whileTap={{ scale: 0.9 }}
                type='button'
                aria-label='Use current location'
                className='absolute bottom-4 right-4 bg-green-600 text-white shadow-lg rounded-full p-3 hover:bg-green-700 transition flex items-center justify-center z-[999] cursor-pointer'
                onClick={handleCurrentLocation}
              >
                <LocateFixed size={20} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className='lg:col-span-2 bg-white rounded-2xl shadow-xs p-5 sm:p-6 border border-gray-100 h-fit sticky top-24'
        >
          <h2 className='text-base font-extrabold text-gray-900 mb-4 flex items-center gap-2'>
            <CreditCard className='text-green-600 w-5 h-5' /> Payment Method
          </h2>
          <div className='space-y-3 mb-6'>
            <button
              type='button'
              className={`flex items-center gap-3 w-full border rounded-xl p-3.5 transition-all cursor-pointer ${
                paymentMethod === "online"
                  ? "border-green-600 bg-green-50/70 ring-1 ring-green-600"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
              onClick={() => setPaymentMethod("online")}
            >
              <CreditCardIcon className='text-green-600 w-5 h-5' />
              <div className='text-left'>
                <p className='text-sm font-bold text-gray-900'>Pay Online</p>
                <p className='text-xs text-gray-500'>UPI, Card, Net Banking</p>
              </div>
            </button>
            <button
              type='button'
              className={`flex items-center gap-3 w-full border rounded-xl p-3.5 transition-all cursor-pointer ${
                paymentMethod === "cod"
                  ? "border-green-600 bg-green-50/70 ring-1 ring-green-600"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
              onClick={() => setPaymentMethod("cod")}
            >
              <TruckIcon className='text-green-600 w-5 h-5' />
              <div className='text-left'>
                <p className='text-sm font-bold text-gray-900'>Cash on Delivery</p>
                <p className='text-xs text-gray-500'>Pay at your doorstep</p>
              </div>
            </button>
          </div>

          <div className='border-t border-dashed border-gray-200 pt-4 text-sm space-y-2.5'>
            <div className='flex justify-between text-gray-600'>
              <span>Subtotal</span>
              <span className='font-semibold text-gray-900'>₹{subTotal}</span>
            </div>
            <div className='flex justify-between text-gray-600'>
              <span>Delivery Fee</span>
              <span className='font-semibold text-green-700'>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className='flex justify-between font-extrabold text-base border-t border-gray-100 pt-3 text-gray-900'>
              <span>Grand Total</span>
              <span className='text-green-700'>₹{finalTotal}</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type='button'
            className='w-full mt-6 bg-green-600 text-white py-3.5 rounded-xl hover:bg-green-700 transition font-bold text-sm shadow-sm shadow-green-600/20 cursor-pointer'
            onClick={() => {
              if (paymentMethod === "cod") {
                handleCod()
              }
            }}
          >
            {paymentMethod === "cod" ? `Place Order • ₹${finalTotal}` : `Pay & Place Order • ₹${finalTotal}`}
          </motion.button>

          <p className='mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500'>
            <ShieldCheck className='w-4 h-4 text-green-600' /> Verified 4-digit OTP on delivery
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default CheckOut
