'use client'
import { ArrowLeft, Minus, Plus, ShieldCheck, ShoppingBasket, Trash2, Zap } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/src/redux/store'
import Image from 'next/image'
import { decreaseQuantity, increaseQuantity, removeFromCart } from '@/src/redux/cartSlice'
import { useRouter } from 'next/navigation'

function Cartpage() {
  const { cartData, subTotal, finalTotal, deliveryFee } = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  return (
    <div className='min-h-screen bg-[#f8fafc] pb-24'>
      <div className='bg-white border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <Link
              href={"/"}
              className='w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-green-50 hover:border-green-200 hover:text-green-700 transition'
              aria-label='Back to home'
            >
              <ArrowLeft size={18} />
            </Link>
            <div>
              <h1 className='text-base sm:text-lg font-extrabold text-gray-900 leading-tight'>Your Shopping Cart</h1>
              <p className='text-xs text-gray-500'>{cartData.length} {cartData.length === 1 ? 'item' : 'items'} in cart</p>
            </div>
          </div>
          <span className='hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-3 py-1 rounded-full'>
            <Zap className='w-3.5 h-3.5 fill-green-600 text-green-600' /> 10-min delivery
          </span>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 md:px-6 mt-8'>
        {cartData.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className='text-center py-20 px-6 bg-white rounded-3xl border border-gray-100 shadow-xs max-w-lg mx-auto'
          >
            <div className='w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-4'>
              <ShoppingBasket className='w-8 h-8 text-green-600' />
            </div>
            <h2 className='text-xl font-extrabold text-gray-900 mb-2'>Your cart is empty</h2>
            <p className='text-gray-500 text-sm mb-6'>Add fresh groceries and daily essentials to get started.</p>
            <Link
              href={"/"}
              className='bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors inline-flex items-center font-bold text-sm shadow-sm shadow-green-600/20'
            >
              Browse Groceries
            </Link>
          </motion.div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <div className='lg:col-span-2 space-y-3.5'>
              <AnimatePresence>
                {cartData.map((item, index) => (
                  <motion.div
                    key={item._id || index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className='flex items-center gap-4 bg-white rounded-2xl p-4 border border-gray-100 shadow-xs hover:shadow-md hover:border-green-100 transition-all'
                  >
                    <div className='relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-gray-50 border border-gray-100'>
                      <Image src={item.image} alt={item.name} fill className='object-contain p-2' />
                    </div>

                    <div className='flex-1 min-w-0'>
                      <h3 className='text-sm sm:text-base font-bold text-gray-900 truncate'>{item.name}</h3>
                      <p className='text-xs text-gray-500 mt-0.5'>{item.unit}</p>
                      <p className='text-green-700 font-extrabold mt-1.5 text-sm sm:text-base'>
                        ₹{Number(item.price) * item.quantity}
                      </p>
                    </div>

                    <div className='flex flex-col sm:flex-row items-end sm:items-center gap-2.5 sm:gap-4 shrink-0'>
                      <div className='flex items-center bg-green-50 border border-green-200 rounded-xl px-1.5 py-1 gap-2'>
                        <button
                          type='button'
                          aria-label='Decrease quantity'
                          className='w-7 h-7 flex items-center justify-center bg-white rounded-lg hover:bg-green-600 hover:text-white transition border border-green-100 cursor-pointer'
                          onClick={() => dispatch(decreaseQuantity(item._id))}
                        >
                          <Minus size={14} />
                        </button>
                        <span className='font-bold text-gray-900 text-sm w-5 text-center'>{item.quantity}</span>
                        <button
                          type='button'
                          aria-label='Increase quantity'
                          className='w-7 h-7 flex items-center justify-center bg-white rounded-lg hover:bg-green-600 hover:text-white transition border border-green-100 cursor-pointer'
                          onClick={() => dispatch(increaseQuantity(item._id))}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type='button'
                        aria-label='Remove item'
                        className='p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer'
                        onClick={() => dispatch(removeFromCart(item._id))}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className='bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-24 border border-gray-100'
            >
              <h2 className='text-base font-extrabold text-gray-900 mb-4'>Bill Details</h2>
              <div className='space-y-3 text-sm'>
                <div className='flex justify-between text-gray-600'>
                  <span>Items Total</span>
                  <span className='text-gray-900 font-semibold'>₹{subTotal}</span>
                </div>
                <div className='flex justify-between text-gray-600'>
                  <span>Delivery Fee</span>
                  <span className='text-green-700 font-semibold'>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className='border-t border-dashed border-gray-200 pt-3 flex justify-between font-extrabold text-base text-gray-900'>
                  <span>Grand Total</span>
                  <span className='text-green-700'>₹{finalTotal}</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type='button'
                className='w-full mt-6 bg-green-600 text-white py-3.5 rounded-xl hover:bg-green-700 transition-colors font-bold text-sm shadow-sm shadow-green-600/20 cursor-pointer'
                onClick={() => router.push("/user/checkout")}
              >
                Proceed to Checkout • ₹{finalTotal}
              </motion.button>

              <p className='mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500'>
                <ShieldCheck className='w-4 h-4 text-green-600' /> Secure & OTP-verified delivery
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cartpage
