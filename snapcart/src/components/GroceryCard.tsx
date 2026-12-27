'use client'
import React from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { Minus, Plus } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../redux/store'
import { addToCart, decreaseQuantity, increaseQuantity } from '../redux/cartSlice'

interface IGrocery {
  _id: string,
  name: string,
  category: string,
  price: string,
  unit: string,
  image: string,
  createdAt?: Date,
  updatedAt?: Date
}

function GroceryCard({ item }: { item: IGrocery }) {
  const dispatch = useDispatch<AppDispatch>()
  const { cartData } = useSelector((state: RootState) => state.cart)
  const cartItem = cartData.find(i => i._id.toString() == item._id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className='group bg-white rounded-2xl border border-gray-100 hover:border-green-200 shadow-xs hover:shadow-lg hover:shadow-green-900/5 transition-all duration-300 overflow-hidden flex flex-col'
    >
      <div className='relative w-full aspect-square bg-gray-50/70 overflow-hidden'>
        <Image
          src={item.image}
          fill
          alt={item.name}
          sizes='(max-width:640px)50vw,(max-width:1024px)33vw,20vw'
          className='object-contain p-4 transition-transform duration-500 group-hover:scale-105'
        />
        <span className='absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full'>
          {item.unit}
        </span>
      </div>

      <div className='p-3.5 sm:p-4 flex flex-col flex-1'>
        <p className='text-[11px] text-gray-400 font-medium truncate mb-0.5'>{item.category}</p>
        <h3 className='text-sm font-bold text-gray-900 leading-snug line-clamp-2 min-h-[2.5rem]'>
          {item.name}
        </h3>

        <div className='mt-auto pt-3 flex items-center justify-between gap-2'>
          <div>
            <span className='text-base sm:text-lg font-extrabold text-gray-900'>₹{item.price}</span>
          </div>

          {!cartItem ? (
            <motion.button
              whileTap={{ scale: 0.94 }}
              type='button'
              className='px-4 h-9 rounded-xl bg-green-50 hover:bg-green-600 text-green-700 hover:text-white border border-green-600/80 font-bold text-xs tracking-wide transition-colors cursor-pointer'
              onClick={() => dispatch(addToCart({ ...item, quantity: 1 }))}
            >
              ADD
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.92, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.15 }}
              className='flex items-center justify-between bg-green-600 text-white rounded-xl h-9 px-1.5 gap-2 shadow-sm shadow-green-600/20'
            >
              <button
                type='button'
                aria-label='Decrease quantity'
                className='w-6 h-6 flex items-center justify-center rounded-lg hover:bg-green-700 transition cursor-pointer'
                onClick={() => dispatch(decreaseQuantity(item._id))}
              >
                <Minus size={14} strokeWidth={2.5} />
              </button>
              <span className='font-bold text-xs min-w-[16px] text-center'>{cartItem.quantity}</span>
              <button
                type='button'
                aria-label='Increase quantity'
                className='w-6 h-6 flex items-center justify-center rounded-lg hover:bg-green-700 transition cursor-pointer'
                onClick={() => dispatch(increaseQuantity(item._id))}
              >
                <Plus size={14} strokeWidth={2.5} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default GroceryCard
