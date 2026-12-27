'use client'
import dynamic from 'next/dynamic'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { getSocket } from '../lib/socket'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { CheckCircle2, Loader, MapPin, Package, RefreshCw, Truck } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface ILocation {
  latitude: number,
  longitude: number
}

const LiveMap = dynamic(() => import('./LiveMap'), { ssr: false })

function DeliveryBoyDashboard({ earning }: { earning: number }) {
  const [assignments, setAssignments] = useState<any[]>([])
  const { userData } = useSelector((state: RootState) => state.user)
  const [activeOrder, setActiveOrder] = useState<any>(null)
  const [showOtpBox, setShowOtpBox] = useState(false)
  const [Otp, setOtp] = useState("")
  const [otpError, setOtpError] = useState("")
  const [sendOtpLoading, setSendOtpLoading] = useState(false)
  const [verifyOtpLoading, setVerifyOtpLoading] = useState(false)

  const [userLocation, setUserLocation] = useState<ILocation>({ latitude: 0, longitude: 0 })
  const [deliveryBoyLocation, setDeliveryBoyLocation] = useState<ILocation>({ latitude: 0, longitude: 0 })

  const fetchAssignments = async () => {
    try {
      const result = await axios.get("/api/delivery/get-assignments")
      setAssignments(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (!userData?._id) return
    if (!navigator.geolocation) return
    const socket = getSocket()
    const watcher = navigator.geolocation.watchPosition((pos) => {
      const lat = pos.coords.latitude
      const lon = pos.coords.longitude
      setDeliveryBoyLocation({ latitude: lat, longitude: lon })
      socket.emit("update-location", {
        userId: userData?._id,
        latitude: lat,
        longitude: lon
      })
    }, (err) => {
      console.log(err)
    }, { enableHighAccuracy: true, timeout: 100000, maximumAge: 0 })
    return () => navigator.geolocation.clearWatch(watcher)
  }, [userData?._id])

  useEffect((): any => {
    const socket = getSocket()
    socket.on("new-assignment", (deliveryAssignment) => {
      setAssignments((prev) => [...prev, deliveryAssignment])
    })
    return () => socket.off("new-assignment")
  }, [])

  const handleAccept = async (id: string) => {
    try {
      await axios.get(`/api/delivery/assignment/${id}/accept-assignment`)
      fetchCurrentOrder()
    } catch (error) {
      console.log(error)
    }
  }

  const fetchCurrentOrder = async () => {
    try {
      const result = await axios.get("/api/delivery/current-order")
      if (result.data.active) {
        setActiveOrder(result.data.assignment)
        setUserLocation({
          latitude: result.data.assignment.order.address.latitude,
          longitude: result.data.assignment.order.address.longitude
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCurrentOrder()
    fetchAssignments()
  }, [userData])

  const sendOtp = async () => {
    setSendOtpLoading(true)
    try {
      await axios.post("/api/delivery/otp/send", { orderId: activeOrder.order._id })
      setShowOtpBox(true)
      setSendOtpLoading(false)
    } catch (error: any) {
      console.log(error?.response?.data)
      setSendOtpLoading(false)
    }
  }

  const verifyOtp = async () => {
    setVerifyOtpLoading(true)
    try {
      await axios.post("/api/delivery/otp/verify", { orderId: activeOrder.order._id, otp: Number(Otp) })
      setActiveOrder(null)
      setVerifyOtpLoading(false)
      await fetchCurrentOrder()
      window.location.reload()
    } catch (error) {
      setOtpError("OTP Verification error")
      setVerifyOtpLoading(false)
    }
  }

  if (!activeOrder && assignments.length === 0) {
    const todayEarning = [
      { name: "Today", earning, deliveries: earning / 40 }
    ]
    return (
      <div className='flex items-center justify-center min-h-screen bg-[#f8fafc] px-4 pt-24 pb-12'>
        <div className='max-w-md w-full'>
          <div className='text-center mb-6'>
            <div className='w-14 h-14 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center mx-auto mb-3'>
              <Truck className='w-7 h-7 text-green-600' />
            </div>
            <h2 className='text-xl sm:text-2xl font-extrabold text-gray-900'>No Active Deliveries</h2>
            <p className='text-sm text-gray-500 mt-1'>Stay online to receive new order broadcasts nearby</p>
          </div>

          <div className='bg-white rounded-3xl border border-gray-100 shadow-sm p-6'>
            <div className='flex items-center justify-between mb-4'>
              <h3 className='font-bold text-gray-900 text-sm'>Today&apos;s Performance</h3>
              <span className='text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full'>
                ₹{earning || 0} Earned
              </span>
            </div>

            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={todayEarning}>
                <CartesianGrid stroke="#f1f5f9" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Legend />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="earning" name="Earnings (₹)" fill="#16a34a" radius={[8, 8, 0, 0]} />
                <Bar dataKey="deliveries" name="Deliveries" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <button
              type='button'
              className='mt-5 w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold text-sm transition cursor-pointer'
              onClick={() => window.location.reload()}
            >
              <RefreshCw size={15} /> Refresh Earnings
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (activeOrder && userLocation) {
    return (
      <div className='min-h-screen bg-[#f8fafc] pt-24 pb-12 px-4'>
        <div className='max-w-3xl mx-auto'>
          <div className='flex items-center justify-between mb-5'>
            <div>
              <span className='inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full mb-1.5'>
                <Truck size={13} /> Active Delivery
              </span>
              <h1 className='text-xl sm:text-2xl font-extrabold text-gray-900'>
                Order #{activeOrder.order._id.slice(-6)}
              </h1>
            </div>
          </div>

          <div className='rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-5 bg-white'>
            <LiveMap userLocation={userLocation} deliveryBoyLocation={deliveryBoyLocation} />
          </div>

          <div className='bg-white rounded-2xl border border-gray-100 shadow-sm p-6'>
            {!activeOrder.order.deliveryOtpVerification && !showOtpBox && (
              <button
                type='button'
                onClick={sendOtp}
                className='w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-sm shadow-green-600/20'
              >
                {sendOtpLoading ? <Loader className='animate-spin' size={18} /> : "Send Delivery OTP & Mark Delivered"}
              </button>
            )}

            {showOtpBox && (
              <div className='space-y-3'>
                <label className='block text-sm font-bold text-gray-800 text-center'>Enter 4-Digit Customer OTP</label>
                <input
                  type="text"
                  placeholder='• • • •'
                  maxLength={4}
                  className='w-full py-3 border border-gray-200 bg-gray-50 focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20 rounded-xl text-center text-lg font-extrabold tracking-[0.5em] outline-none transition'
                  onChange={(e) => setOtp(e.target.value)}
                />
                <button
                  type='button'
                  className='w-full bg-gray-900 hover:bg-green-700 text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center transition cursor-pointer'
                  onClick={verifyOtp}
                >
                  {verifyOtpLoading ? <Loader className='animate-spin' size={18} /> : "Verify OTP & Complete Delivery"}
                </button>
                {otpError && (
                  <p className='text-sm text-red-600 font-medium text-center'>{otpError}</p>
                )}
              </div>
            )}

            {activeOrder.order.deliveryOtpVerification && (
              <div className='flex items-center justify-center gap-2 text-green-700 font-extrabold py-2'>
                <CheckCircle2 size={20} /> Delivery Completed!
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen bg-[#f8fafc] pt-24 pb-12 px-4'>
      <div className='max-w-3xl mx-auto'>
        <div className='mb-6'>
          <h2 className='text-xl sm:text-2xl font-extrabold text-gray-900'>Delivery Assignments</h2>
          <p className='text-sm text-gray-500 mt-0.5'>Accept a nearby order request to start delivering</p>
        </div>

        <div className='space-y-4'>
          {Array.isArray(assignments) &&
            assignments
              ?.filter((a) => !a.order?.deliveryOtpVerification)
              .map((a) => (
                <div key={a._id} className='p-5 bg-white rounded-2xl shadow-xs border border-gray-100 hover:border-green-200 hover:shadow-md transition-all'>
                  <div className='flex items-center gap-2 mb-2'>
                    <Package size={16} className='text-green-600' />
                    <p className='font-extrabold text-gray-900'>Order #{a?.order?._id?.toString().slice(-6)}</p>
                  </div>
                  <p className='text-sm text-gray-600 flex items-start gap-2'>
                    <MapPin size={15} className='text-green-600 shrink-0 mt-0.5' />
                    <span>{a?.order?.address?.fullAddress}</span>
                  </p>
                  <div className='flex gap-3 mt-4'>
                    <button
                      type='button'
                      className='flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-2.5 rounded-xl transition cursor-pointer'
                      onClick={() => handleAccept(a._id)}
                    >
                      Accept Order
                    </button>
                    <button
                      type='button'
                      className='flex-1 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-700 font-bold text-sm py-2.5 rounded-xl transition cursor-pointer'
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  )
}

export default DeliveryBoyDashboard
