'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, ChevronUp, CreditCard, MapPin, Package, Phone, Truck, User, UserCheck } from 'lucide-react'
import Image from 'next/image'
import axios from 'axios'
import { IUser } from '../models/user.model'
import { getSocket } from '../lib/socket'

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

function AdminOrderCard({ order }: { order: IOrder }) {
  const [expanded, setExpended] = useState(false)
  const [status, setStatus] = useState<string>("pending")
  const statusOptions = ["pending", "Out of delivery"]

  const updateStatus = async (orderId: string, status: string) => {
    try {
      await axios.post(`/api/admin/update-order-status/${orderId}`, { status })
      setStatus(status)
    } catch (error: any) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    setStatus(order.status)
  }, [order])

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
      key={order._id?.toString()}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className='bg-white shadow-xs hover:shadow-md border border-gray-100 rounded-2xl p-5 sm:p-6 transition-all'
    >
      <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-4'>
        <div className='space-y-3 flex-1 min-w-0'>
          <div className='flex flex-wrap items-center gap-2.5'>
            <p className='text-base sm:text-lg flex items-center font-extrabold gap-2 text-gray-900'>
              <Package size={18} className='text-green-600' />
              Order #{order._id?.toString().slice(-6)}
            </p>
            {status !== "delivered" && (
              <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                order.ispaid
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}>
                {order.ispaid ? "Paid" : "Unpaid"}
              </span>
            )}
          </div>

          <p className='text-gray-400 text-xs font-medium'>
            {new Date(order.createdAt!).toLocaleString()}
          </p>

          <div className='grid sm:grid-cols-2 gap-2 text-gray-700 text-sm bg-gray-50/80 border border-gray-100 rounded-xl p-3.5'>
            <p className='flex items-center font-semibold gap-2'>
              <User size={15} className='text-green-600 shrink-0' />
              <span className='truncate'>{order.address.fullName}</span>
            </p>
            <p className='flex items-center font-semibold gap-2'>
              <Phone size={15} className='text-green-600 shrink-0' />
              <span>{order.address.mobile}</span>
            </p>
            <p className='flex items-start font-medium gap-2 sm:col-span-2 text-gray-600 text-xs sm:text-sm'>
              <MapPin size={15} className='text-green-600 shrink-0 mt-0.5' />
              <span>{order.address.fullAddress}</span>
            </p>
            <p className='flex items-center font-medium gap-2 sm:col-span-2 text-xs sm:text-sm'>
              <CreditCard size={15} className='text-green-600 shrink-0' />
              <span>{order.paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment"}</span>
            </p>
          </div>

          {order.assignedDeliveryBoy && (
            <div className='bg-green-50/70 border border-green-100 rounded-xl p-3.5 flex items-center justify-between gap-3'>
              <div className='flex items-center gap-3 text-sm'>
                <div className='w-9 h-9 rounded-full bg-white border border-green-200 flex items-center justify-center shrink-0'>
                  <UserCheck className='text-green-700' size={18} />
                </div>
                <div>
                  <p className='font-bold text-gray-900'>Assigned to: {order.assignedDeliveryBoy.name}</p>
                  <p className='text-xs text-gray-600'>+91 {order.assignedDeliveryBoy.mobile}</p>
                </div>
              </div>
              <a
                href={`tel:${order.assignedDeliveryBoy.mobile}`}
                className='bg-green-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-green-700 transition shrink-0'
              >
                Call
              </a>
            </div>
          )}
        </div>

        <div className='flex flex-row md:flex-col items-center md:items-end justify-between gap-2 shrink-0'>
          <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize border ${
            status === "delivered"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : status === "pending"
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-sky-50 text-sky-700 border-sky-200"
          }`}>
            {status}
          </span>
          {status !== "delivered" && (
            <select
              className='border border-gray-200 bg-white rounded-xl px-3 py-2 text-xs font-semibold shadow-xs hover:border-green-400 transition focus:ring-2 focus:ring-green-500/30 outline-none cursor-pointer'
              value={status}
              onChange={(e) => updateStatus(order._id?.toString()!, e.target.value)}
            >
              {statusOptions.map(st => (
                <option key={st} value={st}>{st.toUpperCase()}</option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className='border-t border-gray-100 pt-3 mt-4'>
        <button
          type='button'
          className='w-full flex justify-between items-center text-sm font-semibold text-gray-700 hover:text-green-700 transition cursor-pointer'
          onClick={() => setExpended(prev => !prev)}
        >
          <span className='flex items-center gap-2'>
            <Package size={15} className='text-green-600' />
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
                className='flex justify-between items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2'
              >
                <div className='flex items-center gap-3'>
                  <Image src={item.image} alt={item.name} width={44} height={44} className='rounded-lg object-cover border border-gray-200 bg-white' />
                  <div>
                    <p className='text-sm font-semibold text-gray-900'>{item.name}</p>
                    <p className='text-xs text-gray-500'>{item.quantity}x {item.unit} • ₹{item.price}</p>
                  </div>
                </div>
                <p className='text-sm font-bold text-gray-900'>₹{Number(item.price) * item.quantity}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className='border-t border-gray-100 pt-3 mt-3 flex justify-between items-center text-sm'>
        <div className='flex items-center gap-2 text-gray-600'>
          <Truck size={15} className='text-green-600' />
          <span>Delivery: <strong className='text-green-700 capitalize'>{status}</strong></span>
        </div>
        <div className='font-extrabold text-gray-900'>Total: <span className='text-green-700'>₹{order.totalAmount}</span></div>
      </div>
    </motion.div>
  )
}

export default AdminOrderCard
