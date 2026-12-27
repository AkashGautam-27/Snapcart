'use client'
import axios from 'axios'
import { ArrowLeft, Loader2, PackageSearch } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import UserOrderCart from '@/src/components/UserOrderCart'
import { IUser } from '@/src/models/user.model'
import { getSocket } from '@/src/lib/socket'

interface IOrder {
  _id?: string
  user: string
  items: [
    {
      grocery: string,
      name: string,
      price: string,
      unit: string,
      image: string,
      quantity: number
    }
  ],
  ispaid: boolean,
  totalAmount: number,
  paymentMethod: "cod" | "online"
  address: {
    fullName: string,
    city: string,
    state: string,
    pincode: string,
    fullAddress: string,
    mobile: string,
    latitude: number,
    longitude: number
  }
  assignment?: string,
  assignedDeliveryBoy?: IUser
  status: "pending" | "Out of delivery" | "delivered",
  createdAt?: Date
  updatedAt?: Date
}

function MyOrders() {
  const router = useRouter()
  const [orders, setOrders] = useState<IOrder[]>()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getMyOrders = async () => {
      try {
        const result = await axios.get("/api/user/my-orders")
        setOrders(result.data)
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    }
    getMyOrders()
  }, [])

  useEffect(() => {
    const socket = getSocket()
    socket.on("order-assigned", ({ orderId, assignedDeliveryBoy }) => {
      setOrders((prev) => prev?.map((o) => (
        o._id == orderId ? { ...o, assignedDeliveryBoy } : o
      )))
    })
    return () => { socket.off("order-assigned") }
  }, [])

  if (loading) {
    return (
      <div className='min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center gap-3 text-gray-600'>
        <Loader2 className='w-7 h-7 animate-spin text-green-600' />
        <p className='text-sm font-medium'>Loading your orders...</p>
      </div>
    )
  }

  return (
    <div className='bg-[#f8fafc] min-h-screen w-full pb-14'>
      <div className='sticky top-0 left-0 w-full backdrop-blur-md bg-white/95 border-b border-gray-200 z-40'>
        <div className='max-w-3xl mx-auto flex items-center gap-3 px-4 h-16'>
          <button
            type='button'
            className='w-9 h-9 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-green-50 hover:border-green-200 active:scale-95 transition cursor-pointer'
            onClick={() => router.push("/")}
            aria-label='Back to home'
          >
            <ArrowLeft className='text-gray-700' size={18} />
          </button>
          <div>
            <h1 className='text-base sm:text-lg font-extrabold text-gray-900 leading-tight'>My Orders</h1>
            <p className='text-xs text-gray-500'>{orders?.length || 0} total orders</p>
          </div>
        </div>
      </div>

      <div className='max-w-3xl mx-auto px-4 pt-6'>
        {orders?.length === 0 ? (
          <div className='bg-white rounded-3xl border border-gray-100 py-20 px-6 flex flex-col items-center text-center shadow-xs'>
            <div className='w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-4'>
              <PackageSearch size={32} className='text-green-600' />
            </div>
            <h2 className='text-lg font-bold text-gray-900'>No Orders Found</h2>
            <p className='text-gray-500 text-sm mt-1 mb-6'>Start shopping to view your orders here.</p>
            <button
              type='button'
              onClick={() => router.push("/")}
              className='px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-sm transition cursor-pointer'
            >
              Shop Now
            </button>
          </div>
        ) : (
          <div className='space-y-5'>
            {orders?.map((order, index) => (
              <motion.div
                key={order._id || index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <UserOrderCart order={order} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyOrders
