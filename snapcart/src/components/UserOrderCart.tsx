'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, ChevronUp, CreditCard, MapPin, Package, Phone, Truck, TruckIcon, UserCheck } from 'lucide-react'
import Image from 'next/image'
import { getSocket } from '../lib/socket'
import { IUser } from '../models/user.model'
import { useRouter } from 'next/navigation'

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

function UserOrderCart({ order }: { order: IOrder }) {
  const [expanded, setExpended] = useState(false)
  const [status, setStatus] = useState(order.status)
  const router = useRouter()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "Out of delivery":
        return "bg-sky-50 text-sky-700 border-sky-200"
      case "delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  useEffect((): any => {
    const socket = getSocket()
    socket.on("order-status-update", (data) => {
      if (data.orderId.toString() == order._id!.toString()) {
        setStatus(data.status)
      }
    })
    return () => socket.off("order-status-update")
  }, [order._id])

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className='bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden'
    >
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 px-5 py-4 bg-gray-50/60'>
        <div>
          <h3 className='text-base font-extrabold text-gray-900'>
            Order <span className='text-green-700'>#{order?._id?.toString()?.slice(-6)}</span>
          </h3>
          <p className='text-xs text-gray-500 mt-0.5'>{new Date(order.createdAt!).toLocaleString()}</p>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          {status !== "delivered" && (
            <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
              order.ispaid
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}>
              {order.ispaid ? "Paid" : "Unpaid"}
            </span>
          )}
          <span className={`px-2.5 py-1 text-xs font-bold border rounded-full capitalize ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>
      </div>

      {status !== "delivered" && (
        <div className='p-5 space-y-4'>
          <div className='flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-600'>
            <div className='flex items-center gap-1.5 font-medium'>
              {order.paymentMethod === "cod" ? (
                <><Truck size={15} className='text-green-600' /> Cash on Delivery</>
              ) : (
                <><CreditCard size={15} className='text-green-600' /> Online Payment</>
              )}
            </div>
            <div className='flex items-center gap-1.5 min-w-0'>
              <MapPin size={15} className='text-green-600 shrink-0' />
              <span className='truncate'>{order.address.fullAddress}</span>
            </div>
          </div>

          {order.assignedDeliveryBoy && (
            <div className='space-y-2.5'>
              <div className='bg-green-50/70 border border-green-100 rounded-xl p-3.5 flex items-center justify-between gap-3'>
                <div className='flex items-center gap-3 text-sm'>
                  <div className='w-10 h-10 rounded-full bg-white border border-green-200 flex items-center justify-center shrink-0'>
                    <UserCheck className='text-green-700' size={19} />
                  </div>
                  <div>
                    <p className='font-bold text-gray-900'>{order.assignedDeliveryBoy.name}</p>
                    <p className='text-xs text-gray-600'>+91 {order.assignedDeliveryBoy.mobile}</p>
                  </div>
                </div>
                <a
                  href={`tel:${order.assignedDeliveryBoy.mobile}`}
                  className='inline-flex items-center gap-1.5 bg-green-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-green-700 transition shrink-0'
                >
                  <Phone size={13} /> Call
                </a>
              </div>

              <button
                type='button'
                className='w-full flex items-center justify-center gap-2 bg-gray-900 text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-green-700 transition cursor-pointer'
                onClick={() => router.push(`/user/track-order/${order._id?.toString()}`)}
              >
                <TruckIcon size={16} /> Track Your Order Live
              </button>
            </div>
          )}

          <div className='border-t border-gray-100 pt-3'>
            <button
              type='button'
              className='w-full flex justify-between items-center text-sm font-semibold text-gray-700 hover:text-green-700 transition cursor-pointer'
              onClick={() => setExpended(prev => !prev)}
            >
              <span className='flex items-center gap-2'>
                <Package size={16} className='text-green-600' />
                {expanded ? "Hide Order Items" : `View ${order.items.length} Items`}
              </span>
              {expanded ? <ChevronUp size={16} className='text-green-600' /> : <ChevronDown size={16} className='text-green-600' />}
            </button>

            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: expanded ? 1 : 0, height: expanded ? "auto" : 0 }}
              transition={{ duration: 0.25 }}
              className='overflow-hidden'
            >
              <div className='mt-3 space-y-2.5'>
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className='flex justify-between items-center bg-gray-50 rounded-xl px-3 py-2 border border-gray-100'
                  >
                    <div className='flex items-center gap-3'>
                      <Image src={item.image} alt={item.name} width={44} height={44} className='rounded-lg object-cover border border-gray-200 bg-white' />
                      <div>
                        <p className='text-sm font-semibold text-gray-800'>{item.name}</p>
                        <p className='text-xs text-gray-500'>{item.quantity}x {item.unit} • ₹{item.price}</p>
                      </div>
                    </div>
                    <p className='text-sm font-bold text-gray-900'>₹{Number(item.price) * item.quantity}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className='border-t border-gray-100 pt-3 flex justify-between items-center text-sm'>
            <span className='text-gray-500'>Delivery: <strong className='text-green-700 capitalize'>{status}</strong></span>
            <span className='font-extrabold text-gray-900'>Total: <span className='text-green-700'>₹{order.totalAmount}</span></span>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default UserOrderCart
